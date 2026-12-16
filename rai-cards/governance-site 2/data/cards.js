// Card content. Mirrors the "Table-Governance" spreadsheet: one card per column.
// Leave a field empty ("" or []) if it is not written yet.
//
//   title        Card title
//   section      one of the SECTIONS ids below (the spreadsheet's "Stage")
//   tiers        Level tag, e.g. ["L1", "L2", "L3"] or ["L3"]
//   templates    Number of templates (shown on the closed card)
//   description  Short description
//   actions      Actions, one per item
//   resources    Templates & resources: { title, url } (url can be "" until the link exists)

window.SECTIONS = [
  { id: "intake",  n: "1", name: "Project intake" },
  { id: "design",  n: "2", name: "Research design" },
  { id: "execute", n: "3", name: "Execute & evaluate" },
  { id: "publish", n: "4", name: "Publication & sharing" },
  { id: "monitor", n: "5", name: "Ongoing monitoring" },
  { id: "data",    n: "6", name: "Data", overarching: true },
  { id: "humanai", n: "7", name: "Human–AI collaboration", overarching: true }
];

window.CARDS = [
  // 1. Project intake
  { title: "Problem definition and value alignment", section: "intake", tiers: ["L1", "L2", "L3"], templates: 1,
    description: "Structure your project and its goals, and verify it aligns with the mission and values of your supporting organization.",
    actions: ["Check CAISI alignment", "Fill project proposal sheet"],
    resources: [{ title: "Project proposal & planning sheet", url: "" }] },
  { title: "Risk screening", section: "intake", tiers: ["L3"], templates: 1,
    description: "Map the potential risks that doing this project could entail to help anticipate potential blockers and issues.",
    actions: [],
    resources: [{ title: "Risk mapping exercise (impact, likelihood axis)", url: "" }] },
  { title: "Research security overview", section: "intake", tiers: [], templates: 3, description: "", actions: [], resources: [] },
  { title: "Funding partners & conflicts of interest", section: "intake", tiers: ["L3"], templates: 2, description: "", actions: [], resources: [] },
  { title: "IRB & ethics clearance", section: "intake", tiers: ["L1", "L2", "L3"], templates: 0, description: "", actions: [], resources: [] },

  // 2. Research design
  { title: "Impact assessment", section: "design", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Technical safeguards", section: "design", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Evaluation plan", section: "design", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Compute & environmental accounting", section: "design", tiers: [], templates: 0,
    description: "Plan ahead the type of compute needed and the anticipated environmental impact of your project.",
    actions: [
      "Establish guidelines you commit to follow to reduce impact",
      "List metrics you will collect for monitoring your impact (ex: LLM calls per user action, traffic by model, approximate tokens per request)"
    ],
    resources: [{ title: "Recommendations from Sustainable AI guidance (Etsy)", url: "" }] },
  { title: "Release & openness boundaries", section: "design", tiers: [], templates: 0, description: "", actions: [], resources: [] },

  // 3. Execute & evaluate
  { title: "Experiment monitoring & review triggers", section: "execute", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Safety & capability eval", section: "execute", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Model & systems cards", section: "execute", tiers: [], templates: 0, description: "", actions: [], resources: [] },

  // 4. Publication & sharing
  { title: "Pre-publication review", section: "publish", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Responsible disclosure", section: "publish", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Licensing & access", section: "publish", tiers: [], templates: 0, description: "", actions: [], resources: [] },

  // 5. Ongoing monitoring
  { title: "Anomaly detection", section: "monitor", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Incident response", section: "monitor", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Closeout and sunset", section: "monitor", tiers: [], templates: 0, description: "", actions: [], resources: [] },

  // 6. Data (overarching)
  { title: "Dataset evaluation", section: "data", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Documenting data", section: "data", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Data storage, handling, retention", section: "data", tiers: [], templates: 0, description: "", actions: [], resources: [] },

  // 7. Human–AI collaboration (overarching)
  { title: "Responsible use of AI", section: "humanai", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Data boundaries", section: "humanai", tiers: [], templates: 0, description: "", actions: [], resources: [] },
  { title: "Automation policy", section: "humanai", tiers: [], templates: 0, description: "", actions: [], resources: [] }
];
