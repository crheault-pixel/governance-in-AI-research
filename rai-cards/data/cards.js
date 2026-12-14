// Sample content for layout testing only. Status labels and texts are placeholders.
// Each card is one object; in the real repo each card becomes a Markdown file with this metadata as frontmatter.

window.PHASES = [
  { id: "intake",  n: "1", name: "Project intake",        blurb: "Scope the work, screen for risk, set up partners and data basics." },
  { id: "design",  n: "2", name: "Research design",       blurb: "Choose methods, safeguards and an evaluation plan before you build." },
  { id: "execute", n: "3", name: "Execute & iterate",     blurb: "Run experiments, watch for surprises, know when to pause." },
  { id: "publish", n: "4", name: "Publication & sharing", blurb: "Document, review and release responsibly." },
  { id: "monitor", n: "5", name: "Ongoing monitoring",    blurb: "If applicable: keep watching, retain or delete data, close out." },
  { id: "anytime", n: "∞", name: "Anytime",               blurb: "Cards you may need at any phase." }
];

window.TRACKS = {
  general: "General",
  data: "Data",
  "ai-work": "AI-assisted work",
  partners: "People & partners"
};

window.TYPES = { decision: "Decision", artifact: "Artifact", practice: "Practice", trigger: "Trigger" };
window.STATUSES = { required: "Required", expected: "Expected", recommended: "Recommended" };

window.ROUTER = [
  { label: "Start a new project",             ids: ["project-scope", "risk-screen", "partners-coi"] },
  { label: "Use a new dataset",               ids: ["licensing-in", "privacy-consent", "dataset-eval"] },
  { label: "Use an AI tool on project data",  ids: ["ai-tools-data", "privacy-consent", "ai-autonomy"] },
  { label: "Share a model or dataset",        ids: ["pre-pub", "model-card", "licensing-out"] },
  { label: "Write up results",                ids: ["ai-disclosure", "pre-pub"] },
  { label: "Something went wrong",            ids: ["incident", "stop-escalate"] }
];

window.CARDS = [
  {
    id: "project-scope", title: "Scope the project", phase: "intake", track: "general", type: "decision", status: "expected", time: "30 min",
    why: "Vague scope is how a small study quietly becomes something no one reviewed.",
    when: "At the start of every project.",
    think: ["What question are we answering, and what are we explicitly not doing?", "Who could be affected by the work or its results?", "What are we assuming that we have not checked?"],
    do: ["Write a half-page project definition: goal, out-of-scope, assumptions.", "List the data, models and partners involved.", "Name an owner for decisions and a person to escalate to."],
    red: ["Scope keeps expanding without a re-check.", "No one can say who signs off."],
    done: "A one-page project definition stored with the project.",
    resources: [{ label: "Project definition template", note: "placeholder" }]
  },
  {
    id: "risk-screen", title: "Screen for risk (incl. dual use)", phase: "intake", track: "general", type: "decision", status: "required", time: "15 min",
    why: "A project that seemed benign can enable misuse, and it is cheapest to notice before design work starts.",
    when: "Always at intake. Takes minutes for low-risk work.",
    think: ["Could the model, data or results meaningfully help someone cause harm?", "Does it involve personal, sensitive or partner-restricted data?", "Who is affected if it fails or is misused?", "Is there foreign-partner, funding or export-control exposure?"],
    do: ["Answer the screening questions and record any 'yes' with your reasoning.", "Let the answers route you to deeper cards (privacy, research security, ethics review).", "Store the screening note with the project record."],
    red: ["Anything that might give serious uplift for harm: pause and escalate before designing."],
    done: "A screening note attached to the project.",
    resources: [{ label: "NIST AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework", note: "go deeper" }, { label: "Screening form", note: "placeholder" }]
  },
  {
    id: "partners-coi", title: "Check partners, funding & conflicts", phase: "intake", track: "partners", type: "decision", status: "required", time: "20 min",
    why: "Funders and partners can shape what you may publish, share or use, and conflicts are easiest to handle when disclosed early.",
    when: "When any external funder, partner or institution is involved.",
    think: ["Who funds this and do they have publication or IP conditions?", "Does any partner have access to our data or outputs?", "Does anyone involved have a conflict of interest?"],
    do: ["List partners and what each receives or provides.", "Disclose conflicts to the named contact.", "Check partner agreements against your release plans."],
    red: ["A partner restricts publication in a way you did not expect."],
    done: "A partner and funding summary, with conflicts disclosed.",
    resources: [{ label: "Research security guidance for partnerships", note: "placeholder" }]
  },
  {
    id: "privacy-consent", title: "Confirm privacy & consent basis", phase: "intake", track: "data", type: "decision", status: "required", time: "20 min",
    why: "Whether you may use the data at all depends on how it was collected and what people agreed to.",
    when: "Before using any data that relates to people.",
    think: ["Do the data relate to identifiable people, directly or by combination?", "What did people consent to, and does this use fit?", "Is an ethics board review needed?"],
    do: ["Identify the legal and consent basis for each dataset.", "Minimise: drop fields you do not need.", "Decide how identifiers will be removed or protected."],
    red: ["Consent terms are unknown or do not cover your use.", "Re-identification looks possible."],
    done: "A short data-use note recording basis, minimisation and approvals.",
    resources: [{ label: "Ethics board / privacy office contact", note: "local config" }]
  },
  {
    id: "licensing-in", title: "Check inbound licences & terms", phase: "intake", track: "data", type: "decision", status: "expected", time: "15 min",
    why: "Datasets, models and APIs come with licences and terms that can limit use or release.",
    when: "Whenever you bring in a dataset, model, code or API.",
    think: ["Does the licence allow our use, including release of results or derived models?", "Are there use restrictions or attribution duties?"],
    do: ["Record source, version and licence for each input.", "Flag anything non-commercial, restricted or unclear."],
    red: ["No licence is stated.", "Terms forbid a use you planned."],
    done: "An inputs list with licences and sources.",
    resources: [{ label: "Inputs register template", note: "placeholder" }]
  },
  {
    id: "ai-tools-data", title: "Decide which AI tools may see which data", phase: "intake", track: "ai-work", type: "decision", status: "required", time: "10 min",
    why: "Pasting project data into an external AI tool can be an unreviewed disclosure.",
    when: "Before using any AI assistant, coding tool or agent on project material.",
    think: ["What is the most sensitive thing this tool could see?", "Where does the data go and is it retained or used for training?", "Is there an approved tool for this data class?"],
    do: ["Classify the data (public, internal, sensitive).", "Use only tools approved for that class.", "Keep sensitive data out of unapproved tools."],
    red: ["You are unsure whether a tool is approved for the data."],
    done: "A line in the project record naming tools and data classes allowed.",
    resources: [{ label: "Approved tools list", note: "local config" }]
  },
  {
    id: "safeguards", title: "Set technical safeguards", phase: "design", track: "general", type: "practice", status: "expected", time: "1 hour",
    why: "Access, secrets and model weights are easy to leave exposed during fast experimentation.",
    when: "When setting up your environment and again if the risk level changes.",
    think: ["Who needs access to data, code and weights, and who does not?", "Where are secrets and credentials kept?"],
    do: ["Apply least-privilege access.", "Keep secrets out of repositories.", "Decide where sensitive artifacts live and how they are backed up."],
    red: ["Credentials or sensitive data found in a repository."],
    done: "A short environment and access note.",
    resources: [{ label: "Environment security checklist", note: "placeholder" }]
  },
  {
    id: "dataset-eval", title: "Evaluate a dataset before use", phase: "design", track: "data", type: "practice", status: "expected", time: "1 to 3 hours",
    why: "Problems in the data (gaps, bias, label noise, contamination) become problems in every result.",
    when: "Before training or evaluating on any new dataset.",
    think: ["Who or what is missing from this data?", "How were labels produced, and by whom?", "Could the evaluation data overlap with training data?"],
    do: ["Read or write the datasheet.", "Check representativeness and obvious quality issues.", "Record known limitations."],
    red: ["No documentation and no way to learn where the data came from."],
    done: "A completed datasheet or dataset note.",
    resources: [{ label: "Datasheets for Datasets (Gebru et al.)", url: "https://arxiv.org/abs/1803.09010", note: "template basis" }]
  },
  {
    id: "eval-plan", title: "Write an evaluation plan", phase: "design", track: "general", type: "artifact", status: "expected", time: "1 hour",
    why: "Deciding what 'good' and 'unsafe' mean before you see results keeps evaluation honest.",
    when: "Before running main experiments.",
    think: ["What capabilities and risks should we test?", "What would make us stop or change course?", "Do we test misuse, not only typical use?"],
    do: ["List metrics and test sets, including misuse tests.", "Set thresholds or decision points in advance.", "Note limits of the evaluation."],
    red: ["The plan only measures what already looks good."],
    done: "An evaluation plan agreed before experiments run.",
    resources: [{ label: "Evaluation plan template", note: "placeholder" }]
  },
  {
    id: "experiment-log", title: "Keep an experiment and decision log", phase: "execute", track: "general", type: "practice", status: "recommended", time: "ongoing",
    why: "A log makes results reproducible and shows later why you decided what you did.",
    when: "Throughout execution.",
    think: ["Could someone else reproduce this run?", "Did we change plans, and why?"],
    do: ["Version code, data and configs.", "Record decisions and surprises as they happen."],
    red: ["A key result cannot be reproduced."],
    done: "A running log stored with the project.",
    resources: [{ label: "Log template", note: "placeholder" }]
  },
  {
    id: "ai-autonomy", title: "Set review rules for AI-assisted work", phase: "execute", track: "ai-work", type: "practice", status: "expected", time: "15 min",
    why: "AI tools can produce plausible errors in code, analysis and text, and agents can take actions you did not intend.",
    when: "When AI writes code, analysis or text, or when an agent acts on your behalf.",
    think: ["What can go wrong if this output is wrong and nobody checks?", "What may the agent do without asking?"],
    do: ["Decide which outputs need human review before use.", "Limit agent permissions to what the task needs.", "Test AI-written code and verify AI-written claims."],
    red: ["An agent has write or delete access you did not intend."],
    done: "A short note of review rules for the project.",
    resources: [{ label: "AI use guidance", note: "placeholder" }]
  },
  {
    id: "stop-escalate", title: "Know when to pause and escalate", phase: "execute", track: "general", type: "trigger", status: "required", time: "5 min",
    why: "Concerning results are easier to handle when you already agreed what triggers a pause.",
    when: "Whenever results or behaviour are unexpected or concerning.",
    think: ["Is this result more capable or more risky than planned?", "Would we be comfortable explaining this decision later?"],
    do: ["Pause the relevant work.", "Tell your named contact and record what you saw.", "Re-run risk screening if scope or capability changed."],
    red: ["You feel pressure to proceed without telling anyone."],
    done: "An escalation note and a decision recorded.",
    resources: [{ label: "Escalation contact", note: "local config" }]
  },
  {
    id: "model-card", title: "Write a model card", phase: "publish", track: "general", type: "artifact", status: "expected", time: "2 hours",
    why: "Users need to know what a model is for, how it was tested and where it fails.",
    when: "Before releasing or sharing a model.",
    think: ["Who should and should not use this?", "What were the known limits and failure modes?"],
    do: ["Fill in intended use, data, evaluation and limits.", "Link the evaluation plan and results."],
    red: ["You cannot state any limitations."],
    done: "A model card published with the model.",
    resources: [{ label: "Model Cards for Model Reporting (Mitchell et al.)", url: "https://arxiv.org/abs/1810.03993", note: "template basis" }]
  },
  {
    id: "pre-pub", title: "Run a pre-publication review", phase: "publish", track: "general", type: "decision", status: "required", time: "1 to 2 days",
    why: "A last check catches leaks, overclaims and misuse risks before they are public.",
    when: "Before submitting a paper, releasing code, data or weights.",
    think: ["Does the release include anything sensitive or restricted?", "Could the artifact be misused, and have we reduced that risk?", "Do claims match the evidence?"],
    do: ["Re-check the screening note against what you are releasing.", "Decide what to release, to whom, and with what access.", "Get the named sign-off."],
    red: ["New risks appear that the screening did not cover."],
    done: "A recorded release decision with sign-off.",
    resources: [{ label: "Release decision form", note: "placeholder" }]
  },
  {
    id: "licensing-out", title: "Choose outbound licence & access", phase: "publish", track: "data", type: "decision", status: "expected", time: "30 min",
    why: "The licence and access level decide how others can use what you release.",
    when: "When releasing code, data or models.",
    think: ["Open, gated or not released?", "Should use restrictions apply?"],
    do: ["Pick a licence consistent with inbound terms.", "State access conditions and contact."],
    red: ["An inbound licence blocks your preferred release."],
    done: "Licence and access statement in the release.",
    resources: [{ label: "Licence chooser", note: "placeholder" }]
  },
  {
    id: "ai-disclosure", title: "Disclose how AI was used", phase: "publish", track: "ai-work", type: "artifact", status: "expected", time: "20 min",
    why: "Readers and reviewers need to know where AI contributed so they can judge the work.",
    when: "When writing up or releasing results.",
    think: ["Where did AI help (code, analysis, writing)?", "What did a human verify?"],
    do: ["Record tools, purpose and human checks.", "Include the statement in the paper or README."],
    red: ["You cannot say which parts AI produced."],
    done: "An AI-use statement included with the output.",
    resources: [{ label: "AI Usage Cards", note: "example format" }]
  },
  {
    id: "retention-closeout", title: "Plan retention and closeout", phase: "monitor", track: "data", type: "practice", status: "expected", time: "30 min",
    why: "Data kept longer than needed is risk without benefit.",
    when: "Decide at intake, carry out at project end.",
    think: ["How long do we need this data, and who decides?", "What must be archived and what deleted?"],
    do: ["Record the retention period up front.", "At closeout, archive or delete, and revoke access."],
    red: ["No one owns the data after the project ends."],
    done: "A closeout record: what was kept, deleted and where.",
    resources: [{ label: "Retention schedule", note: "local config" }]
  },
  {
    id: "incident", title: "Respond to an incident", phase: "anytime", track: "general", type: "trigger", status: "required", time: "start now",
    why: "Data leaks, exposed credentials or unsafe findings need fast, calm handling.",
    when: "As soon as you notice something went wrong, at any phase.",
    think: ["What happened, and is it still happening?", "Who could be affected?"],
    do: ["Contain it (revoke access, stop the run).", "Tell the named contact immediately.", "Write down what you know; do not delete evidence."],
    red: ["You are tempted to wait and see."],
    done: "An incident report and agreed follow-up.",
    resources: [{ label: "Incident contact", note: "local config" }]
  }
];
