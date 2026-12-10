// Each group identifies where its sample courses count in this specific degree.
const pennCatalog = 'https://catalog.upenn.edu/graduate/programs/';
const bostonCatalog = 'https://catalog.northeastern.edu/graduate/';
const penn = { basis: 'Penn catalog · entering Fall 2026 onward', load: '10 Penn course units' };
const boston = { basis: 'Boston · 2026–27 catalog', load: '32 semester hours' };
export const curriculumReviewDate = '2026-12-10';
export const curriculumScheduleNote = 'Course examples come from the published curriculum. Check the Fall 2027 timetable for availability.';

export const curricula = {
  'penn-ee': {
    ...penn,
    groups: [
      { label: 'EE core choices', rule: 'Choose five units from the three EE core lists. The remaining five units include two departmental electives, one engineering elective and two approved open electives.',
        courses: [['ESE 5100', 'Electromagnetics and optics'], ['ESE 5310', 'Digital signal processing']] },
      { label: 'Embedded systems concentration', rule: 'This optional concentration requires both courses below and two electives from its list.',
        courses: [['ESE 5190', 'Smart devices'], ['CIS 5710', 'Computer organization and design']] },
    ],
    completion: 'Complete the degree through courses or count a two-unit thesis (ESE 9990) toward the total.',
    sources: [['EE degree requirements', pennCatalog + 'electrical-engineering-mse/']],
  },
  'neu-ee': {
    ...boston,
    groups: [
      { label: 'Power systems fundamentals', rule: 'In the power systems concentration, choose at least eight semester hours from four fundamentals. These are two of the choices.',
        courses: [['EECE 5682', 'Power system analysis'], ['EECE 5684', 'Power electronics']] },
      { label: 'Power systems electives', rule: 'The coursework route allocates 16 hours to concentration courses and eight more to approved choices. Project and thesis routes reserve part of that space for research.',
        courses: [['EECE 5688', 'Unbalanced power grids'], ['EECE 5690', 'Electric vehicle powertrains']] },
    ],
    completion: 'Power systems offers three routes. Choose coursework, a four-hour project (EECE 7945), or the project followed by a four-hour thesis (EECE 7990).',
    sources: [['Power systems concentration', bostonCatalog + 'engineering/electrical-computer/electrical-computer-engineering-concentration-power-systems-msece/']],
  },
  'penn-me': {
    ...penn,
    groups: [
      { label: 'Engineering mathematics', rule: 'Choose two mathematics units. The degree also includes three concentration units, two MEAM electives, three general electives and a two-semester seminar requirement.',
        courses: [['ENM 5020', 'Numerical methods and modeling'], ['MEAM 5270', 'Finite element analysis']] },
      { label: 'Design and manufacturing concentration', rule: 'MEAM 5140 is required for this concentration. Choose two more subjects from its list, which includes MEAM 5080.',
        courses: [['MEAM 5140', 'Design for manufacturability'], ['MEAM 5080', 'Materials and manufacturing for design']] },
    ],
    completion: 'The standard course plan can include a thesis when a faculty adviser and a suitable research project are available.',
    sources: [['MEAM degree requirements', pennCatalog + 'mechanical-engineering-applied-mechanics-mse/'], ['MEAM research options', 'https://www.me.upenn.edu/masters/']],
  },
  'neu-me': {
    ...boston,
    groups: [
      { label: 'General ME concentration', rule: 'ME 6200 is required. Add four hours each in thermofluids, mechanics or mechatronics, and materials. ME 5685 is one thermofluids choice.',
        courses: [['ME 6200', 'Mathematical methods for mechanical engineers'], ['ME 5685', 'Solar thermal engineering']] },
      { label: 'Mechanics and materials choices', rule: 'ME 5655 counts toward mechanics or mechatronics. MATL 6250 is a materials option. Each fills a different part of the core.',
        courses: [['ME 5655', 'Dynamics and vibration'], ['MATL 6250', 'Soft matter']] },
    ],
    completion: 'Choose coursework, a project (ME 7945), or a project plus thesis (ME 7990). Students receiving a university research, teaching or tuition assistantship must take the thesis route.',
    sources: [['General ME degree requirements', bostonCatalog + 'engineering/mechanical-industrial/mechanical-engineering-concentration-general-msme/']],
  },
  'penn-bioe': {
    ...penn,
    groups: [
      { label: 'BioE core choices', rule: 'Choose two graduate courses each in mathematics, biological science and bioengineering. Add an engineering or biological science elective and a general elective.',
        courses: [['BE 5100', 'Biomechanics and biotransport'], ['BE 5370', 'Biomedical image analysis']] },
      { label: 'Computational medicine electives', rule: 'The biomedical data science and computational medicine concentration lists these options for its four units.',
        courses: [['BE 5210', 'Brain–computer interfaces'], ['BE 5300', 'Computational neuroscience']] },
    ],
    completion: 'Use the final two units for a supervised thesis (BE 9990) or two additional engineering or biological science electives.',
    sources: [['BioE degree requirements', pennCatalog + 'bioengineering-mse/']],
  },
  'neu-bioe': {
    ...boston,
    groups: [
      { label: 'Direct-entry BioE core', rule: 'External entrants take the two core subjects below and the zero-credit seminar BIOE 7390. Each student also chooses a concentration.',
        courses: [['BIOE 6000', 'Principles of bioengineering'], ['BIOE 6100', 'Medical physiology']] },
      { label: 'Biomechanics and mechanobiology concentration', rule: 'Choose two subjects from the concentration list. These examples focus on computational models and the movement of bones and muscles.',
        courses: [['BIOE 5640', 'Computational biomechanics'], ['ME 5665', 'Musculoskeletal biomechanics']] },
    ],
    completion: 'This concentration offers coursework, a project (BIOE 7945), or a project plus thesis (BIOE 7990). Optional co-op brings the catalog total to 33 hours. Some concentration choices can require additional hours.',
    sources: [['Boston BioE curriculum', bostonCatalog + 'engineering/bioengineering/bioengineering-msbioe/']],
  },
  'penn-ds': {
    basis: 'Penn DSAI · first intake Fall 2027', load: '10 Penn course units',
    groups: [
      { label: 'Shared DS and AI core', rule: 'Choose one unit in each of four areas. The courses below are examples for linear algebra or optimization, statistics, machine learning and algorithms, respectively.',
        courses: [['CIS 5150', 'Linear algebra'], ['ESE 5420', 'Statistics for data science'], ['CIS 5200', 'Machine learning'], ['CIS 5020', 'Algorithms']] },
      { label: 'DS concentration', rule: 'Take CIS 5450 and choose databases (CIS 5500) or data mining (STAT 5710). Choose four elective units from any approved group.',
        courses: [['CIS 5450', 'Big data analytics'], ['CIS 5500', 'Databases'], ['STAT 5710', 'Data mining']] },
      { label: 'AI concentration', rule: 'Take CIS 5210 and one approved vision or language course. Two of the four elective units should come from the machine learning and multimodal AI group.',
        courses: [['CIS 5210', 'Artificial intelligence'], ['CIS 5810', 'Computer vision'], ['CIS 5300', 'Natural language processing']] },
    ],
    completion: 'Elective options include a two-unit thesis (DATS 9990), independent study (DATS 5990-001) or an industry capstone (DATS 5990-002). The latter two can carry one or two units.',
    sources: [['DSAI curriculum and elective options', 'https://dsai.engineering.upenn.edu/curriculum/']],
  },
  'neu-ds': {
    ...boston,
    groups: [
      { label: 'Shared DS core', rule: 'All concentrations include data programming, an algorithms or computer engineering choice, a machine learning choice and a capstone. CS 5800 and CS 6140 are options within the core.',
        courses: [['DS 5110', 'Data science essentials'], ['CS 5800', 'Algorithms'], ['CS 6140', 'Machine learning']] },
      { label: 'DS concentration choices', rule: 'Half of the degree is in one concentration. For example, CS students can choose CS 5200, visualization students can choose ARTG 5150, and engineering students can choose EECE 7323.',
        courses: [['CS 5200', 'Database management'], ['ARTG 5150', 'Information visualization'], ['EECE 7323', 'Numerical optimization']] },
    ],
    completion: 'All three concentrations require the four-hour interdisciplinary capstone (DS 5500). The CS concentration also lists a thesis and a project among its electives.',
    sources: [['Boston DS curriculum', bostonCatalog + 'university-interdisciplinary-programs/science-data-ms-bos/']],
  },
  'neu-aiml': {
    ...boston,
    groups: [
      { label: 'Direct-entry AI core', rule: 'Take AI foundations and applied programming with its recitation. Complete the mathematics and machine learning requirements from their respective lists.',
        courses: [['CS 5100', 'Foundations of AI'], ['CS 5130', 'Programming and data processing for AI'], ['CS 5131', 'Programming recitation']] },
      { label: 'ML concentration', rule: 'Algorithms is required in this concentration. Choose eight additional hours from its subject list, which includes language processing and deep learning.',
        courses: [['CS 5800', 'Algorithms'], ['CS 6120', 'Natural language processing'], ['CS 7150', 'Deep learning']] },
    ],
    completion: 'For the ML concentration, choose the four-hour AI capstone (CS 6170) or the master’s project (CS 8674). Co-op is optional.',
    sources: [['Boston AI curriculum', bostonCatalog + 'university-interdisciplinary-programs/artificial-intelligence-ms-bos/']],
  },
  'cmu-msml': {
    basis: 'CMU · standard MSML curriculum', load: '9 courses + 1 full-time practicum',
    groups: [
      { label: 'Six ML core courses', rule: 'The three courses below are required. Fill the other three core slots with one approved course each in introductory ML, deep learning and statistics.',
        courses: [['10-708', 'Probabilistic graphical models'], ['10-718', 'Machine learning in practice'], ['10-725', 'Optimization for machine learning']] },
      { label: 'Three ML electives', rule: 'Choose three electives from different entries on the department list. Independent study with an ML faculty member can count toward this requirement.',
        courses: [['10-714', 'Deep learning systems'], ['11-777', 'Multimodal machine learning'], ['16-720', 'Computer vision']] },
    ],
    completion: 'Complete one full-time semester of ML practice, usually in summer. A machine learning internship or a research project can fulfill the practicum.',
    sources: [['MSML curriculum and practicum', 'https://ml.cmu.edu/academics/machine-learning-masters-curriculum']],
  },
};
