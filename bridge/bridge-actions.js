// Reads FixFirst shares with other agent sites through its action bridge.
// Every read returns only what the public page shows (the repair catalog and
// its rules), so each one is open to every caller origin. No visitor state
// (plan, board) is shared, and no write is shared.
import {
  GUIDES, PAGE_FACTS, guideById, catalogIds, searchGuides, fullGuide,
  assessSafety, estimateRepair, summary,
} from "../js/repair-data.js";

const EVERY_SITE = ["*"];
const guideId = (desc) => ({ type: "string", enum: catalogIds(), description: desc });

class BridgeActions {
  static registerActions(actions) {
    actions.register({
      name: "get_repair_state",
      description: "Read FixFirst's public repair-guide catalog and what the site can and cannot do. Changes nothing. Call it before answering about which repairs FixFirst covers.",
      effect: "read", availability: "bridge", callerOrigins: EVERY_SITE,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => ({ site: PAGE_FACTS, catalog: GUIDES.map(summary) }),
    });
    actions.register({
      name: "search_guides",
      description: "Search FixFirst's repair catalog by symptom or object words, such as \"bike flat\" or \"faucet drip\". Returns matching guide summaries with ids; an empty list means FixFirst has no guide for it.",
      effect: "read", availability: "bridge", callerOrigins: EVERY_SITE,
      inputSchema: {
        type: "object", additionalProperties: false, required: ["query"],
        properties: { query: { type: "string", minLength: 1, maxLength: 120,
          description: "Symptom or object words." } },
      },
      execute: (args) => ({ ok: true, matches: searchGuides(args.query) }),
    });
    actions.register({
      name: "get_guide",
      description: "Read one FixFirst guide in full: steps, tools, parts with price ranges, safety level and stop conditions, with an id from website_search_guides or website_get_repair_state.",
      effect: "read", availability: "bridge", callerOrigins: EVERY_SITE,
      inputSchema: {
        type: "object", additionalProperties: false, required: ["guideId"],
        properties: { guideId: guideId("Guide id from a search or state result.") },
      },
      execute: (args) => {
        const g = guideById(args.guideId);
        return g ? { ok: true, guide: fullGuide(g) }
                 : { ok: false, reason: `No guide with id ${args.guideId}.` };
      },
    });
    actions.register({
      name: "assess_safety",
      description: "Run FixFirst's deterministic safety check for a guide against the symptom words. Relay its verdict exactly: stop means do not attempt the repair.",
      effect: "read", availability: "bridge", callerOrigins: EVERY_SITE,
      inputSchema: {
        type: "object", additionalProperties: false, required: ["guideId", "symptoms"],
        properties: {
          guideId: guideId("Guide id being considered."),
          symptoms: { type: "string", maxLength: 500, description: "The symptom description." },
        },
      },
      execute: (args) => assessSafety(args.guideId, args.symptoms),
    });
    actions.register({
      name: "estimate_repair",
      description: "Compare repair parts cost against replacement cost for a FixFirst guide. Pass replacePriceUSD only if a replacement price was given.",
      effect: "read", availability: "bridge", callerOrigins: EVERY_SITE,
      inputSchema: {
        type: "object", additionalProperties: false, required: ["guideId"],
        properties: {
          guideId: guideId("Guide id to estimate."),
          replacePriceUSD: { type: "number", minimum: 1, maximum: 100000,
            description: "Replacement price in USD, if one was given." },
        },
      },
      execute: (args) => estimateRepair(args.guideId, args.replacePriceUSD),
    });
  }
}

export const registerActions = BridgeActions.registerActions;
