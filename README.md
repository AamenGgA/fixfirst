# FixFirst — an open agentic website for community repair

**One line:** FixFirst is a browser-native agent network that triages broken
everyday objects — it checks whether a repair is *safe*, whether it is *worth
it* versus replacing, builds your repair plan, and posts a help request to the
neighborhood board when you get stuck.

Built for the **Open Agentic Web Challenge** (Cognizant / Devpost,
deadline 2027-01-11 16:00 UTC). It conforms to the Worldwide Agentic Web MVP
spec: a public `agent-manifest.json`, a resolved data-only network definition
(`fixfirst_repair.network.json`), a browser runtime, and an interactive page.
No server, no account, no publisher API key: visitors bring their own LLM key
(BYOK, Otari by default), and the manual page works with no key at all.

## Run it locally

```shell
node <agentic-web-repo>/skills/agentify-website/scripts/serve_site.mjs . --port 8080
# then open http://localhost:8080/
```

Any static host works for production (GitHub Pages, Cloudflare Pages, Netlify),
provided the public agent files are served over HTTPS with
`Access-Control-Allow-Origin: *` so other agent sites can read them:
`agent-manifest.json`, `fixfirst_repair.network.json`, `links.json`,
`agent-mcp.json`, `.well-known/*.json`, `bridge/agent-manifest.json`.

## How it works

Three agents, each with a real reason to exist:

| Agent | Job | Tools |
| --- | --- | --- |
| `repair_concierge` (front) | Diagnose against the catalog, compare repair vs. replace, manage the repair plan | `get_repair_state`, `search_guides`, `get_guide`, `estimate_repair`, `add_to_plan`, `remove_from_plan` |
| `safety_scout` | Runs the site's **deterministic** safety check; the model relays the verdict, it never invents one | `assess_safety`, `get_guide`, `get_repair_state` |
| `request_desk` | The only agent that can publish a board request (irreversible; the visitor confirms in the browser) | `get_repair_state`, `publish_help_request` |

Design choices that matter:

- **Grounded, never fabricated.** Every price, step, tool, and stop condition
  comes from the site's own catalog (`js/repair-data.js`) through site actions.
  The same functions power the manual UI and the agents.
- **Safety is code, not vibes.** Red-flag symptoms (swollen battery, smoke,
  sparks, gas smell, flooding) return a hard `stop` verdict from a rule engine,
  whatever the model thinks. A repair assistant that hallucinates "sure, open
  the swollen battery" is worse than no assistant.
- **Callable by other agent sites.** The bridge shares the public catalog reads
  (`search_guides`, `get_guide`, `assess_safety`, `estimate_repair`,
  `get_repair_state`) with every origin, so a housing, sustainability, or
  neighborhood site can ask FixFirst "is this safe and worth fixing?" and get
  grounded answers — while visitor state (plan, board) never leaves the page.
- **Honest limits.** FixFirst cannot sell parts, book a plumber, or diagnose
  gas appliances, wall wiring, or brakes — and the agents say so plainly.

## Conformance

Checked with the challenge's own script against a local server:

```shell
node conformance/check_site.mjs http://localhost:8080/ --local-site
```

Result: **every file check PASS** (S1, M1–M5, L1, N1–N12, F1, R1; S2 warns
only because localhost is http, which is expected before hosting). The page
check could not run in the build sandbox (its Chrome is policy-blocked), so
re-run the full check once after hosting on HTTPS — that is also exactly what
the judges run. Unit tests: `node --test "tests/*.test.mjs"` (8 passing).

The browser runtime in `runtime/` is the challenge skill's reference runtime
(Apache-2.0, copied unchanged, as the skill instructs).

---

## Devpost submission draft (English)

**Project name:** FixFirst — Repair It Before You Replace It

**Tagline:** A community repair triage desk whose agent network runs entirely
in your browser — and that any other agent website can call.

**What it does.** Most broken things are one cheap part away from working
again, but people replace them because they cannot answer three questions:
*Is it safe for me to fix? Is it worth it? Where do I start?* FixFirst
answers all three. Describe what broke — a flat bike tire, a dripping faucet,
a washing machine that won't drain — and a three-agent network running in your
browser searches a grounded repair catalog, runs a deterministic safety check,
compares parts cost against replacement cost, and builds a visible repair plan
with total time, parts budget, and tool list. Stuck? The assistant posts a help
request to the neighborhood board — the one irreversible action, isolated in
its own agent and confirmed by you in the browser before it runs.

**How we built it.** FixFirst is a static site conforming to the Worldwide
Agentic Web MVP spec: a public `agent-manifest.json`, a resolved data-only
Neuro SAN network (`fixfirst_repair.network.json`, authored as HOCON), the
reference browser runtime, and eight site actions wrapping the page's own
functions, so the manual UI and the agents share one source of truth. Inference
is bring-your-own-key (Otari by default): no server, no publisher key, and the
page stays fully usable with no key at all.

**The idea we're proudest of: safety as code, not vibes.** A repair assistant
that hallucinates is dangerous. So the safety verdict never comes from the
model. `safety_scout` calls a deterministic rule engine: red-flag symptoms —
a swollen lithium battery, smoke, sparks, a gas smell, flooding — return a
hard STOP with the reason, and the front agent is instructed to relay it and
withhold repair steps. The model's job is conversation; the site's job is
judgment.

**Built for the open agentic web.** FixFirst is not just a chatbot on a page.
Its bridge shares the public catalog reads with every origin, so any other
agent website — a housing co-op, a sustainability dashboard, a neighborhood
forum — can load the `fixfirst_repair` network and ask "is this safe and worth
fixing?" with grounded answers, while each visitor's plan and board stay
private on their own page. That is the agentic web working as intended:
capabilities published once, composed anywhere, with consent and confirmation
owned by the browser.

**Challenges.** Grounding without bloat (facts live in actions, not prompts),
splitting agents only where it earns its model calls (safety knowledge and the
irreversible publish action), and making the no-key experience still useful.

**What's next.** More guides (community-contributed, reviewed like code), a
real board backend with neighbor replies, parts-availability partners called
as peer agent networks, and a "repair café mode" that batches a street's
requests into a Saturday session.

---

## Demo video script (under 2 minutes, entrant narrating on camera)

Rules reminder: < 2:00, shows the project running in a browser, you explain it
yourself (not AI-generated voice), public on YouTube, no copyrighted music.

| Time | On screen | You say |
| --- | --- | --- |
| 0:00–0:15 | FixFirst homepage, scroll the guide cards | "This is FixFirst. Most broken things are one cheap part away from working again — people replace them because they can't tell if a repair is safe, or worth it. FixFirst's agents answer that, entirely in the browser." |
| 0:15–0:45 | Chat: "My bike tire keeps going flat. Is it worth fixing, and what do I need?" Show the answer + add to plan | "I describe the problem. The front agent searches the repair catalog, a safety agent checks it, and it compares a ten-dollar tube against a new bike — then adds it to my plan on the page. Every number comes from the site's own data, not the model's imagination." |
| 0:45–1:10 | Chat: "My phone battery looks swollen and the screen is lifting. Can I replace it myself?" Show the STOP verdict | "Now the important part. A swollen battery is dangerous, and the safety verdict doesn't come from the model — it's a deterministic rule in the site's code. The agent relays a hard stop and refuses to give steps. Safety as code, not vibes." |
| 1:10–1:35 | Chat: "Post a help request for my washing machine that won't drain. I'm Sam, and I already checked the filter." Show confirmation dialog, confirm, board updates | "When I'm stuck, it posts to the neighborhood board. Publishing is irreversible, so it lives in its own agent, and the browser makes me confirm before anything runs." |
| 1:35–1:55 | Open `agent-manifest.json` in a tab; back to homepage | "And because FixFirst publishes its agent network openly, any other agent website can call it and ask 'is this safe and worth fixing?' — that's the open agentic web. Thanks for watching." |

Before recording: add your Otari (or other provider) key in
**⚙ AI model settings**, run each prompt once to warm up, and record at a
readable zoom. Delete the saved key setup afterwards.
