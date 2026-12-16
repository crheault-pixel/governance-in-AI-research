// Landing page content that is not on the cards: further resources, contacts, glossary.
// Templates are NOT listed here: they come from rai-cards/data/cards.js (TEMPLATES).

window.RESOURCES = [
  { group: "Frameworks & standards", items: [
    { title: "NIST AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework", note: "A voluntary framework for mapping, measuring and managing AI risk." },
    { title: "CAISI alignment", url: "", note: "Link to be added." }
  ]},
  { group: "Documentation practices", items: [
    { title: "Datasheets for Datasets (Gebru et al.)", url: "https://arxiv.org/abs/1803.09010", note: "Questions to document how a dataset was made and should be used." },
    { title: "Model Cards for Model Reporting (Mitchell et al.)", url: "https://arxiv.org/abs/1810.03993", note: "A short, standard report to publish alongside a model." }
  ]},
  { group: "Further reading", items: [
    { title: "To be added", url: "", note: "Suggest a reading through the contribute section below." }
  ]}
];

// Who to ask. Replace the placeholders with real names, teams or addresses.
window.CONTACTS = [
  { topic: "General questions about these cards", who: "To be added" },
  { topic: "Research ethics & privacy", who: "To be added" },
  { topic: "Research security, partners & funding", who: "To be added" },
  { topic: "Something went wrong (incidents)", who: "To be added" }
];

window.GLOSSARY = [
  { term: "Dual use", def: "Research that is meant to help but could also be used to cause harm." },
  { term: "Datasheet", def: "A document describing how a dataset was collected, what it contains and how it should be used." },
  { term: "Model card", def: "A short report published with a model, covering its intended use, evaluation and limitations." },
  { term: "Data minimisation", def: "Collecting and keeping only the data you actually need." },
  { term: "Responsible disclosure", def: "Telling the right people about a risk or vulnerability before making it public." }
];
