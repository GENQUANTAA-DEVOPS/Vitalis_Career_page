export const DEMO_REGISTRATION_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdWaxJODHX8ryTuZ9pOW93irp3w_xoN3jNmZncTo0rpCv8YdA/viewform';

export const LMS_PORTAL_URL = 'https://academy.genquantaa.com/';
export const INITIAL_REGISTRATION_FEE_INR = 1200;
export const CONTACT_EMAIL = 'careers@vitalisgenquantaa.com';
export const BROCHURE_URL = '/brochure/VITALIS-Course-Brochure-2026-2027.pdf';

export const WHATSAPP_CONFIG = {
  numberRaw: '917036955133',
  numberDisplay: '+91 7036955133',
  chatUrl:
    'https://wa.me/917036955133?text=Hello%20VITALIS%20Career%20Development%2C%20I%20would%20like%20details%20about%20the%20Healthcare%20Technology%20Programmes%20%26%20Demo%20Session.',
};

export const INSTITUTION_INFO = {
  brand: 'VITALIS',
  unit: 'CAREER DEVELOPMENT',
  subtitle: 'DETAILED ACADEMIC CURRICULUM | 2026–2027',
  location: 'Hyderabad',
  deliveryMode: 'Classroom Live Training',
  tagline: '9 Healthcare Technology Programmes • Hyderabad • Classroom Live Training',
  overviewSummary:
    'This document is a proposed institutional curriculum for VITALIS CAREER DEVELOPMENT. It is designed for intensive classroom delivery with instructor-led teaching, practical laboratories, workshops, supervised project work and career preparation.',
  tracksSummary: [
    {
      id: 'advanced',
      label: '3 Advanced Programmes',
      duration: '90 days each',
      hours: '810 scheduled hours',
      detail: 'Comprehensive multidisciplinary, AI/ML, and data science tracks',
    },
    {
      id: 'certification',
      label: '6 Professional Certifications',
      duration: '45 days each',
      hours: '405 scheduled hours',
      detail: 'Focused specialist certifications across software, GenAI, IoT, cloud, HIS, and applied projects',
    },
  ],
};

export const DAILY_TIMETABLE = [
  { session: 1, activity: 'Concepts and theory', duration: '2 hours', hours: 2 },
  { session: 2, activity: 'Instructor-led technical training', duration: '2 hours', hours: 2 },
  { session: 3, activity: 'Practical laboratory', duration: '2 hours', hours: 2 },
  { session: 4, activity: 'Hands-on workshop', duration: '1 hour', hours: 1 },
  { session: 5, activity: 'Live project development', duration: '1 hour', hours: 1 },
  { session: 6, activity: 'Assignment, review and assessment', duration: '1 hour', hours: 1 },
];

export const TIMETABLE_NOTE =
  'Breaks and lunch are additional and are not counted as academic hours. A nine-hour academic day is intensive; institutions should provide appropriate breaks, learner support and periodic workload reviews.';

export const ACADEMIC_POLICIES = [
  {
    id: 'attendance',
    title: 'Attendance Requirement',
    detail: 'Suggested attendance requirement: at least 80%, subject to the final institutional policy.',
  },
  {
    id: 'passing',
    title: 'Academic Pass Standard',
    detail:
      'Suggested academic pass requirement: at least 50% overall, completion of mandatory practical work and successful capstone demonstration where applicable.',
  },
  {
    id: 'data-privacy',
    title: 'Data Governance & Privacy',
    detail:
      'Use synthetic, public or properly authorised datasets. Do not upload identifiable patient information to public AI tools or use real patient records without documented authority and safeguards.',
  },
  {
    id: 'ai-disclaimer',
    title: 'Educational AI Prototype Boundary',
    detail:
      'All AI projects are educational prototypes unless separately validated and authorised. They must not be represented as diagnostic or treatment systems.',
  },
  {
    id: 'iot-disclaimer',
    title: 'Medical IoT Training Boundary',
    detail:
      'Medical IoT training devices are prototypes only and must not be used to make real patient-care decisions.',
  },
  {
    id: 'placement',
    title: 'Placement & Internships Transparency',
    detail:
      'Internships, employer projects and placements depend on written partner arrangements and availability. Placement assistance is not a guarantee of employment.',
  },
  {
    id: 'certification-wording',
    title: 'Credential & Certificate Integrity',
    detail:
      'Certificates should accurately state the issuing institution, course title, duration, assessment status and project completion. Do not imply university or government recognition unless formally authorised.',
  },
];

export const BEGINNER_TRACK_META = {
  badge: 'Ultra Short Term • Batch Starting Sunday',
  brand: 'VITALIS-GENQUANTAA',
  title: 'Ultra Short Term Courses — Beginner Level Healthcare Technology',
  shortLabel: 'Ultra Short Term Courses',
  footnote:
    'All fees are in INR. GST calculated at 18%. Course fees are indicative and proportionately derived from the original course pricing.',
  highlights: [
    'No prior technical knowledge required.',
    'Beginner-friendly curriculum.',
    'Practical demonstrations and foundational concepts.',
    'Suitable for students, freshers and aspiring healthcare technology professionals.',
  ],
};

export const BEGINNER_COURSES = [
  {
    id: 'beg-1',
    sno: 1,
    title: 'Advanced Healthcare AI & Technology',
    durationDays: 5,
    durationLabel: '5 Days',
    hours: 45,
    courseFee: 8000,
    courseFeeFormatted: '₹8,000',
    gstFormatted: '₹1,440',
    totalFee: 9440,
    totalFeeFormatted: '₹9,440',
  },
  {
    id: 'beg-2',
    sno: 2,
    title: 'Healthcare AI & Machine Learning',
    durationDays: 5,
    durationLabel: '5 Days',
    hours: 45,
    courseFee: 6667,
    courseFeeFormatted: '₹6,667',
    gstFormatted: '₹1,200',
    totalFee: 7867,
    totalFeeFormatted: '₹7,867',
  },
  {
    id: 'beg-3',
    sno: 3,
    title: 'Healthcare Data Science & Analytics',
    durationDays: 5,
    durationLabel: '5 Days',
    hours: 45,
    courseFee: 5333,
    courseFeeFormatted: '₹5,333',
    gstFormatted: '₹960',
    totalFee: 6293,
    totalFeeFormatted: '₹6,293',
  },
  {
    id: 'beg-4',
    sno: 4,
    title: 'Healthcare Software & EHR Systems',
    durationDays: 5,
    durationLabel: '5 Days',
    hours: 45,
    courseFee: 8000,
    courseFeeFormatted: '₹8,000',
    gstFormatted: '₹1,440',
    totalFee: 9440,
    totalFeeFormatted: '₹9,440',
  },
  {
    id: 'beg-5',
    sno: 5,
    title: 'Generative AI in Healthcare',
    durationDays: 5,
    durationLabel: '5 Days',
    hours: 45,
    courseFee: 6222,
    courseFeeFormatted: '₹6,222',
    gstFormatted: '₹1,120',
    totalFee: 7342,
    totalFeeFormatted: '₹7,342',
  },
  {
    id: 'beg-6',
    sno: 6,
    title: 'Medical IoT & Smart Healthcare',
    durationDays: 5,
    durationLabel: '5 Days',
    hours: 45,
    courseFee: 7111,
    courseFeeFormatted: '₹7,111',
    gstFormatted: '₹1,280',
    totalFee: 8391,
    totalFeeFormatted: '₹8,391',
  },
  {
    id: 'beg-7',
    sno: 7,
    title: 'Healthcare Cloud & Cybersecurity',
    durationDays: 5,
    durationLabel: '5 Days',
    hours: 45,
    courseFee: 8000,
    courseFeeFormatted: '₹8,000',
    gstFormatted: '₹1,440',
    totalFee: 9440,
    totalFeeFormatted: '₹9,440',
  },
  {
    id: 'beg-8',
    sno: 8,
    title: 'Digital Healthcare & HIS',
    durationDays: 5,
    durationLabel: '5 Days',
    hours: 45,
    courseFee: 5333,
    courseFeeFormatted: '₹5,333',
    gstFormatted: '₹960',
    totalFee: 6293,
    totalFeeFormatted: '₹6,293',
  },
  {
    id: 'beg-9',
    sno: 9,
    title: 'Healthcare AI Project Development',
    durationDays: 5,
    durationLabel: '5 Days',
    hours: 45,
    courseFee: 7111,
    courseFeeFormatted: '₹7,111',
    gstFormatted: '₹1,280',
    totalFee: 8391,
    totalFeeFormatted: '₹8,391',
  },
];

export const REAL_TOOL_LOGOS = [
  { name: 'Python', src: '/images/tools/python.png', category: 'Python & Data' },
  { name: 'Pandas', src: '/images/tools/pandas.png', category: 'Python & Data' },
  { name: 'NumPy', src: '/images/tools/numpy.png', category: 'Python & Data' },
  { name: 'Matplotlib', src: '/images/tools/matplotlib.png', category: 'Python & Data' },
  { name: 'Seaborn', src: '/images/tools/seaborn.png', category: 'Python & Data' },
  { name: 'Scikit-learn', src: '/images/tools/scikit-learn.png', category: 'AI, ML & NLP' },
  { name: 'TensorFlow', src: '/images/tools/tensorflow.png', category: 'AI, ML & NLP' },
  { name: 'Keras', src: '/images/tools/keras.png', category: 'AI, ML & NLP' },
  { name: 'Hugging Face', src: '/images/tools/hugging-face.png', category: 'AI, ML & NLP' },
  { name: 'SpaCy', src: '/images/tools/spacy.png', category: 'AI, ML & NLP' },
  { name: 'NLTK', src: '/images/tools/nltk.png', category: 'AI, ML & NLP' },
  { name: '3D Slicer', src: '/images/tools/3d-slicer.png', category: 'Imaging & Big Data' },
  { name: 'FIJI', src: '/images/tools/fiji.png', category: 'Imaging & Big Data' },
  { name: 'MATLAB', src: '/images/tools/matlab.png', category: 'Imaging & Big Data' },
  { name: 'Apache Spark', src: '/images/tools/apache-spark.png', category: 'Imaging & Big Data' },
  { name: 'AWS', src: '/images/tools/aws.png', category: 'Cloud & Deployment' },
  { name: 'Google Cloud Platform', src: '/images/tools/google-cloud.png', category: 'Cloud & Deployment' },
  { name: 'Streamlit', src: '/images/tools/streamlit.png', category: 'Cloud & Deployment' },
];

export const QUALITY_ASSURANCE = {
  facultyModel: [
    {
      role: 'Academic Director / Programme Head',
      responsibility: 'Academic governance, curriculum review and quality assurance.',
    },
    {
      role: 'Technical Faculty',
      responsibility:
        'AI/ML, data science, software development, cloud, cybersecurity, IoT and generative AI, as relevant to each cohort.',
    },
    {
      role: 'Healthcare Domain Advisor',
      responsibility: 'Clinical workflows, hospital operations, patient safety and healthcare terminology.',
    },
    {
      role: 'Project Mentors',
      responsibility: 'Practical reviews, code reviews, architecture feedback and capstone evaluation.',
    },
    {
      role: 'Career Development Manager',
      responsibility: 'Portfolio, CV, interview preparation, employer engagement and graduate tracking.',
    },
  ],
  ratios: [
    { activity: 'Theory sessions', ratio: '1:25' },
    { activity: 'Technical practical labs', ratio: '1:15' },
    { activity: 'Advanced AI/ML project mentoring', ratio: '1:10' },
    { activity: 'Small-group project supervision', ratio: '1:5–10' },
  ],
  deliverables: [
    'Module notes and completed assignments',
    'Practical lab record or portfolio',
    'At least one substantial programme project',
    'Source code or project artefacts where applicable',
    'Technical documentation and test/evaluation report',
    'Final presentation and viva',
    'Updated technical CV and professional profile',
  ],
  kpis: [
    'Attendance and course completion rates',
    'Mandatory lab and project completion rates',
    'Assessment performance and learner progression',
    'Student feedback and faculty review',
    'Portfolio-ready project rate',
    'Industry interaction and mentor-review participation',
    'Graduate career tracking at 3, 6 and 12 months',
  ],
  implementationNote:
    'Before admissions, VITALIS should validate the curriculum against faculty availability, laboratory capacity, software licensing, cloud costs, batch size, local employer feedback and the actual nine-hour daily timetable. The fees shown are indicative flyer prices supplied for planning and should be confirmed in the approved fee policy. Applicable taxes, external examination charges and optional certification costs should be disclosed separately.',
  certificateWording:
    '“Certificate of Completion in [Programme Title]” issued by VITALIS CAREER DEVELOPMENT, specifying the approved duration, scheduled academic hours, assessment result and capstone status. Use “professional certificate” only as an accurate description of the institution’s own training credential unless a formal external awarding arrangement exists.',
};

export const PROGRAMMES = [
  {
    id: 1,
    slug: 'advanced-healthcare-ai-technology',
    title: 'Advanced Healthcare AI & Technology Professional Programme',
    shortTitle: 'Advanced Healthcare AI & Technology',
    category: 'Specialised Programme',
    tierBadge: 'Advanced flagship programme',
    durationDays: 90,
    scheduledHours: 810,
    fee: 143998,
    feeFormatted: '₹1,43,998',
    feeWithGst: '₹1,43,998 + 18% GST',
    feeNote: 'Programme fee: ₹1,43,998 + 18% GST per learner',
    domainTags: ['AI & ML', 'Data Science', 'Software & FHIR', 'Cloud & IoT'],
    objective:
      'Develop multidisciplinary entry-level professionals who can understand healthcare workflows and build, analyse, integrate and demonstrate responsible digital-health solutions using data science, AI, software, cloud and interoperability technologies.',
    entryRequirements:
      'Any recognised bachelor’s degree. Computer Science, IT, Engineering, Mathematics, Statistics, Life Sciences, Pharmacy, Nursing, Allied Health and Hospital Administration are relevant. Non-technical entrants should complete a programming and quantitative-reasoning foundation.',
    modules: [
      {
        title: 'Healthcare foundations & clinical workflows',
        days: 8,
        topics:
          'Healthcare ecosystem in India; hospital departments; patient journey; OPD/IPD/emergency workflows; medical terminology; clinical documentation; patient safety; roles of clinicians and administrators; healthcare data lifecycle.',
        evidence: 'Hospital workflow map, medical terminology glossary and synthetic patient journey.',
      },
      {
        title: 'Programming, databases & developer tools',
        days: 12,
        topics:
          'Computational thinking; Python syntax; variables, control flow, functions, modules and exceptions; data structures; file handling; notebooks; Git/GitHub; SQL; relational modelling; joins, aggregation and data quality.',
        evidence: 'Python exercises, SQL query pack and version-controlled mini application.',
      },
      {
        title: 'Healthcare data science & analytics',
        days: 12,
        topics:
          'Data types; descriptive statistics; probability; sampling; missing values; outliers; data cleaning; exploratory analysis; Pandas and NumPy; visualisation; KPI design; Power BI/Tableau concepts; hospital operations analytics.',
        evidence: 'Cleaned synthetic dataset, analytical notebook and hospital KPI dashboard.',
      },
      {
        title: 'Machine learning & model evaluation',
        days: 14,
        topics:
          'Supervised and unsupervised learning; regression; classification; clustering; feature engineering; train/validation/test splits; cross-validation; class imbalance; metrics; overfitting; explainability; bias and limitations.',
        evidence: 'Reproducible model notebook with model card, metrics and limitations.',
      },
      {
        title: 'Deep learning & generative AI',
        days: 12,
        topics:
          'Neural-network concepts; computer-vision overview; image classification using approved public datasets; LLM fundamentals; prompt design; structured outputs; embeddings; vector search; retrieval-augmented generation; evaluation and hallucination controls.',
        evidence:
          'Medical-image learning prototype and grounded knowledge-assistant demo using non-identifiable material.',
      },
      {
        title: 'Healthcare software & interoperability',
        days: 12,
        topics:
          'Web application architecture; frontend/backend concepts; REST APIs; authentication; database-backed applications; EHR/EMR concepts; HL7 and FHIR introduction; resource mapping; API testing; audit trails; DICOM awareness.',
        evidence: 'Prototype patient administration/EHR workflow and FHIR sandbox integration exercise.',
      },
      {
        title: 'Cloud, cybersecurity, IoT & governance',
        days: 10,
        topics:
          'Cloud concepts; deployment patterns; identity and access management; encryption; backups; logging; secure development; threat awareness; connected-device architecture; sensor data simulation; privacy principles; DPDP Act awareness; ABDM concepts; responsible AI.',
        evidence: 'Secure deployment diagram, access-control lab and simulated IoT-to-dashboard flow.',
      },
      {
        title: 'Integrated capstone, portfolio & career readiness',
        days: 10,
        topics:
          'Problem discovery; requirements; architecture; sprint planning; implementation; testing; documentation; presentation; Git portfolio; technical CV; interview practice; viva and project demonstration.',
        evidence: 'Working capstone, source code, architecture, test report, user guide and presentation.',
      },
    ],
    capstone:
      'Integrated healthcare technology solution: choose one—hospital operations analytics, synthetic-data patient risk demonstration, non-diagnostic healthcare information assistant, appointment/follow-up platform, prototype EHR workflow or simulated remote-monitoring dashboard. Deliver requirements, architecture, source code, testing, privacy review, limitations and live demonstration.',
    tools: [
      'Python',
      'Jupyter',
      'Git/GitHub',
      'SQL/PostgreSQL',
      'Pandas',
      'Scikit-learn',
      'Power BI or Tableau',
      'Selected deep-learning framework',
      'API testing tools',
      'FHIR sandbox',
      'Cloud training account',
      'Synthetic/public datasets',
    ],
    careers: [
      'Healthcare Technology Analyst',
      'Junior Healthcare Data Analyst',
      'AI Implementation Associate',
      'Digital Health Solutions Associate',
      'Healthcare Software Associate',
      'Clinical Informatics Support Associate',
    ],
    assessmentBreakdown: [
      { label: 'Module quizzes and assignments', weight: 15 },
      { label: 'Practical labs', weight: 25 },
      { label: 'Mid-programme assessment', weight: 15 },
      { label: 'Capstone', weight: 30 },
      { label: 'Viva / presentation', weight: 10 },
      { label: 'Professional participation', weight: 5 },
    ],
    passRule: 'Suggested pass: 50% overall, 80% attendance and successful mandatory project demonstration.',
  },
  {
    id: 2,
    slug: 'healthcare-ai-ml',
    title: 'Healthcare Artificial Intelligence & Machine Learning',
    shortTitle: 'Healthcare AI & Machine Learning',
    category: 'Specialised Programme',
    tierBadge: 'Advanced specialist programme',
    durationDays: 90,
    scheduledHours: 810,
    fee: 119998,
    feeFormatted: '₹1,19,998',
    feeWithGst: '₹1,19,998 + 18% GST',
    feeNote: 'Programme fee: ₹1,19,998 + 18% GST per learner',
    domainTags: ['AI & ML', 'Deep Learning', 'NLP & LLMs'],
    objective:
      'Build practical competence in preparing healthcare-related datasets, training and evaluating machine-learning models, understanding deep learning and developing carefully bounded AI demonstrations for healthcare contexts.',
    entryRequirements:
      'Bachelor’s degree in a technical, scientific or healthcare discipline. Basic mathematics and programming are recommended. Provide a Python and statistics bridge for learners who need it.',
    modules: [
      {
        title: 'Healthcare AI foundations & use-case framing',
        days: 8,
        topics:
          'AI/ML terminology; healthcare AI landscape; clinical, operational and administrative use cases; workflow mapping; intended use; human oversight; evidence quality; limitations; safety and bias.',
        evidence: 'Use-case canvas and risk/benefit assessment.',
      },
      {
        title: 'Python and data engineering foundations',
        days: 12,
        topics:
          'Python, notebooks, functions, data structures, NumPy, Pandas, file formats, data validation, cleaning, reproducibility, Git and SQL fundamentals.',
        evidence: 'Data preparation pipeline and reproducible notebook.',
      },
      {
        title: 'Statistics, biostatistics & study design',
        days: 12,
        topics:
          'Descriptive and inferential statistics; distributions; confidence intervals; hypothesis testing; correlation; sampling; prevalence/incidence concepts; leakage; cohort definition; observational-data caveats.',
        evidence: 'Statistical analysis report using a public or synthetic dataset.',
      },
      {
        title: 'Classical machine learning',
        days: 16,
        topics:
          'Regression, logistic regression, decision trees, random forests, gradient boosting, SVM, k-nearest neighbours, clustering, feature selection, preprocessing pipelines and hyperparameter tuning.',
        evidence: 'Compare at least three algorithms on a suitable dataset.',
      },
      {
        title: 'Model evaluation, explainability & fairness',
        days: 12,
        topics:
          'Train/test strategy; cross-validation; sensitivity, specificity, precision, recall, F1, ROC-AUC and calibration; class imbalance; threshold selection; subgroup analysis; explainability; model cards; drift concepts.',
        evidence: 'Evaluation dossier including error analysis, fairness checks and limitations.',
      },
      {
        title: 'Deep learning & medical imaging overview',
        days: 12,
        topics:
          'Neural-network fundamentals; CNN concepts; transfer learning; image preprocessing; segmentation/classification concepts; data augmentation; validation; public medical-image dataset handling; no clinical deployment claims.',
        evidence: 'Educational image-analysis prototype with clear non-clinical disclaimer.',
      },
      {
        title: 'Healthcare NLP, LLMs & deployment',
        days: 10,
        topics:
          'Text preprocessing; clinical text challenges; embeddings; LLM basics; prompt evaluation; RAG concepts; API serving; model packaging; monitoring; privacy and secure handling.',
        evidence: 'Text classification or grounded knowledge assistant prototype.',
      },
      {
        title: 'Capstone, responsible AI & career readiness',
        days: 8,
        topics:
          'Project scoping; experiment tracking; reproducibility; documentation; responsible AI review; presentation; portfolio; technical interview; viva.',
        evidence: 'End-to-end AI project with code, dataset card, model card, evaluation and demo.',
      },
    ],
    capstone:
      'Develop a non-diagnostic healthcare AI prototype using a public or synthetic dataset. Options include appointment no-show analysis, hospital resource forecasting, structured-text categorisation or an educational medical-image classification exercise. Include data provenance, train/test methodology, metrics, bias/limitations and human oversight.',
    tools: [
      'Python',
      'Jupyter',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'TensorFlow or PyTorch',
      'Matplotlib',
      'Git',
      'MLflow introduction',
      'API framework',
      'Public/synthetic datasets',
    ],
    careers: [
      'Junior Machine Learning Engineer',
      'Healthcare AI Analyst',
      'AI Research Assistant',
      'Healthcare Data Analyst',
      'AI Application Associate',
    ],
    assessmentBreakdown: [
      { label: 'Module quizzes and assignments', weight: 15 },
      { label: 'Practical labs', weight: 25 },
      { label: 'Mid-programme assessment', weight: 15 },
      { label: 'Capstone', weight: 30 },
      { label: 'Viva / presentation', weight: 10 },
      { label: 'Professional participation', weight: 5 },
    ],
    passRule: 'Suggested pass: 50% overall, 80% attendance and successful mandatory project demonstration.',
  },
  {
    id: 3,
    slug: 'healthcare-data-science-analytics',
    title: 'Healthcare Data Science & Analytics',
    shortTitle: 'Healthcare Data Science & Analytics',
    category: 'Specialised Programme',
    tierBadge: 'Advanced analytics programme',
    durationDays: 90,
    scheduledHours: 810,
    fee: 95998,
    feeFormatted: '₹95,998',
    feeWithGst: '₹95,998 + 18% GST',
    feeNote: 'Programme fee: ₹95,998 + 18% GST per learner',
    domainTags: ['Data Science', 'BI & Dashboards', 'SQL & Python'],
    objective:
      'Prepare learners to work with structured healthcare and hospital operations data, create reliable analytics, build dashboards and communicate evidence-based insights to healthcare stakeholders.',
    entryRequirements:
      'Any bachelor’s degree. Statistics, mathematics, computer science, commerce, life sciences, pharmacy, nursing, allied health and hospital administration backgrounds are suitable. A quantitative foundation is recommended.',
    modules: [
      {
        title: 'Healthcare information ecosystem',
        days: 8,
        topics:
          'Hospital departments; OPD/IPD; admissions and discharge; laboratory, radiology and pharmacy workflows; patient flow; data sources; clinical versus administrative data; data dictionaries; synthetic data.',
        evidence: 'Hospital data map and KPI glossary.',
      },
      {
        title: 'Statistics & healthcare measurement',
        days: 12,
        topics:
          'Descriptive statistics; probability; distributions; sampling; confidence intervals; hypothesis testing; correlation; trend analysis; rate/ratio concepts; denominator selection; interpretation pitfalls.',
        evidence: 'Statistical workbook and short insight memo.',
      },
      {
        title: 'Excel and analytical foundations',
        days: 10,
        topics:
          'Spreadsheet structure; formulas; lookups; pivot tables; data validation; charts; cleaning; reproducible reporting; responsible spreadsheet practices.',
        evidence: 'Cleaned workbook and monthly MIS report.',
      },
      {
        title: 'SQL & database management',
        days: 14,
        topics:
          'Relational database concepts; tables and keys; SELECT; filtering; joins; grouping; subqueries; CTEs; window functions; views; data quality checks; query optimisation basics.',
        evidence: 'SQL portfolio with hospital-style reporting queries.',
      },
      {
        title: 'Python for data analysis',
        days: 14,
        topics:
          'Python basics; Jupyter; Pandas; NumPy; importing data; cleaning; missing values; duplicates; transformations; exploratory analysis; charts; reusable scripts.',
        evidence: 'End-to-end reproducible analysis notebook.',
      },
      {
        title: 'BI dashboards & visual storytelling',
        days: 12,
        topics:
          'Power BI or Tableau; data modelling; relationships; measures; calculated fields; dashboard layout; filters; drill-through; accessibility; chart selection; narrative and stakeholder reporting.',
        evidence: 'Interactive hospital operations dashboard.',
      },
      {
        title: 'Healthcare analytics applications',
        days: 12,
        topics:
          'OPD/IPD trends; bed occupancy; length of stay; turnaround time; appointment patterns; readmission concepts; revenue-cycle indicators; cohort analysis; forecasting introduction; operational interpretation.',
        evidence: 'Analytical case study and management presentation.',
      },
      {
        title: 'Governance, capstone & career preparation',
        days: 8,
        topics:
          'Data minimisation; privacy; access control; documentation; data lineage; quality assurance; dashboard testing; stakeholder communication; CV; interview and capstone viva.',
        evidence: 'Portfolio-ready dashboard, report, SQL scripts and final presentation.',
      },
    ],
    capstone:
      'Build a hospital management analytics pack using synthetic or appropriately licensed public data. Include data dictionary, cleaned dataset, SQL queries, interactive dashboard, five evidence-based findings, caveats and recommendations for operational review.',
    tools: ['Excel', 'SQL', 'PostgreSQL or equivalent', 'Python', 'Pandas', 'Jupyter', 'Power BI or Tableau', 'Git', 'Synthetic datasets'],
    careers: [
      'Healthcare Data Analyst',
      'Hospital MIS Analyst',
      'Healthcare BI Analyst',
      'Clinical Data Analyst',
      'Healthcare Reporting Specialist',
      'Junior Data Scientist',
    ],
    assessmentBreakdown: [
      { label: 'Module quizzes and assignments', weight: 15 },
      { label: 'Practical labs', weight: 25 },
      { label: 'Mid-programme assessment', weight: 15 },
      { label: 'Capstone', weight: 30 },
      { label: 'Viva / presentation', weight: 10 },
      { label: 'Professional participation', weight: 5 },
    ],
    passRule: 'Suggested pass: 50% overall, 80% attendance and successful mandatory project demonstration.',
  },
  {
    id: 4,
    slug: 'healthcare-software-ehr-systems',
    title: 'Healthcare Software Development & EHR Systems',
    shortTitle: 'Healthcare Software & EHR Systems',
    category: 'Professional Certification',
    tierBadge: 'Professional certification',
    durationDays: 45,
    scheduledHours: 405,
    fee: 71998,
    feeFormatted: '₹71,998',
    feeWithGst: '₹71,998 + 18% GST',
    feeNote: 'Programme fee: ₹71,998 + 18% GST per learner',
    domainTags: ['Software & FHIR', 'EHR / EMR', 'APIs & Databases'],
    objective:
      'Teach learners to design and build a secure educational prototype of a healthcare application and understand EHR workflows, APIs and interoperability concepts.',
    entryRequirements:
      'Preferably a diploma or bachelor’s degree in Computer Science, IT, Engineering or related areas. Healthcare graduates with programming experience may apply. Provide a coding foundation where needed.',
    modules: [
      {
        title: 'Healthcare workflows & software requirements',
        days: 6,
        topics:
          'Patient journey; registration; appointments; OPD/IPD; encounters; clinical documentation; user roles; functional/non-functional requirements; user stories; privacy by design.',
        evidence: 'Requirements document and workflow diagrams.',
      },
      {
        title: 'Frontend development',
        days: 8,
        topics:
          'HTML, CSS, responsive design, JavaScript fundamentals, forms, validation, accessibility, component concepts and UI prototyping.',
        evidence: 'Responsive patient registration and appointment screens.',
      },
      {
        title: 'Backend, APIs & databases',
        days: 9,
        topics:
          'Backend concepts; Python/JavaScript framework introduction; REST APIs; JSON; CRUD; SQL; schema design; authentication; validation; error handling; API testing.',
        evidence: 'Working backend endpoints and relational schema.',
      },
      {
        title: 'EHR/EMR architecture & interoperability',
        days: 8,
        topics:
          'EHR/EMR concepts; patient, practitioner, encounter and observation concepts; HL7 overview; FHIR resources and REST patterns; DICOM awareness; mapping and terminology basics.',
        evidence: 'FHIR sandbox exercise and interoperability mapping.',
      },
      {
        title: 'Security, testing & deployment',
        days: 6,
        topics:
          'Role-based access; password security; audit logs; encryption concepts; input validation; secure coding; unit/API testing; backups; deployment overview.',
        evidence: 'Test suite, access matrix and secure deployment checklist.',
      },
      {
        title: 'Capstone & professional readiness',
        days: 8,
        topics:
          'Build and refine a prototype; user acceptance testing; documentation; Git workflow; demo; technical CV; interview practice and viva.',
        evidence: 'Prototype EHR with registration, appointments, encounter notes and role-based access.',
      },
    ],
    capstone:
      'Build an educational EHR prototype with patient registration, appointment scheduling, encounter documentation, role-based access, audit logging and a FHIR demonstration. Use synthetic data only; it is not a production clinical system.',
    tools: [
      'HTML / CSS / JavaScript',
      'React (optional)',
      'Python / FastAPI or Django',
      'SQL / PostgreSQL',
      'Git',
      'Postman or API client',
      'FHIR sandbox',
      'Secure test environment',
    ],
    careers: [
      'Healthcare Software Developer',
      'EHR Implementation Associate',
      'Healthcare Application Developer',
      'FHIR Integration Trainee',
      'Healthcare Systems Analyst',
      'Clinical Software Support Associate',
    ],
    assessmentBreakdown: [
      { label: 'Practical assignments', weight: 30 },
      { label: 'Module assessments', weight: 15 },
      { label: 'Mid-course build review', weight: 15 },
      { label: 'Capstone', weight: 30 },
      { label: 'Viva / demo', weight: 10 },
    ],
    passRule: 'Suggested pass: 50%, 80% attendance and functional prototype.',
  },
  {
    id: 5,
    slug: 'generative-ai-applications-healthcare',
    title: 'Generative AI Applications in Healthcare',
    shortTitle: 'Generative AI in Healthcare',
    category: 'Professional Certification',
    tierBadge: 'Professional certification',
    durationDays: 45,
    scheduledHours: 405,
    fee: 55998,
    feeFormatted: '₹55,998',
    feeWithGst: '₹55,998 + 18% GST',
    feeNote: 'Programme fee: ₹55,998 + 18% GST per learner',
    domainTags: ['Generative AI', 'RAG & Agents', 'AI Safety'],
    objective:
      'Enable learners to design and prototype responsible generative-AI applications for healthcare information, administration and knowledge workflows, with human review and strong privacy safeguards.',
    entryRequirements:
      'Any graduate with digital literacy. Basic Python is useful; a short programming bridge should be provided for beginners.',
    modules: [
      {
        title: 'Generative AI & LLM foundations',
        days: 6,
        topics:
          'AI versus generative AI; tokens; context windows; model capabilities; limitations; inference; hosted/open models; healthcare use-case selection; risk classification.',
        evidence: 'Use-case and risk assessment.',
      },
      {
        title: 'Prompt engineering & structured outputs',
        days: 7,
        topics:
          'Prompt patterns; role/task/context; few-shot examples; structured JSON; extraction; summarisation; prompt testing; guardrails; failure analysis.',
        evidence: 'Prompt library and evaluation set.',
      },
      {
        title: 'Python and application development',
        days: 8,
        topics:
          'Python foundations; API calls; environment variables; secrets management; simple web interfaces; backend endpoints; error handling; logging.',
        evidence: 'Small LLM-enabled application.',
      },
      {
        title: 'RAG, embeddings & knowledge retrieval',
        days: 9,
        topics:
          'Document ingestion; chunking; embeddings; vector databases; retrieval; ranking; grounding; citations; source traceability; retrieval evaluation.',
        evidence: 'Grounded assistant over approved, non-identifiable policy documents.',
      },
      {
        title: 'AI agents & workflow automation',
        days: 6,
        topics:
          'Tool calling; workflow design; deterministic versus agentic steps; approval gates; auditability; safe automation; escalation to human staff.',
        evidence: 'Controlled administrative workflow demonstration.',
      },
      {
        title: 'Healthcare safety, evaluation & capstone',
        days: 9,
        topics:
          'Hallucination testing; factuality; bias; privacy; consent; human-in-the-loop design; prompt injection awareness; monitoring; documentation; project presentation.',
        evidence: 'Demonstration assistant with safety tests, evaluation report and human escalation.',
      },
    ],
    capstone:
      'Create a hospital information or administrative assistant that answers only from an approved document set, cites source passages, refuses unsupported clinical advice and routes sensitive questions to a human professional. Use synthetic or public non-identifiable content.',
    tools: [
      'Python',
      'LLM API or open model',
      'LangChain (optional)',
      'Vector database',
      'FastAPI / Streamlit',
      'Git',
      'Test documents',
    ],
    careers: [
      'Generative AI Application Associate',
      'AI Workflow Developer',
      'Prompt / Application Specialist',
      'Healthcare AI Solutions Associate',
      'Junior Automation Developer',
    ],
    assessmentBreakdown: [
      { label: 'Prompt and lab portfolio', weight: 30 },
      { label: 'Module assessments', weight: 15 },
      { label: 'Mid-course prototype', weight: 15 },
      { label: 'Capstone', weight: 30 },
      { label: 'Viva / demo', weight: 10 },
    ],
    passRule: 'Suggested pass: 50%, 80% attendance and safety checklist completion.',
  },
  {
    id: 6,
    slug: 'medical-iot-smart-healthcare',
    title: 'Medical IoT & Smart Healthcare Technology',
    shortTitle: 'Medical IoT & Smart Healthcare',
    category: 'Professional Certification',
    tierBadge: 'Professional certification',
    durationDays: 45,
    scheduledHours: 405,
    fee: 63998,
    feeFormatted: '₹63,998',
    feeWithGst: '₹63,998 + 18% GST',
    feeNote: 'Programme fee: ₹63,998 + 18% GST per learner',
    domainTags: ['Medical IoT', 'Embedded Systems', 'Cloud Dashboards'],
    objective:
      'Develop practical understanding of connected-device architecture, embedded programming, sensor data acquisition, cloud dashboards and safe educational prototypes for smart healthcare.',
    entryRequirements:
      'Diploma or bachelor’s degree in Electronics, Electrical, Biomedical, Computer Science, IT or related engineering is preferred. Other learners may complete an electronics/programming foundation.',
    modules: [
      {
        title: 'Medical IoT ecosystem & device concepts',
        days: 6,
        topics:
          'IoT architecture; connected healthcare use cases; device lifecycle; sensors and actuators; edge/cloud concepts; reliability; safety and intended-use boundaries.',
        evidence: 'System block diagram and use-case specification.',
      },
      {
        title: 'Electronics, sensors & microcontrollers',
        days: 8,
        topics:
          'Voltage/current basics; breadboards; GPIO; analog/digital signals; sensor calibration concepts; Arduino/ESP32; serial debugging; safe lab practice.',
        evidence: 'Microcontroller exercises and sensor reading log.',
      },
      {
        title: 'Embedded programming & connectivity',
        days: 8,
        topics:
          'C/C++ or MicroPython introduction; loops/functions; sensor polling; Wi-Fi; Bluetooth overview; MQTT; HTTP; device identity; network troubleshooting.',
        evidence: 'Connected microcontroller sending simulated readings.',
      },
      {
        title: 'Cloud integration & dashboards',
        days: 8,
        topics:
          'IoT ingestion; message broker concepts; API integration; cloud storage; time-series data; dashboards; alerts; data validation; connectivity failures.',
        evidence: 'Live training dashboard using simulated or non-clinical sensor data.',
      },
      {
        title: 'Security, testing & responsible design',
        days: 6,
        topics:
          'Device authentication; secure configuration; encryption concepts; firmware updates; threat modelling; testing; reliability; privacy; medical-device regulatory awareness.',
        evidence: 'Threat model, test plan and risk register.',
      },
      {
        title: 'Capstone & career readiness',
        days: 9,
        topics:
          'Build, integrate and test prototype; documentation; architecture; demo; project review; portfolio; interview preparation.',
        evidence: 'Smart monitoring prototype with sensor/simulator, cloud dashboard and technical report.',
      },
    ],
    capstone:
      'Build a non-clinical training prototype using a microcontroller and approved non-invasive training sensors or simulated readings. Show data transmission, dashboard display, basic device authentication and test documentation. Do not use it for diagnosis or patient-care decisions.',
    tools: [
      'ESP32 or Arduino',
      'Approved training sensors',
      'Breadboard & safe power supplies',
      'Arduino IDE or PlatformIO',
      'MQTT broker',
      'Cloud IoT sandbox',
      'Python & dashboard tools',
    ],
    careers: [
      'IoT Developer Trainee',
      'Embedded Systems Associate',
      'Biomedical Technology Associate',
      'Smart Healthcare Support Engineer',
      'IoT Integration Associate',
    ],
    assessmentBreakdown: [
      { label: 'Practical labs', weight: 30 },
      { label: 'Module assessments', weight: 15 },
      { label: 'Design and test review', weight: 15 },
      { label: 'Capstone', weight: 30 },
      { label: 'Viva / demo', weight: 10 },
    ],
    passRule: 'Suggested pass: 50%, 80% attendance and safe prototype demonstration.',
  },
  {
    id: 7,
    slug: 'healthcare-cloud-cybersecurity',
    title: 'Healthcare Cloud Computing & Cybersecurity',
    shortTitle: 'Healthcare Cloud & Cybersecurity',
    category: 'Professional Certification',
    tierBadge: 'Professional certification',
    durationDays: 45,
    scheduledHours: 405,
    fee: 71998,
    feeFormatted: '₹71,998',
    feeWithGst: '₹71,998 + 18% GST',
    feeNote: 'Programme fee: ₹71,998 + 18% GST per learner',
    domainTags: ['Cloud Computing', 'Cybersecurity', 'DevOps & IAM'],
    objective:
      'Prepare learners to understand cloud infrastructure, deploy a demonstration healthcare application and apply foundational security, identity, monitoring, backup and incident-response practices.',
    entryRequirements:
      'Bachelor’s degree or diploma in IT, Computer Science, Engineering or equivalent preferred. Networking, Linux and operating-system fundamentals are recommended.',
    modules: [
      {
        title: 'Healthcare IT, networking & Linux',
        days: 6,
        topics:
          'Healthcare IT architecture; networks; IP, DNS, HTTP/HTTPS; Linux commands; users and permissions; logs; virtualisation; common infrastructure components.',
        evidence: 'Network diagram and Linux lab record.',
      },
      {
        title: 'Cloud fundamentals & architecture',
        days: 8,
        topics:
          'IaaS/PaaS/SaaS; regions/zones; compute; storage; networking; databases; shared responsibility; cost awareness; AWS/Azure/GCP concepts.',
        evidence: 'Cloud architecture diagram and deployed starter workload.',
      },
      {
        title: 'Cloud deployment & DevOps basics',
        days: 8,
        topics:
          'Virtual machines/containers; object storage; managed database concepts; environment configuration; CI/CD overview; infrastructure-as-code concepts; monitoring.',
        evidence: 'Deploy a demonstration application to a training cloud environment.',
      },
      {
        title: 'Cybersecurity foundations & identity',
        days: 8,
        topics:
          'Threats; vulnerabilities; least privilege; IAM; MFA; role-based access; encryption at rest/in transit; secrets; secure configuration; vulnerability scanning in a lab.',
        evidence: 'IAM policy exercise and controlled security assessment.',
      },
      {
        title: 'Healthcare security, resilience & response',
        days: 7,
        topics:
          'Healthcare data sensitivity; privacy principles; audit logging; backup; disaster recovery; incident response; security monitoring; ransomware awareness; CERT-In awareness; risk register.',
        evidence: 'Incident response tabletop and backup/recovery test.',
      },
      {
        title: 'Capstone, compliance awareness & careers',
        days: 8,
        topics:
          'Secure architecture review; hardening; evidence collection; documentation; cloud cost review; presentation; certification pathway awareness; CV and interviews.',
        evidence: 'Secure cloud-hosted demo architecture, security checklist and final presentation.',
      },
    ],
    capstone:
      'Deploy a sample healthcare application using synthetic data in a controlled cloud account. Configure least-privilege access, secure storage, logs, backup and a documented incident-response workflow. Conduct only authorised lab security testing.',
    tools: [
      'AWS / Azure / GCP training environment',
      'Linux',
      'Networking tools',
      'Docker introduction',
      'IAM & monitoring/logging',
      'Git',
      'Authorised vulnerability scanning tools',
    ],
    careers: [
      'Cloud Support Associate',
      'Healthcare IT Infrastructure Associate',
      'Junior Security Analyst',
      'DevOps Trainee',
      'Cloud Operations Associate',
    ],
    assessmentBreakdown: [
      { label: 'Practical labs', weight: 30 },
      { label: 'Module assessments', weight: 15 },
      { label: 'Mid-course architecture review', weight: 15 },
      { label: 'Capstone', weight: 30 },
      { label: 'Viva / demo', weight: 10 },
    ],
    passRule: 'Suggested pass: 50%, 80% attendance and security checklist completion.',
  },
  {
    id: 8,
    slug: 'digital-healthcare-his',
    title: 'Digital Healthcare Systems & Hospital Information Systems',
    shortTitle: 'Digital Healthcare & HIS',
    category: 'Professional Certification',
    tierBadge: 'Professional certification',
    durationDays: 45,
    scheduledHours: 405,
    fee: 47998,
    feeFormatted: '₹47,998',
    feeWithGst: '₹47,998 + 18% GST',
    feeNote: 'Programme fee: ₹47,998 + 18% GST per learner',
    domainTags: ['Hospital Systems', 'ABDM & FHIR', 'Revenue Cycle'],
    objective:
      'Prepare learners to understand hospital operations and support the selection, implementation, configuration and day-to-day use of digital hospital information systems.',
    entryRequirements:
      'Any graduate. Hospital Administration, Nursing, Allied Health, Pharmacy, Life Sciences, IT and Computer Science are especially relevant. No advanced coding prerequisite.',
    modules: [
      {
        title: 'Healthcare industry & hospital operations',
        days: 7,
        topics:
          'Healthcare delivery structure; hospital departments; patient journey; OPD/IPD/emergency; admission/discharge; clinical and administrative roles; terminology; patient safety.',
        evidence: 'Hospital department map and patient journey chart.',
      },
      {
        title: 'HIS architecture & core workflows',
        days: 8,
        topics:
          'HIS modules; registration; appointments; queue management; OPD/IPD; bed management; discharge; master data; role-based workflows; user requirements.',
        evidence: 'HIS workflow diagrams and functional requirement document.',
      },
      {
        title: 'Clinical, diagnostic & pharmacy systems',
        days: 8,
        topics:
          'EHR/EMR; clinical documentation; laboratory information systems; radiology information systems; DICOM awareness; pharmacy; inventory; order workflows; results management.',
        evidence: 'Integrated departmental workflow simulation.',
      },
      {
        title: 'Billing, insurance & revenue cycle',
        days: 6,
        topics:
          'Charge capture; billing concepts; payer/TPA workflows; claims; pre-authorisation; coding awareness; reconciliation; financial controls; reporting.',
        evidence: 'Simulated billing and claims workflow.',
      },
      {
        title: 'Interoperability, digital health & privacy',
        days: 7,
        topics:
          'HL7/FHIR concepts; ABDM and ABHA awareness; health information exchange; consent concepts; access control; DPDP Act awareness; data quality and cybersecurity.',
        evidence: 'Interoperability concept map and privacy checklist.',
      },
      {
        title: 'Implementation project & career readiness',
        days: 9,
        topics:
          'Requirements gathering; process mapping; configuration concepts; user acceptance testing; training plan; change management; go-live planning; support desk; reporting; presentation.',
        evidence: 'HIS implementation proposal with workflows, requirements, test plan and training plan.',
      },
    ],
    capstone:
      'Prepare an end-to-end digital hospital implementation proposal for a simulated hospital. Include current-state and future-state workflows, module requirements, role matrix, interoperability considerations, training plan, UAT cases and implementation risks.',
    tools: [
      'HIS / EHR demonstration environment',
      'Synthetic hospital data',
      'Spreadsheets',
      'Workflow diagramming tools',
      'Ticketing simulation',
      'FHIR sandbox introduction',
    ],
    careers: [
      'HIS Executive',
      'Hospital IT Coordinator',
      'EHR Support Associate',
      'Health Informatics Associate',
      'HIS Implementation Trainee',
      'Digital Health Operations Executive',
    ],
    assessmentBreakdown: [
      { label: 'Workflow assignments', weight: 25 },
      { label: 'Module assessments', weight: 20 },
      { label: 'System simulation', weight: 20 },
      { label: 'Implementation capstone', weight: 25 },
      { label: 'Viva / presentation', weight: 10 },
    ],
    passRule: 'Suggested pass: 50%, 80% attendance and complete implementation proposal.',
  },
  {
    id: 9,
    slug: 'healthcare-ai-project-development',
    title: 'Healthcare AI Project Development & Practical Training',
    shortTitle: 'Healthcare AI Project Development',
    category: 'Professional Certification',
    tierBadge: 'Applied project certification',
    durationDays: 45,
    scheduledHours: 405,
    fee: 63998,
    feeFormatted: '₹63,998',
    feeWithGst: '₹63,998 + 18% GST',
    feeNote: 'Programme fee: ₹63,998 + 18% GST per learner',
    domainTags: ['Applied Capstone', 'AI & Software', 'Full Lifecycle'],
    objective:
      'Convert existing technical knowledge into a demonstrable healthcare technology project, following a structured development lifecycle from problem definition through testing, documentation and presentation.',
    entryRequirements:
      'Learners should have prior exposure to Python, data analytics, AI, software development, cloud or digital healthcare. Completion of a relevant VITALIS programme may be used as an entry route after a skills assessment.',
    modules: [
      {
        title: 'Problem discovery & healthcare requirements',
        days: 5,
        topics:
          'Select a non-clinical or appropriately supervised use case; stakeholder mapping; workflow observation; problem statement; intended users; scope; success criteria; privacy and risk screening.',
        evidence: 'Approved project charter and requirements.',
      },
      {
        title: 'Solution architecture & planning',
        days: 6,
        topics:
          'Functional/non-functional requirements; system context; data flow; architecture patterns; technology selection; API/database planning; sprint plan; Git repository setup.',
        evidence: 'Architecture diagram, backlog and delivery plan.',
      },
      {
        title: 'Data preparation & technical foundations',
        days: 7,
        topics:
          'Dataset sourcing; synthetic/public data; data dictionary; cleaning; validation; privacy review; baseline analysis; versioning; reproducibility.',
        evidence: 'Documented dataset and preparation pipeline.',
      },
      {
        title: 'Build the AI/software solution',
        days: 10,
        topics:
          'Implement selected model/application; frontend/backend or notebook workflow; APIs; database; prompt/model iteration; error handling; user interface; source control.',
        evidence: 'Working minimum viable product with source code.',
      },
      {
        title: 'Integration, deployment & testing',
        days: 7,
        topics:
          'Integration; API testing; unit/system testing; user acceptance; performance basics; access controls; logging; deployment to controlled environment; defect tracking.',
        evidence: 'Test report, deployed demonstration and defect log.',
      },
      {
        title: 'Evaluation, governance & project documentation',
        days: 5,
        topics:
          'Evaluate output quality; limitations; bias; security; privacy; human oversight; user guide; technical documentation; maintenance considerations.',
        evidence: 'Evaluation report, risk register and user/technical documentation.',
      },
      {
        title: 'Final demonstration & career preparation',
        days: 5,
        topics:
          'Project refinement; presentation; viva; portfolio packaging; GitHub hygiene; resume; interview simulation; peer and mentor feedback.',
        evidence: 'Final demo, portfolio and presentation.',
      },
    ],
    capstone:
      'Each learner or small team develops one scoped healthcare technology solution, such as an analytics dashboard, appointment workflow, grounded information assistant, synthetic-data prediction demonstration, document-processing workflow or simulated remote-monitoring prototype. Deliver source code, architecture, testing, evaluation, privacy/risk notes and presentation.',
    tools: [
      'Python & SQL',
      'Git & notebooks',
      'Web framework & APIs',
      'BI tools',
      'Cloud sandbox',
      'LLM tools or IoT kits',
      'Synthetic/public/authorised data only',
    ],
    careers: [
      'Healthcare AI Project Associate',
      'Junior AI Application Developer',
      'Healthcare Software Project Associate',
      'Technical Research Assistant',
      'Digital Health Project Trainee',
    ],
    assessmentBreakdown: [
      { label: 'Project charter and architecture', weight: 15 },
      { label: 'Working prototype', weight: 30 },
      { label: 'Testing / evaluation', weight: 20 },
      { label: 'Documentation and governance', weight: 15 },
      { label: 'Final demonstration / viva', weight: 15 },
      { label: 'Professional participation', weight: 5 },
    ],
    passRule: 'Suggested pass: 50%, 80% attendance and complete project submission.',
  },
];
