// FixFirst page: catalog, repair plan, and community help board.
// The manual UI and the agent actions call the same methods on App.page.
import {
  GUIDES, PAGE_FACTS, guideById, catalogIds, searchGuides, fullGuide,
  assessSafety, estimateRepair, summary,
} from "./repair-data.js";

const state = {
  plan: [],            // guide ids, in the order added
  board: [],           // published help requests (this tab only)
  version: 0,          // bumps on every plan/board change
  lastRequest: null,
};

function bump() { state.version += 1; }

export class App {
  static page = {
    catalogIds,

    getState() {
      return {
        site: PAGE_FACTS,
        catalog: GUIDES.map(summary),
        plan: state.plan.map((id) => summary(guideById(id))),
        planTotals: planTotals(),
        board: state.board.map((r) => ({ ...r })),
        lastRequest: state.lastRequest,
        version: state.version,
      };
    },

    searchGuides(query) {
      return { ok: true, matches: searchGuides(query) };
    },

    getGuide(id) {
      const g = guideById(id);
      if (!g) return { ok: false, reason: `No guide with id ${id}.` };
      return { ok: true, guide: fullGuide(g) };
    },

    assessSafety(guideId, symptoms) {
      return assessSafety(guideId, symptoms);
    },

    estimateRepair(guideId, replacePriceUSD) {
      return estimateRepair(guideId, replacePriceUSD);
    },

    addToPlan(id) {
      const g = guideById(id);
      if (!g) return { ok: false, reason: `No guide with id ${id}.` };
      if (state.plan.includes(id)) {
        return { ok: false, reason: `"${g.title}" is already in the repair plan.` };
      }
      state.plan.push(id);
      bump();
      render();
      return { ok: true, added: summary(g), ...App.page.getState() };
    },

    removeFromPlan(id) {
      const i = state.plan.indexOf(id);
      if (i < 0) return { ok: false, reason: "That guide is not in the repair plan." };
      state.plan.splice(i, 1);
      bump();
      render();
      return { ok: true, ...App.page.getState() };
    },

    // Read-only check the confirmation dialog and publishHelpRequest both run.
    checkHelpRequest(args) {
      const g = guideById(args.guideId);
      if (!g) return { ok: false, reason: `No guide with id ${args.guideId}.` };
      if (!args.name || !String(args.name).trim()) {
        return { ok: false, reason: "A first name or nickname is needed for the board post." };
      }
      if (args.expectedVersion !== state.version) {
        return { ok: false, reason: "The plan changed since it was read. Read the state again and retry." };
      }
      return { ok: true, guide: summary(g), boardCount: state.board.length };
    },

    // Irreversible in this demo: a posted request cannot be edited or deleted.
    publishHelpRequest(args) {
      const check = App.page.checkHelpRequest(args);
      if (!check.ok) return check;
      const request = {
        code: `FF-${String(state.board.length + 1).padStart(3, "0")}`,
        name: String(args.name).trim().slice(0, 40),
        guideId: args.guideId,
        title: check.guide.title,
        note: String(args.note || "").slice(0, 280),
        postedAt: new Date().toISOString(),
      };
      state.board.push(request);
      state.lastRequest = request;
      bump();
      render();
      return { ok: true, request, note: PAGE_FACTS.boardNote, version: state.version };
    },
  };
}

function planTotals() {
  const guides = state.plan.map(guideById).filter(Boolean);
  return {
    count: guides.length,
    minutes: guides.reduce((s, g) => s + g.minutes, 0),
    partsUSD: [
      guides.reduce((s, g) => s + g.parts.reduce((a, p) => a + p.low, 0), 0),
      guides.reduce((s, g) => s + g.parts.reduce((a, p) => a + p.high, 0), 0),
    ],
    tools: [...new Set(guides.flatMap((g) => g.tools))],
  };
}

// ---------- Manual UI (browser only) ----------

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function render() {
  if (typeof document === "undefined") return;
  const grid = document.querySelector("#guide-grid");
  if (!grid) return;
  grid.replaceChildren(...GUIDES.map((g) => {
    const card = el("article", "card");
    card.append(
      el("p", "card-cat", g.category),
      el("h3", null, g.title),
      el("p", "card-meta", `${g.difficulty} · about ${g.minutes} min · parts $${summary(g).partsCostUSD.join("–")}`),
      el("p", "card-safe", `Safety: ${g.safety.level}`),
    );
    const btn = el("button", "card-btn",
      state.plan.includes(g.id) ? "In your plan ✓" : "Add to repair plan");
    btn.disabled = state.plan.includes(g.id);
    btn.addEventListener("click", () => App.page.addToPlan(g.id));
    card.append(btn);
    return card;
  }));

  const planBox = document.querySelector("#plan-body");
  const totals = planTotals();
  if (!state.plan.length) {
    planBox.replaceChildren(el("p", "empty",
      "Nothing yet. Add a repair above, or ask the assistant below what is worth fixing."));
  } else {
    const list = el("ul", "plan-list");
    for (const id of state.plan) {
      const g = guideById(id);
      const li = el("li", null, `${g.title} — ${g.minutes} min, parts $${summary(g).partsCostUSD.join("–")} `);
      const rm = el("button", "link-btn", "remove");
      rm.addEventListener("click", () => App.page.removeFromPlan(id));
      li.append(rm);
      list.append(li);
    }
    planBox.replaceChildren(list, el("p", "plan-total",
      `Total: about ${totals.minutes} min, parts $${totals.partsUSD.join("–")}. Tools: ${totals.tools.join(", ")}.`));
  }

  const board = document.querySelector("#board-body");
  if (!state.board.length) {
    board.replaceChildren(el("p", "empty",
      "No requests yet. Stuck on a repair? Ask the assistant to post one for a neighbor to answer."));
  } else {
    board.replaceChildren(...state.board.map((r) => {
      const item = el("article", "board-item");
      item.append(
        el("p", "board-head", `${r.code} · ${r.name} needs help: ${r.title}`),
        el("p", null, r.note || "(no note)"),
      );
      return item;
    }));
  }
}

if (typeof document !== "undefined") {
  render();
}
