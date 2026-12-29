// FixFirst repair catalog and rules. Pure data + logic, no DOM, so the page,
// the site actions and the cross-site bridge all share one source of truth.
// Prices are typical US part-price ranges in USD, shown as ranges on purpose:
// the site never promises an exact price.

export const GUIDES = [
  {
    id: "bike-flat-tire",
    title: "Bicycle flat tire",
    category: "bike",
    keywords: ["bike", "bicycle", "flat", "tire", "tyre", "puncture", "tube", "wheel"],
    difficulty: "easy",
    minutes: 30,
    tools: ["tire levers", "pump", "patch kit or spare tube"],
    parts: [{ name: "inner tube", low: 6, high: 12 }, { name: "patch kit", low: 4, high: 8 }],
    replaceLow: 350, replaceHigh: 900, replaceWhat: "a comparable new bicycle",
    safety: { level: "low", flags: [], stopIf: ["The rim is cracked or badly bent", "The tire sidewall is cut through"] },
    steps: [
      "Shift to the smallest rear cog, open the brake, and remove the wheel.",
      "Deflate fully, lever one bead off the rim, and pull the tube out.",
      "Inflate the old tube slightly and listen or feel for the leak; check the tire inside for glass or thorns.",
      "Patch the hole or fit the new tube, tuck the bead back evenly, and inflate to the pressure printed on the sidewall.",
      "Spin the wheel: it should run true with no bulge before you ride.",
    ],
    successRate: "Most first-timers finish in under an hour; the second time takes 15 minutes.",
  },
  {
    id: "faucet-drip",
    title: "Dripping faucet",
    category: "home",
    keywords: ["faucet", "tap", "drip", "leak", "sink", "washer", "cartridge"],
    difficulty: "easy",
    minutes: 45,
    tools: ["adjustable wrench", "screwdriver", "cloth", "plumber's tape"],
    parts: [{ name: "washer / O-ring kit", low: 3, high: 10 }, { name: "replacement cartridge", low: 12, high: 35 }],
    replaceLow: 120, replaceHigh: 400, replaceWhat: "a new faucet plus a plumber visit",
    safety: { level: "medium", flags: ["water"], stopIf: ["The shut-off valves under the sink do not close", "Pipes are corroded or crumble when touched"] },
    steps: [
      "Close both shut-off valves under the sink and open the faucet to drain it.",
      "Plug the drain so screws cannot fall in. Photograph each stage as you take it apart.",
      "Remove the handle, then the cartridge or stem. Take the old part to the shop to match it exactly.",
      "Fit the new washer or cartridge, reassemble in reverse order, and open the valves slowly.",
      "Run both hot and cold for a minute and check under the sink with a dry tissue.",
    ],
    successRate: "A washer swap fixes most drips; a worn cartridge needs the exact model match.",
  },
  {
    id: "phone-battery",
    title: "Phone battery drains fast",
    category: "electronics",
    keywords: ["phone", "battery", "iphone", "android", "charge", "swollen", "drains"],
    difficulty: "medium",
    minutes: 60,
    tools: ["pentalobe / Torx screwdriver set", "suction cup", "spudger", "heat pack"],
    parts: [{ name: "replacement battery", low: 15, high: 45 }, { name: "adhesive strips", low: 3, high: 8 }],
    replaceLow: 250, replaceHigh: 1100, replaceWhat: "a comparable new phone",
    safety: { level: "high", flags: ["battery", "lithium"], stopIf: ["The battery is swollen, bent, hot, or smells sweet", "The screen is lifting away from the frame"] },
    steps: [
      "Back up the phone, then check battery health in settings: below 80% capacity means replacement helps.",
      "Power off. Warm the edges gently and lift the screen with a suction cup; never pry against the battery.",
      "Disconnect the battery connector first, before any other cable.",
      "Pull the adhesive strips slowly at a low angle. Never bend, puncture, or heat the old battery.",
      "Fit the new battery, reconnect, test before sealing, then close and charge to 100% once.",
    ],
    successRate: "Doable with patience; a swollen battery is a stop-and-recycle job, not a repair.",
  },
  {
    id: "laptop-fan-noise",
    title: "Laptop fan loud / overheating",
    category: "electronics",
    keywords: ["laptop", "fan", "noise", "overheat", "hot", "slow", "dust"],
    difficulty: "easy",
    minutes: 40,
    tools: ["small Phillips screwdriver", "compressed air", "soft brush"],
    parts: [{ name: "thermal paste", low: 6, high: 12 }, { name: "replacement fan", low: 15, high: 40 }],
    replaceLow: 500, replaceHigh: 1500, replaceWhat: "a comparable new laptop",
    safety: { level: "medium", flags: ["battery", "static"], stopIf: ["The battery is swollen", "You smell burning or see scorch marks"] },
    steps: [
      "Shut down, unplug, and hold the power button 10 seconds. Work on a hard table, not a bed.",
      "Remove the bottom cover screws (keep them in order) and lift the cover gently.",
      "Hold each fan still with a finger and blow dust out of the fins in short bursts.",
      "If the fan still grinds after cleaning, note its part number and order the exact replacement.",
      "Close up and compare temperatures and noise under the same workload.",
    ],
    successRate: "Dust cleaning alone fixes most loud-fan cases.",
  },
  {
    id: "washer-not-draining",
    title: "Washing machine won't drain",
    category: "appliance",
    keywords: ["washing machine", "washer", "drain", "water", "pump", "filter", "laundry"],
    difficulty: "medium",
    minutes: 50,
    tools: ["shallow tray", "towels", "pliers", "flashlight"],
    parts: [{ name: "drain pump", low: 25, high: 70 }, { name: "drain hose", low: 10, high: 25 }],
    replaceLow: 600, replaceHigh: 1400, replaceWhat: "a new washing machine",
    safety: { level: "high", flags: ["water", "electricity"], stopIf: ["Water is near outlets or the machine trips the breaker", "You cannot unplug the machine first"] },
    steps: [
      "Unplug the machine. Never open it while it is connected to power.",
      "Put a shallow tray and towels under the filter door (usually bottom front) and drain slowly into the tray.",
      "Unscrew the filter and clear coins, hairpins, and lint. Check the impeller behind it spins freely.",
      "Check the drain hose for kinks and make sure the standpipe is not blocked.",
      "Refit the filter hand-tight, plug in, and run a rinse-and-spin with no laundry to test.",
    ],
    successRate: "A blocked filter or hose causes most no-drain faults; pump replacement is the fallback.",
  },
  {
    id: "zipper-stuck",
    title: "Stuck or split zipper",
    category: "clothing",
    keywords: ["zipper", "zip", "jacket", "coat", "bag", "slider"],
    difficulty: "easy",
    minutes: 15,
    tools: ["pliers", "candle or bar soap", "sewing needle and thread"],
    parts: [{ name: "replacement slider", low: 2, high: 6 }, { name: "zipper repair kit", low: 6, high: 12 }],
    replaceLow: 60, replaceHigh: 250, replaceWhat: "replacing the jacket or bag",
    safety: { level: "low", flags: [], stopIf: ["Teeth are missing along the track", "The fabric tape is torn away from the garment"] },
    steps: [
      "Run candle wax or soap along both rows of teeth and work the slider gently up and down.",
      "If the zipper splits behind the slider, the slider mouth has spread: squeeze it very gently with pliers, a little at a time.",
      "Check for a bent tooth and straighten it, or sew a stop above it so the slider never reaches it.",
      "Test the full travel ten times before wearing it out.",
    ],
    successRate: "Wax plus a gentle squeeze fixes most split zippers in minutes.",
  },
  {
    id: "chair-wobble",
    title: "Wobbly wooden chair",
    category: "furniture",
    keywords: ["chair", "wobble", "wood", "leg", "glue", "furniture", "stool"],
    difficulty: "easy",
    minutes: 35,
    tools: ["wood glue", "clamp or strap", "mallet", "sandpaper"],
    parts: [{ name: "wood glue", low: 5, high: 10 }, { name: "dowel pins", low: 4, high: 8 }],
    replaceLow: 80, replaceHigh: 350, replaceWhat: "a comparable new chair",
    safety: { level: "low", flags: [], stopIf: ["A leg is split along the grain", "The chair is an antique you cannot risk marking"] },
    steps: [
      "Find which joint moves by rocking the chair and watching each leg and rung.",
      "Tap the joint apart gently with a mallet, scrape off old glue, and dry-fit it.",
      "Glue, clamp or strap tight, and wipe squeeze-out with a damp cloth.",
      "Leave clamped overnight. Do not sit on it to test until the glue has cured.",
    ],
    successRate: "Regluing one joint usually makes the chair feel new again.",
  },
  {
    id: "lamp-switch",
    title: "Lamp flickers / dead switch",
    category: "electronics",
    keywords: ["lamp", "light", "switch", "flicker", "bulb", "cord"],
    difficulty: "easy",
    minutes: 25,
    tools: ["screwdriver", "wire stripper", "electrical tape"],
    parts: [{ name: "inline switch", low: 4, high: 9 }, { name: "lamp socket", low: 5, high: 12 }, { name: "LED bulb", low: 3, high: 10 }],
    replaceLow: 40, replaceHigh: 180, replaceWhat: "a comparable new lamp",
    safety: { level: "high", flags: ["electricity"], stopIf: ["The cord insulation is cracked or wires are exposed", "The plug is scorched or loose in the outlet"] },
    steps: [
      "Unplug the lamp. Try a known-good bulb first; that rules out the cheapest cause.",
      "Wiggle the cord gently near the switch and plug (still unplugged) to feel for a broken conductor.",
      "Open the inline switch, note which wire goes where, and fit the new switch the same way.",
      "Close everything, check no bare wire shows, then plug in and test.",
    ],
    successRate: "Bulb, switch, or socket: one of the three fixes nearly every lamp.",
  },
];

export const PAGE_FACTS = {
  site: "FixFirst",
  what: "A community repair triage desk: diagnose a broken everyday object, check whether it is safe to fix yourself, estimate repair-versus-replace cost, build a repair plan, and post a help request to the neighborhood board.",
  boardNote: "Help requests posted here appear on this page's community board. In this static demo they are stored only in your browser tab and are not sent anywhere.",
  cannotDo: [
    "sell parts or take payment",
    "book a professional repairer",
    "diagnose gas appliances, mains wiring in walls, or vehicle brakes",
    "guarantee a repair will succeed",
  ],
};

export function guideById(id) {
  return GUIDES.find((g) => g.id === id) || null;
}

export function catalogIds() {
  return GUIDES.map((g) => g.id);
}

export function searchGuides(query) {
  const q = String(query || "").toLowerCase().trim();
  if (!q) return GUIDES.map(summary);
  const words = q.split(/[^a-z0-9]+/).filter(Boolean);
  const scored = GUIDES.map((g) => {
    const hay = [g.title, g.category, ...g.keywords].join(" ").toLowerCase();
    let score = 0;
    for (const w of words) if (hay.includes(w)) score += 1;
    if (hay.includes(q)) score += 3;
    return { g, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
  return scored.map((x) => summary(x.g));
}

export function summary(g) {
  return {
    id: g.id, title: g.title, category: g.category, difficulty: g.difficulty,
    minutes: g.minutes, partsCostUSD: [partsLow(g), partsHigh(g)],
    safetyLevel: g.safety.level,
  };
}

export function partsLow(g) { return g.parts.reduce((s, p) => s + p.low, 0); }
export function partsHigh(g) { return g.parts.reduce((s, p) => s + p.high, 0); }

export function fullGuide(g) {
  return { ...summary(g), tools: g.tools, parts: g.parts, steps: g.steps,
    safety: g.safety, successRate: g.successRate,
    replaceWhat: g.replaceWhat, replaceCostUSD: [g.replaceLow, g.replaceHigh] };
}

// Deterministic safety verdict from the guide's own flags plus red-flag words
// in the visitor's symptom description. This is the rule the safety_scout
// agent must relay; the model does not invent its own risk call.
const RED_FLAGS = [
  { words: ["swollen", "bulging", "puffy"], reason: "A swollen lithium battery can ignite. Do not charge, puncture, or open the device; take it to a battery recycling point." },
  { words: ["smoke", "smoking", "burning smell", "scorch"], reason: "Smoke or a burning smell means stop, unplug if safe, and do not use the item until a professional checks it." },
  { words: ["sparks", "sparking", "shock", "tingling"], reason: "Sparks or a tingle mean an electrical fault. Unplug it and do not open it." },
  { words: ["gas smell", "smell gas", "rotten egg"], reason: "A gas smell is an emergency: leave, do not touch switches, and call your gas utility or emergency number." },
  { words: ["flood", "burst pipe", "water everywhere"], reason: "Active flooding: close the main water valve first, keep away from outlets, then call a plumber." },
];

export function assessSafety(guideId, symptoms) {
  const g = guideById(guideId);
  if (!g) return { ok: false, reason: `No guide with id ${guideId}.` };
  const text = String(symptoms || "").toLowerCase();
  for (const flag of RED_FLAGS) {
    if (flag.words.some((w) => text.includes(w))) {
      return { ok: true, guideId, verdict: "stop", reason: flag.reason, stopIf: g.safety.stopIf };
    }
  }
  if (g.safety.level === "high") {
    return { ok: true, guideId, verdict: "caution",
      reason: `This repair involves ${g.safety.flags.join(" and ")}. It is doable at home only if none of the stop conditions apply.`,
      stopIf: g.safety.stopIf };
  }
  return { ok: true, guideId, verdict: "go",
    reason: "No red flags in what you described, and this is a low-risk repair. Still stop if any stop condition appears.",
    stopIf: g.safety.stopIf };
}

export function estimateRepair(guideId, replacePriceUSD) {
  const g = guideById(guideId);
  if (!g) return { ok: false, reason: `No guide with id ${guideId}.` };
  const repair = [partsLow(g), partsHigh(g)];
  const replace = Number.isFinite(replacePriceUSD) && replacePriceUSD > 0
    ? [replacePriceUSD, replacePriceUSD] : [g.replaceLow, g.replaceHigh];
  const savedLow = replace[0] - repair[1];
  const savedHigh = replace[1] - repair[0];
  const verdict = repair[1] < replace[0] * 0.5
    ? "Repairing costs well under half of replacing: fix it first."
    : repair[0] > replace[1] * 0.7
      ? "Parts alone approach replacement cost: replace unless the item has sentimental value."
      : "Repair and replace are in the same ballpark: decide by difficulty and how much you like the item.";
  return { ok: true, guideId, title: g.title, minutes: g.minutes, difficulty: g.difficulty,
    repairPartsUSD: repair, replaceUSD: replace, replaceWhat: g.replaceWhat,
    typicalSavingUSD: [savedLow, savedHigh], verdict };
}
