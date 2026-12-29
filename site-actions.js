// Registers FixFirst's operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the
// names in "actions.agentTools" become model tools, called website_<name>.
import { App } from "./js/app.js";

const guideId = (desc) => ({
  type: "string",
  enum: App.page.catalogIds(),
  description: desc,
});

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.getState());
    actions.register(SiteActions.searchGuides());
    actions.register(SiteActions.getGuide());
    actions.register(SiteActions.assessSafety());
    actions.register(SiteActions.estimateRepair());
    actions.register(SiteActions.addToPlan());
    actions.register(SiteActions.removeFromPlan());
    actions.register(SiteActions.publishHelpRequest());
  }

  static getState() {
    return {
      name: "get_repair_state",
      description: "Read the repair-guide catalog, the visitor's current repair plan with totals, the community board, and the plan version. Call it before answering about guides, the plan, or the board, and again in each turn that needs it: the visitor can also use the page.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getState(),
    };
  }

  static searchGuides() {
    return {
      name: "search_guides",
      description: "Search the repair catalog by symptom or object words, such as \"bike flat\" or \"faucet drip\". Call it when the visitor describes something broken. Returns matching guide summaries with ids; an empty list means FixFirst has no guide for it.",
      effect: "read",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["query"],
        properties: { query: { type: "string", minLength: 1, maxLength: 120,
          description: "Symptom or object words from the visitor." } },
      },
      execute: (args) => App.page.searchGuides(args.query),
    };
  }

  static getGuide() {
    return {
      name: "get_guide",
      description: "Read one guide in full: steps, tools, parts with price ranges, safety level and stop conditions. Call it before giving repair steps or a parts list, with an id from website_search_guides or website_get_repair_state.",
      effect: "read",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["guideId"],
        properties: { guideId: guideId("Guide id from a search or state result.") },
      },
      execute: (args) => App.page.getGuide(args.guideId),
    };
  }

  static assessSafety() {
    return {
      name: "assess_safety",
      description: "Run FixFirst's deterministic safety check for a guide against the visitor's own symptom words. Call it before recommending any repair, and always when symptoms mention swelling, smoke, sparks, gas, or flooding. Relay its verdict exactly: stop means do not attempt the repair.",
      effect: "read",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["guideId", "symptoms"],
        properties: {
          guideId: guideId("Guide id being considered."),
          symptoms: { type: "string", maxLength: 500,
            description: "The visitor's symptom description, in their words." },
        },
      },
      execute: (args) => App.page.assessSafety(args.guideId, args.symptoms),
    };
  }

  static estimateRepair() {
    return {
      name: "estimate_repair",
      description: "Compare repair parts cost against replacement cost for a guide. Call it when the visitor asks whether fixing is worth it. Pass replacePriceUSD only if the visitor gave a replacement price; otherwise the site's typical range is used.",
      effect: "read",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["guideId"],
        properties: {
          guideId: guideId("Guide id to estimate."),
          replacePriceUSD: { type: "number", minimum: 1, maximum: 100000,
            description: "Replacement price the visitor stated, in USD. Omit if they gave none." },
        },
      },
      execute: (args) => App.page.estimateRepair(args.guideId, args.replacePriceUSD),
    };
  }

  static addToPlan() {
    return {
      name: "add_to_plan",
      description: "Add one guide to the visitor's visible repair plan. Call it only when the visitor asks to add or plan that repair, with an id from a search or state result. Returns the updated plan and version. Does not post anything.",
      effect: "write",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["guideId"],
        properties: { guideId: guideId("Guide id to add.") },
      },
      execute: (args) => App.page.addToPlan(args.guideId),
    };
  }

  static removeFromPlan() {
    return {
      name: "remove_from_plan",
      description: "Remove one guide from the visitor's repair plan. Call it only when the visitor asks to remove it.",
      effect: "write",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["guideId"],
        properties: { guideId: guideId("Guide id to remove.") },
      },
      execute: (args) => App.page.removeFromPlan(args.guideId),
    };
  }

  static publishHelpRequest() {
    return {
      name: "publish_help_request",
      description: "Post a help request to the community board on this page, where neighbors can see it. It cannot be edited or deleted afterwards. First ask for a first name or nickname and a short note. In the turn you call it, first call website_get_repair_state and wait for its result: this needs its current version, and results from earlier turns are not kept. The browser asks the visitor to confirm. Returns the posted request with its code.",
      effect: "irreversible",
      inputSchema: {
        type: "object", additionalProperties: false,
        required: ["name", "guideId", "expectedVersion"],
        properties: {
          name: { type: "string", minLength: 1, maxLength: 40,
            description: "First name or nickname the visitor gave for the board post." },
          guideId: guideId("Guide the visitor needs help with."),
          note: { type: "string", maxLength: 280,
            description: "Short note in the visitor's words: what they tried and where they are stuck." },
          expectedVersion: { type: "integer", minimum: 0,
            description: "The latest version in this turn: from website_get_repair_state, or from a plan change made after that read." },
        },
      },
      execute: (args) => App.page.publishHelpRequest(args),
    };
  }
}

export const registerActions = SiteActions.registerActions;
