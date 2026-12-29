import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  GUIDES, searchGuides, assessSafety, estimateRepair, catalogIds,
} from "../js/repair-data.js";
import { App } from "../js/app.js";

test("catalog ids are unique and guides are complete", () => {
  assert.equal(new Set(catalogIds()).size, GUIDES.length);
  for (const g of GUIDES) {
    assert.ok(g.steps.length >= 3, g.id);
    assert.ok(g.tools.length >= 1, g.id);
    assert.ok(g.safety.stopIf.length >= 1, g.id);
  }
});

test("search finds guides by symptom words", () => {
  assert.equal(searchGuides("bike flat tire")[0].id, "bike-flat-tire");
  assert.equal(searchGuides("faucet drips")[0].id, "faucet-drip");
  assert.deepEqual(searchGuides("spaceship warp drive"), []);
});

test("safety check stops on red flags regardless of guide", () => {
  const r = assessSafety("phone-battery", "the battery is swollen and screen lifting");
  assert.equal(r.verdict, "stop");
  assert.match(r.reason, /swollen/i);
  assert.equal(assessSafety("washer-not-draining", "sparks when I plug it in").verdict, "stop");
});

test("safety check: high-risk guide is caution, low-risk is go", () => {
  assert.equal(assessSafety("lamp-switch", "it flickers sometimes").verdict, "caution");
  assert.equal(assessSafety("zipper-stuck", "slider splits the teeth").verdict, "go");
  assert.equal(assessSafety("nope", "x").ok, false);
});

test("estimate compares repair vs replace", () => {
  const e = estimateRepair("bike-flat-tire");
  assert.ok(e.repairPartsUSD[1] < e.replaceUSD[0]);
  assert.match(e.verdict, /fix it first/);
  const custom = estimateRepair("zipper-stuck", 20);
  assert.deepEqual(custom.replaceUSD, [20, 20]);
});

test("plan add/remove and version bumps", () => {
  const v0 = App.page.getState().version;
  assert.equal(App.page.addToPlan("chair-wobble").ok, true);
  assert.equal(App.page.addToPlan("chair-wobble").ok, false); // duplicate refused
  assert.ok(App.page.getState().version > v0);
  assert.equal(App.page.removeFromPlan("chair-wobble").ok, true);
  assert.equal(App.page.removeFromPlan("chair-wobble").ok, false);
});

test("publish requires current version and a name", () => {
  const v = App.page.getState().version;
  assert.equal(App.page.publishHelpRequest(
    { name: "Sam", guideId: "faucet-drip", expectedVersion: v + 99 }).ok, false);
  assert.equal(App.page.publishHelpRequest(
    { name: " ", guideId: "faucet-drip", expectedVersion: v }).ok, false);
  const ok = App.page.publishHelpRequest(
    { name: "Sam", guideId: "faucet-drip", note: "tried a washer", expectedVersion: v });
  assert.equal(ok.ok, true);
  assert.match(ok.request.code, /^FF-\d{3}$/);
  assert.equal(App.page.getState().board.length, 1);
});

test("manifest, network and actions agree", () => {
  const manifest = JSON.parse(readFileSync(new URL("../agent-manifest.json", import.meta.url)));
  const network = JSON.parse(readFileSync(new URL("../fixfirst_repair.network.json", import.meta.url)));
  assert.equal(manifest.networks[0].name, "fixfirst_repair");
  assert.equal(manifest.networks[0].front_man, "repair_concierge");
  const agents = network.tools.filter((t) => !t.toolbox && !t.class);
  assert.deepEqual(agents.map((a) => a.name).sort(),
    ["repair_concierge", "request_desk", "safety_scout"]);
  for (const a of agents) assert.ok(a.instructions.length > 100, a.name);
  assert.deepEqual(manifest.networks[0].sample_queries, network.metadata.sample_queries);
  // No secrets or unresolved substitutions in published files.
  const raw = JSON.stringify(manifest) + JSON.stringify(network);
  assert.ok(!/\$\{/.test(raw));
  assert.ok(!/sk-[A-Za-z0-9]{20,}/.test(raw));
});
