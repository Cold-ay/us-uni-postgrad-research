# US postgraduate research — Fall 2027

A public reference for comparing US master’s routes in engineering, data science, AI and machine learning, computer science, business and finance. No tuition budget or US location limit is applied. Hong Kong and Taiwan scholarship eligibility must be checked separately.

The website covers **30 MBA schools and 33 graduate CS departments** in the U.S. News April 2026 release, preserving ties through numeric rank 30. These are two separate rankings. CS department positions do not rank the particular MS or MEng listed.

- [Live website](https://us-uni-postgrad-research.vercel.app/)
- [Ranking provenance, caveats and complete lists](01-sources/us-news-april-2026.md)
- [Computer science](02-computer-science/README.md)
- [MBA](03-business/README.md)
- [Shared scholarship library](04-scholarships/README.md)
- [Research methodology and other sources](01-sources/source-guide.md)

The 10 December 2026 research covers 10 campus degrees across five fields. Each dossier identifies core and elective subjects by course code, explains the graduation options and links to the official curriculum. The website’s **With course research** filter shows all ten. Search accepts field abbreviations, course codes and subject names.

| Field | Program dossiers |
| --- | --- |
| EE · Electrical engineering | [Penn](06-engineering/electrical/programs/penn-ee.md), [Northeastern](06-engineering/electrical/programs/neu-ee.md) |
| ME · Mechanical engineering | [Penn](06-engineering/mechanical/programs/penn-me.md), [Northeastern](06-engineering/mechanical/programs/neu-me.md) |
| BioE · Bioengineering | [Penn](06-engineering/bioengineering/programs/penn-bioe.md), [Northeastern](06-engineering/bioengineering/programs/neu-bioe.md) |
| DS · Data science | [Penn DSAI](07-data-science/programs/penn-ds.md), [Northeastern](07-data-science/programs/neu-ds.md) |
| AI/ML · Artificial intelligence and machine learning | [Penn DSAI](07-data-science/programs/penn-ds.md), [Northeastern AI](08-ai-machine-learning/programs/neu-aiml.md), [Carnegie Mellon ML](08-ai-machine-learning/programs/cmu-msml.md) |

Penn’s joint DSAI degree shares one dossier across DS and AI/ML. Each profile also lists tuition and its billing period, admissions evidence, a faculty research example, internship options and funding sources.

The direct U.S. News tables were inaccessible. Positions are reported from Clear Admit (MBA) and IvyPath Advisory (CS), with selected university cross-checks. Every profile carries a source link; the source note explains the verification limit.

Each program has a separate dossier. Shared awards live under `04-scholarships/opportunities` and are linked by ID; reusing a record across programs does not imply repeat eligibility or permission to combine awards.

`dist/catalog.js` stores ranked schools; `dist/research-details.js` stores sourced findings. `npm run build` regenerates dossiers, the CSV and the notebook. See DEVELOPMENT.md for implementation details.
