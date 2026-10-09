export type CourseTags = {
  type: string;
  technologies: string[];
  topics: string[];
};

// Tags summarize the supplied course descriptions, not inferred software stacks.
export const courseTags: Record<string, CourseTags> = {
  "GCIS 123": { type: "Programming foundations", technologies: [], topics: ["Computational problem solving", "Problem decomposition", "Debugging", "Object-oriented programming", "Arrays", "Stacks", "Data structures"] },
  "GCIS 124": { type: "Software engineering", technologies: ["UML"], topics: ["Object-oriented programming", "Data structures", "Test-driven development", "Concurrency", "Design patterns", "Inheritance & polymorphism", "File & network I/O", "GUIs", "Exception handling", "Data integrity & security"] },
  "ISTE 140": { type: "Web development", technologies: ["HTML", "CSS", "JavaScript"], topics: ["Responsive design", "Accessibility", "Visual design", "Typography & layout", "Animation", "Prototyping", "Generative AI workflows"] },
  "ISTE 230": { type: "Database design", technologies: [], topics: ["Relational databases", "Data modeling", "Normalization", "Relational algebra", "Schema design", "Data quality", "Data integrity & security", "Responsible AI"] },
  "ISTE 240": { type: "Web development", technologies: ["HTTP"], topics: ["Client-server programming", "Database-driven pages", "Usability", "Accessibility", "Information architecture", "Web design process", "AI tools"] },
  "ISTE 260": { type: "UX & interaction design", technologies: [], topics: ["User-centered design", "Human-computer interaction", "Requirements gathering", "Research & benchmarking", "Storyboarding", "Prototyping", "Usability testing", "Team projects"] },
  "ISTE 340": { type: "Client-side development", technologies: ["APIs"], topics: ["Interactive systems", "Web, mobile & desktop clients", "Platform compatibility", "Object reusability", "Bandwidth & communications", "Development architectures", "Privacy & security"] },
  "ISTE 430": { type: "Systems analysis", technologies: [], topics: ["Requirements elicitation", "Process modeling", "Data modeling", "State modeling", "Object-oriented modeling", "Conceptual, logical & physical models", "Systems development lifecycle", "Team projects"] },
  "ISTE 470": { type: "Data science & ML", technologies: [], topics: ["Data mining", "Classification", "Clustering", "Association rule mining", "Anomaly detection", "Exploratory data analysis", "Data visualization", "Data ethics"] },
  "NSSA 102": { type: "Computer architecture", technologies: ["PC hardware", "Mainframes"], topics: ["Hardware configuration", "Internal components", "Operating system interactions", "Physical security", "Computing mathematics"] },
  "NSSA 221": { type: "Systems administration", technologies: ["Linux", "Windows Server"], topics: ["Service configuration", "Scripting", "Server management", "Deployment strategies", "Troubleshooting", "Security", "Responsible AI", "Hands-on labs"] },
  "NSSA 241": { type: "Computer networking", technologies: ["TCP/IP", "Ethernet", "OSI model"], topics: ["Routing", "Switching", "Network topologies", "Layers 1–3", "LAN technologies", "Network security", "Hands-on labs"] },
  "CSEC 140": { type: "Cybersecurity", technologies: [], topics: ["Adversarial thinking", "Risk assessment", "Authentication", "Encryption", "Network & system security", "Application security", "Security frameworks", "Virtual labs"] },
  "MATH 131": { type: "Mathematics", technologies: [], topics: ["Sets & logic", "Relations", "Combinatorics", "Graph theory", "Number systems", "Regular sets", "Vectors & matrices"] },
  "MATH 161": { type: "Mathematics", technologies: [], topics: ["Limits & continuity", "Derivatives", "Integration", "Differential equations", "Exponential & logarithmic functions", "Geometric series", "Applied calculus"] },
  "STAT 145": { type: "Statistics", technologies: [], topics: ["Exploratory data analysis", "Data visualization", "Data integrity", "Summary statistics", "Normal distribution", "Sampling distributions", "Confidence intervals", "Hypothesis testing"] },
  "CHMG 141": { type: "Chemistry", technologies: [], topics: ["Atomic structure", "Chemical bonding", "Chemical reactions", "Organic chemistry", "Empirical evidence", "Conceptual & mathematical models"] },
  "CHMG 145": { type: "Laboratory science", technologies: [], topics: ["Laboratory techniques", "Data analysis", "Gravimetric analysis", "Volumetric analysis", "Thermal analysis", "Titration", "Spectrophotometry", "Chemical reactions"] },
  "BIOG 140": { type: "Biology", technologies: [], topics: ["Cell & molecular biology", "Biological macromolecules", "DNA replication", "Inheritance", "RNA", "Gene expression", "Protein synthesis", "Enzyme kinetics"] },
  "ECON 101": { type: "Economics", technologies: [], topics: ["Microeconomics", "Supply & demand", "Consumer behavior", "Producer behavior", "Market competition", "Market outcomes"] },
  "PHIL 202": { type: "Ethics & philosophy", technologies: [], topics: ["Virtue ethics", "Deontology", "Consequentialism", "Moral obligations", "Ethical reasoning", "Moral judgment", "Human nature & morality"] },
  "UWRT 150": { type: "Academic communication", technologies: [], topics: ["Analytical reading", "Rhetorical writing", "Critical thinking", "Academic research", "Drafting & revision", "Peer review", "Intellectual property", "Academic integrity"] },
  "MLFR 201": { type: "Language studies", technologies: ["French"], topics: ["Oral communication", "Written communication", "Language foundations", "French-speaking cultures"] },
  "YOPS 10": { type: "University orientation", technologies: [], topics: ["Experiential learning", "University connections", "Self-awareness", "Reflection", "Competency development", "Professional planning"] },
  "ISTE 99": { type: "Career preparation", technologies: [], topics: ["Co-op preparation", "Job search", "Résumés & cover letters", "Interviewing", "Career exploration", "Professional ethics", "Collaboration"] },
  "ISTE 499": { type: "Professional experience", technologies: [], topics: ["Paid co-op", "Full-time professional work", "Applied computing", "Employer evaluations", "Co-op work reports", "Spring 2026", "Summer 2026"] },
  "ANTH 380": { type: "Social sciences", technologies: [], topics: ["Nationalism", "Identity", "Nation & state", "Historical narratives", "Culture & literacy", "Capitalism", "Ethnographic cases", "Europe"] },
  "ARTH 136": { type: "Art history", technologies: [], topics: ["Renaissance art", "Modern art", "Visual analysis", "Forms & styles", "Art & cultural context", "Historical interpretation", "Creative practice"] },
  "BIOL 130": { type: "Bioinformatics", technologies: [], topics: ["Bioinformatics foundations", "Discipline-specific tools", "Research resources", "User environments", "Hands-on exploration"] },
  "ISTE 438": { type: "Databases & cloud", technologies: ["NoSQL", "Cloud databases"], topics: ["Non-relational database design", "Data types", "Data transformation", "Data storage", "Data warehousing", "Relational & non-relational integration", "Programming assignments"] },
  "ISTE 500": { type: "Capstone project", technologies: [], topics: ["Requirements elicitation", "System architecture", "System design", "Sponsor collaboration", "Team-based development", "Project organization", "Development practices"] },
  "NSSA 220": { type: "Automation & scripting", technologies: ["Linux", "Shell scripting", "High-level scripting"], topics: ["Linux commands", "Control structures", "Data structures", "Operating system interfaces", "Structured data processing", "Task automation"] }
};
