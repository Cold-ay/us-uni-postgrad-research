// Selected campus programs, checked against university sources on 10 December 2026.
import { curricula } from './curricula.js';
const pennAdmissions = 'https://gradadm.engineering.upenn.edu/how-to-apply/';
const pennFees = 'https://srfs.upenn.edu/costs-budgeting/seas';
const pennAid = 'https://gradadm.engineering.upenn.edu/funding-your-education/';
const neuFees = 'https://studentfinance.northeastern.edu/billing-payments/tuition-and-fees/';
const coe = 'https://coe.northeastern.edu/academics-experiential-learning/graduate-school-of-engineering/';
const neuAdmissions = coe + 'graduate-admissions/';
const neuAid = coe + 'graduate-tuition-financial-aid/';
const khouryFaq = 'https://www.khoury.northeastern.edu/apply/masters-apply/masters-admissions-questions/';
const scsAdmissions = 'https://www.cs.cmu.edu/education/graduate-admissions';
const mlProgram = 'https://ml.cmu.edu/academics/primary-ms-machine-learning-masters';
const reviewed = '2026-12-10';
const required = detail => ({status:'required', detail});
const documents = {
  resume: required('Submit your current résumé.'),
  transcripts: required('Upload your academic transcripts. Consult the admissions checklist for translation and official-copy instructions.'),
  statementOfPurpose: required('Explain your preparation, interests and goals for this degree.'),
  as_of: reviewed,
};
const penn = {
  university:'University of Pennsylvania', kind:'MSE', tuition:8825, tuitionLabel:'Tuition per course unit',
  costDetail:'On-campus rate. General and technology fees are separate. The clinical fee depends on the number of course units taken.',
  deadline:'Regular deadline · 1 Feb 2027, 11:59 p.m. Eastern', deadlineDate:'2027-02-01', availability:'Fall 2027 regular round',
  internship:'Penn has a dedicated career office for engineering master’s students. A program-level internship placement rate has not been verified.',
  funding:'The Penn Engineering Graduate Scholarship considers US citizens and permanent residents automatically. Departmental teaching or lab positions may also be available.',
  scholarships:['SCH-156'],
  applicationRequirements:{...documents, gre:{status:'optional'}, lettersOfRecommendation:{...required('Include a letter from a faculty member familiar with your academic work.'),count:2}, statementOfPurpose:required('The personal statement is limited to two pages.'),applicationFee:{amountUsd:95,detail:'Fee waivers depend on applicant circumstances.'},other:['If English proficiency evidence applies, Penn accepts TOEFL, IELTS or Duolingo. See the admissions page for exemptions.'],sources:[['Graduate admissions',pennAdmissions]]},
  sources:[['Graduate admissions',pennAdmissions],['Tuition schedule',pennFees],['Graduate funding',pennAid],['Career services for master’s students','https://careerservices.upenn.edu/channels/masters/']],
};
const neu = {
  university:'Northeastern University', kind:'MS', tuitionLabel:'Tuition per semester hour',
  costDetail:'The rate depends on the college delivering the course. Budget separately for university fees, insurance and living expenses.',
  deadline:'Published fall schedule · outside-US international applicants June 15, in-country international July 1, domestic August 1. Confirm the intake year before applying.',
  availability:'Boston campus · confirm Fall 2027 deadline by applicant group',
};
const engineering = {
  ...neu, tuition:1977,
  internship:'Eligible engineering students may apply for a graduate co-op. Students compete for positions. A placement rate for this degree has not been verified.',
  funding:'The College of Engineering considers eligible MS applicants for partial-tuition Dean’s Scholarships during admission. Award amounts vary.', scholarships:['SCH-155','SCH-157'],
  applicationRequirements:{...documents,gre:{status:'optional'},lettersOfRecommendation:{...required('Academic or professional references are accepted.'),count:2},applicationFee:{amountUsd:0,detail:'The college waives the fee for new Fall 2027 MS applicants.'},other:['Applicants normally need an engineering degree or a closely related technical qualification. Consult the department about equivalent preparation.','Check the college’s English proficiency and waiver rules.'],sources:[['Graduate admissions',neuAdmissions]]},
  sources:[['Graduate admissions',neuAdmissions],['Tuition schedule',neuFees],['Graduate co-op','https://coe.northeastern.edu/academics-experiential-learning/co-op-experiential-learning/co-op/graduate-co-op/'],['Graduate funding',neuAid]],
};
const computing = {
  ...neu, tuition:1922, tuitionLabel:'Tuition per semester hour · Khoury / Engineering',
  internship:'Eligible Khoury students can pursue an optional co-op. Securing a position requires a successful employer application.',
  funding:'Khoury lists a 25% Double Husky tuition discount for eligible Northeastern alumni, including international alumni.', scholarships:['SCH-157'],
  sources:[['Tuition schedule',neuFees],['Co-op and financial support',khouryFaq]],
};
const khouryRequirements = {
  ...documents, lettersOfRecommendation:required('Consult the concentration checklist for reference requirements.'), other:['Review the foreign credential evaluation rules for your country and the English proficiency requirements for your concentration.'],
};
const ee='Electrical engineering', me='Mechanical engineering', bio='Bioengineering', ds='Data science', ai='AI & machine learning';
const rows = [
  {...penn, id:'penn-ee',short:'Penn · EE',area:ee,degree:'MSE in Electrical Engineering',programUrl:'https://catalog.upenn.edu/graduate/programs/electrical-engineering-mse/',
    orientation:'Circuits, photonics and embedded systems',academic:'Build a plan around circuits, sensors or photonics. An optional thesis counts for two course units.',faculty:'Nader Engheta studies optics, metamaterials and electrodynamics.',facultyUrl:'https://amcs.upenn.edu/faculty/'},
  {...engineering,id:'neu-ee',short:'Northeastern · ECE',area:ee,degree:'MS in Electrical and Computer Engineering',programUrl:'https://ece.northeastern.edu/academics/graduate-studies/ms-elee/',
    orientation:'Hardware, communications and energy',academic:'Choose a concentration when applying. Boston offers the full set, including microsystems, power and signal processing.',faculty:'Matteo Rinaldi studies semiconductor devices and microsystems.',facultyUrl:'https://coe.northeastern.edu/people/rinaldi-matteo/'},
  {...penn,id:'penn-me',short:'Penn · MEAM',area:me,degree:'MSE in Mechanical Engineering and Applied Mechanics',programUrl:'https://catalog.upenn.edu/graduate/programs/mechanical-engineering-applied-mechanics-mse/',
    orientation:'Applied mechanics and design',academic:'Choose among five concentrations spanning manufacturing, thermal and fluid systems, materials mechanics, robotics and microsystems.',faculty:'Mark Yim studies modular robots, locomotion and mechanical design.',facultyUrl:'https://healthtech.upenn.edu/bios/mark-yim'},
  {...engineering,id:'neu-me',short:'Northeastern · ME',area:me,degree:'MS in Mechanical Engineering',programUrl:'https://graduate.northeastern.edu/programs/msme-mechanical-engineering/master-of-science-in-mechanical-engineering/',
    orientation:'Mechanical design and thermofluids',academic:'Follow a general plan or specialize in materials, mechanics and design, mechatronics or thermofluids.',faculty:'Sandra Shefelbine studies how bone structure and loading affect mechanical behavior.',facultyUrl:'https://coe.northeastern.edu/people/shefelbine-sandra/'},
  {...penn,id:'penn-bioe',short:'Penn · BioE',area:bio,degree:'MSE in Bioengineering',programUrl:'https://catalog.upenn.edu/graduate/programs/bioengineering-mse/',
    orientation:'Biomedical imaging and neuroengineering',academic:'Combine engineering mathematics with biomedical science across ten course units. Choose either electives or a supervised two-unit thesis.',faculty:'Brian Litt studies implantable medical devices and algorithms for neurological care.',facultyUrl:'https://healthtech.upenn.edu/bios/brian-litt'},
  {...engineering,id:'neu-bioe',short:'Northeastern · BioE',area:bio,degree:'MS in Bioengineering',programUrl:'https://catalog.northeastern.edu/graduate/engineering/bioengineering/bioengineering-msbioe/',
    orientation:'Biomechanics and medical technology',academic:'The Boston degree requires a concentration. Biomechanics and mechanobiology is one route, with an optional co-op available.',faculty:'Harikrishnan Parameswaran studies airway mechanics and smooth muscle in asthma.',facultyUrl:'https://coe.northeastern.edu/people/parameswaran-hari/'},
  {...penn,id:'penn-ds',short:'Penn · DSAI',area:ds,relatedAreas:[ai],degree:'MSE in Data Science and Artificial Intelligence',programUrl:'https://almanac.upenn.edu/articles/penn-engineering-launches-master-of-science-in-data-science-artificial-intelligence-degree-program',
    orientation:'Data management, machine learning and AI systems',academic:'The first on-campus cohort starts in Fall 2027. Statistics and algorithms underpin electives in databases, language technology and trustworthy AI.',faculty:'Program co-director Susan Davidson studies scientific data management and data provenance.',facultyUrl:'https://db.cis.upenn.edu/'},
  {...computing,id:'neu-ds',short:'Northeastern · DS',area:ds,degree:'MS in Data Science',programUrl:'https://graduate.northeastern.edu/programs/ms-data-science/master-of-science-in-data-science-boston/',
    orientation:'Data systems, modeling and visualization',academic:'The Boston campus offers three concentrations. The computer science route emphasizes databases and distributed infrastructure, while the design route emphasizes visual communication.',faculty:'Michelle Borkin develops visualization methods for exploring scientific data.',facultyUrl:'https://www.khoury.northeastern.edu/people/michelle-borkin/',applicationRequirements:{...khouryRequirements,gre:{status:'optional'}}},
  {...computing,id:'neu-aiml',short:'Northeastern · AI',area:ai,degree:'MS in Artificial Intelligence',programUrl:'https://graduate.northeastern.edu/programs/ms-artificial-intelligence/master-of-science-in-artificial-intelligence/',
    orientation:'Applied AI and machine learning',academic:'The Boston program offers concentrations including machine learning, computer vision and human–AI collaboration. Direct-entry applicants need programming and mathematics preparation.',faculty:'Byron Wallace studies language processing and machine learning for health informatics.',facultyUrl:'https://www.khoury.northeastern.edu/people/byron-wallace/',applicationRequirements:{...khouryRequirements,gre:{status:'unknown',detail:'Policy varies by concentration. The program lists a waiver request for applicants with at least ten years of relevant experience.'},other:[...khouryRequirements.other,'Document high-level programming experience and the required mathematics or statistics preparation.']}},
  {id:'cmu-msml',university:'Carnegie Mellon University',kind:'MS',short:'Carnegie Mellon · ML',area:ai,degree:'MS in Machine Learning',programUrl:mlProgram,
    orientation:'Statistical learning and computational methods',academic:'The standard master’s includes six core courses, three electives and a practicum. A prepared student can finish in three semesters.',faculty:'Aarti Singh researches machine learning for decision-making.',facultyUrl:'https://www.cmu.edu/news/experts/aarti.singh',
    tuition:31100,tuitionLabel:'Tuition per fall or spring semester',costDetail:'A summer spent only on the ML practicum carries no tuition or fees. The annual tuition reference covers two semesters.',deadline:'Final deadline passed · 9 Dec 2026, 3 p.m. Eastern',deadlineDate:'2026-12-09',availability:'Fall 2027 application closed',availabilityType:'closed',
    internship:'The required practicum can be an ML internship or a research project. An employer placement is not required to complete it.',funding:'The ML department provides no financial support for this MS. Its finance page lists external fellowship resources.',
    sources:[['Tuition and funding','https://ml.cmu.edu/academics/ms-finance'],['Graduate admissions',scsAdmissions]],applicationRequirements:{...documents,gre:{status:'optional'},lettersOfRecommendation:{status:'required',count:3},applicationFee:{amountUsd:100,detail:'The early application rate was $80.'},other:['Prepare for programming-intensive coursework, probability, statistics, linear algebra and calculus.'],sources:[['Graduate admissions',scsAdmissions],['ML admissions',mlProgram]]}},
];
export const engineeringPrograms = rows.map(({facultyUrl,...p}) => ({
  rank:null, checked:reviewed, period:'2026–27',costNote:'2026–27 published rate. Fall 2027 pricing is unverified.',
  ...p, curriculum:curricula[p.id], sources:[...p.sources,['Faculty research',facultyUrl]],
  applicationRequirements:{...p.applicationRequirements,sources:p.applicationRequirements.sources ?? [['Program admissions',p.programUrl]]},
}));
