// Responsible Research Cards: content.
// Source of truth while drafting: the shared Google Doc. Copy finished cards here.
// Used by both rai-cards/index.html and the landing page (../index.html).
//
// A card:
//   id        short, unique, used in links (rai-cards/#risk-screening)
//   title     card title
//   level     "L1" | "L2" | "L3" | null (not decided yet)
//   stage     one of STAGES[].id
//   summary   short description (up to ~150 words). Empty = card still being written.
//   actions   list of things to do
//   templates list of TEMPLATES ids

window.STAGES = [
  { id: "intake",  n: "1", name: "Project intake",           blurb: "Scoping, where it fits, plan, assumptions, risk mapping." },
  { id: "design",  n: "2", name: "Research design",          blurb: "Approach, methodology, data needs." },
  { id: "execute", n: "3", name: "Execute, evaluate & iterate", blurb: "Modelling, training, evaluating results, adjusting." },
  { id: "publish", n: "4", name: "Publication & sharing",    blurb: "Preparing publications and datasets for release." },
  { id: "monitor", n: "5", name: "Ongoing monitoring & hygiene", blurb: "If applicable: after release, and closing out." },
  { id: "data",    n: "D", name: "Data processing & handling", blurb: "Finding, curating, preparing and evaluating datasets. Applies at every stage.", crossCutting: true },
  { id: "ai",      n: "AI", name: "Human–AI collaboration in research", blurb: "Using AI for coding, writing, documentation and monitoring the work. Applies at every stage.", crossCutting: true }
];

// Placeholder definitions: replace once the team agrees what each level means.
window.LEVELS = {
  L1: { name: "Level 1", blurb: "Definition to be agreed." },
  L2: { name: "Level 2", blurb: "Definition to be agreed." },
  L3: { name: "Level 3", blurb: "Definition to be agreed." }
};

// Templates live in Google Docs. Add the share link in `url` when a template is ready.
window.TEMPLATES = [
  { id: "project-proposal", title: "Project proposal & planning sheet", url: "" },
  { id: "risk-mapping",     title: "Risk mapping exercise (impact × likelihood)", url: "" }
];

// "I'm about to…" shortcuts on the cards page.
window.ROUTER = [
  { label: "Start a new project",          ids: ["problem-definition", "risk-screening", "research-security", "funding-partners-coi"] },
  { label: "Use a new dataset",            ids: ["dataset-evaluation", "datasheets", "data-storage", "privacy-consent"] },
  { label: "Use AI tools in my research",  ids: ["intentional-ai-use", "automation-policy", "tools-data-boundaries"] },
  { label: "Release a paper, model or dataset", ids: ["pre-publication-review", "model-cards", "licensing-access", "responsible-disclosure"] },
  { label: "Something went wrong",         ids: ["incident-response", "re-review-triggers"] }
];

function card(id, stage, title, extra) {
  return Object.assign({ id: id, stage: stage, title: title, level: null, summary: "", actions: [], templates: [] }, extra || {});
}

window.CARDS = [
  // 1. Project intake
  card("problem-definition", "intake", "Problem definition and value alignment", {
    summary: "Structure your project and its goals, and verify it aligns with the mission and values of your supporting organization.",
    actions: ["Check CAISI alignment.", "Fill in the project proposal sheet."],
    templates: ["project-proposal"]
  }),
  card("risk-screening", "intake", "Risk screening (incl. dual use)", {
    summary: "Map the potential risks that doing this project could entail to help anticipate potential blockers and issues.",
    templates: ["risk-mapping"]
  }),
  card("research-security", "intake", "Research security review"),
  card("funding-partners-coi", "intake", "Funding, partners & conflict of interest"),

  // 2. Research design
  card("impact-assessment", "design", "Impact assessment"),
  card("technical-safeguards", "design", "Technical safeguards"),
  card("evaluation-plan", "design", "Evaluation plan"),
  card("release-boundaries", "design", "Release & openness boundaries"),

  // 3. Execute, evaluate & iterate
  card("experiment-monitoring", "execute", "Experiment monitoring"),
  card("safety-capability-eval", "execute", "Safety & capability evaluation"),
  card("re-review-triggers", "execute", "Re-review triggers"),

  // 4. Publication & sharing
  card("model-cards", "publish", "Model cards"),
  card("pre-publication-review", "publish", "Pre-publication review"),
  card("responsible-disclosure", "publish", "Responsible disclosure"),
  card("licensing-access", "publish", "Licensing and access"),

  // 5. Ongoing monitoring & hygiene
  card("anomaly-detection", "monitor", "Anomaly detection"),
  card("data-retention", "monitor", "Data retention policy"),
  card("incident-response", "monitor", "Incident response"),
  card("closeout-sunset", "monitor", "Closeout and sunset"),

  // Data processing & handling
  card("dataset-evaluation", "data", "Dataset evaluation"),
  card("datasheets", "data", "Datasheets & documentation"),
  card("data-storage", "data", "Data storage, access & handling"),
  card("privacy-consent", "data", "Privacy and consent"),

  // Human–AI collaboration in research
  card("automation-policy", "ai", "Automation policy"),
  card("intentional-ai-use", "ai", "Intentional AI use guidelines"),
  card("tools-data-boundaries", "ai", "Improved tools and data boundaries")
];
