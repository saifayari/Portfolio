export interface PersonalInfo {
  brandName: string;
  signatureStatement: string;
  name: string;
  role: string;
  availabilityText: string;
  heroLabel: string;
  heroSupporting: string;
  heroAdditional: string;
  cvUrl: string;
  cvFilename: string;
}

export interface AboutInfo {
  sectionLabel: string;
  title: string;
  paragraphs: string[];
  highlightQuote: string;
  portraitUrl: string; // Leave empty to show editorial portrait placeholder
  portraitAlt: string;
  academicBackground: string;
  areasOfInterest: string;
  technicalCuriosity: string;
  personalPhilosophy: string;
  technicalProfile: {
    label: string;
    value: string;
  }[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectCaseStudy {
  id: 'text-to-sql' | 'spotify-pipeline' | 'amazon-recommendations';
  number: string;
  title: string;
  category: string;
  headline: string;
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  methodology: string[];
  architectureSteps: {
    step: string;
    detail: string;
  }[];
  technologies: string[];
  implementation: string;
  results: {
    metrics: ProjectMetric[];
    summary: string;
  };
  learnings: string[];
  githubUrl: string; // Provide actual URL to enable "VIEW SOURCE CODE ON GITHUB"
  liveUrl: string;   // Provide actual URL to enable "VIEW LIVE PROJECT"
}

export interface TechCategory {
  category: string;
  code: string;
  items: {
    name: string;
    note?: string;
  }[];
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  artifact: string;
}

export interface JourneyItem {
  period: string;
  type: string;
  title: string;
  organization: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface ContactInfo {
  headlineLine1: string;
  headlineLine2: string;
  supportingText: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
}

// ============================================================================
// EDITABLE PORTFOLIO CONFIGURATION
// Update any field below with your real details, URLs, metrics, and CV file.
// ============================================================================

export const PERSONAL_INFO: PersonalInfo = {
  brandName: 'BEYOND THE DATA.',
  signatureStatement: 'INTO INTELLIGENCE.',
  name: '[YOUR NAME]',
  role: 'Student Data Scientist',
  availabilityText: 'AVAILABLE FOR OPPORTUNITIES',
  heroLabel: 'DATA SCIENCE / MACHINE LEARNING / ARTIFICIAL INTELLIGENCE',
  heroSupporting:
    'I transform complex data into meaningful insights and build intelligent solutions that solve real-world problems.',
  heroAdditional:
    'Exploring the intersection of Artificial Intelligence, Machine Learning, Data Engineering, and intelligent systems.',
  cvUrl: '/cv.pdf',
  cvFilename: 'CV_Data_Scientist.pdf',
};

export const ABOUT_INFO: AboutInfo = {
  sectionLabel: '01 / ABOUT',
  title: 'THE MIND BEHIND THE MODELS.',
  paragraphs: [
    'I am a passionate Data Science student interested in transforming raw information into meaningful intelligence.',
    'My journey revolves around exploring data, discovering hidden patterns, developing machine learning models, and engineering intelligent solutions.',
    'I enjoy combining analytical thinking with technical creativity to build systems that turn complex problems into understandable and useful outcomes.',
  ],
  highlightQuote:
    'Data is everywhere. Intelligence comes from knowing what to do with it.',
  portraitUrl: '',
  portraitAlt: 'Portrait of Student Data Scientist',
  academicBackground:
    '[EDITABLE: University Name — Degree in Data Science / Computer Science / Mathematics, Expected Graduation Year]',
  areasOfInterest:
    'Large Language Models, Automated Data Pipelines, Recommender Systems, Applied Machine Learning.',
  technicalCuriosity:
    'Investigating how structured data engineering foundations amplify downstream AI and analytical reliability.',
  personalPhilosophy:
    'Clarity over complexity. Every model should answer a real question and remain interpretable in production.',
  technicalProfile: [
    { label: 'FIELD', value: 'DATA SCIENCE' },
    { label: 'FOCUS', value: 'MACHINE LEARNING & AI' },
    { label: 'INTERESTS', value: 'DATA ENGINEERING / INTELLIGENT SYSTEMS' },
    { label: 'CURRENT STATUS', value: 'STUDENT / JUNIOR DATA SCIENTIST' },
  ],
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'text-to-sql',
    number: '01',
    title: 'TEXT TO SQL',
    category: 'ARTIFICIAL INTELLIGENCE / NLP / LLMs',
    headline: 'ASK IN NATURAL LANGUAGE.\nQUERY IN SQL.',
    shortDescription:
      'An intelligent Text-to-SQL system designed to bridge the gap between human language and structured databases using large language models.',
    overview:
      'Non-technical stakeholders often depend on analysts or engineers to extract answers from relational databases. This project translates plain natural language questions into valid, executable SQL queries, lowering the barrier to data exploration.',
    problem:
      'Querying relational databases requires precise knowledge of SQL syntax, table schemas, join relationships, and aggregation semantics—creating a bottleneck between decision-makers and their data.',
    solution:
      'An LLM-driven Text-to-SQL pipeline that pairs schema context with natural language understanding to synthesize structured SQL queries, execute them safely against the target database, and return structured results.',
    methodology: [
      'Parse incoming natural language prompt and extract intent, entities, and aggregation requirements.',
      'Inject database schema metadata (tables, columns, foreign-key relationships) into the LLM prompt context.',
      'Generate candidate SQL query and validate syntax/read-only safety constraints prior to execution.',
      'Execute the query against the database engine and format the returned rows for human inspection.',
    ],
    architectureSteps: [
      { step: 'USER QUESTION', detail: 'Natural language intent' },
      { step: 'NATURAL LANGUAGE PROCESSING', detail: 'Entity & schema alignment' },
      { step: 'LLM-BASED SQL GENERATION', detail: 'Structured query synthesis' },
      { step: 'SQL QUERY', detail: 'Validated relational syntax' },
      { step: 'DATABASE EXECUTION', detail: 'Safe read-only query run' },
      { step: 'RESULTS', detail: 'Structured tabular output' },
    ],
    technologies: [
      'Python',
      'SQL',
      'LLMs',
      'NLP',
      '[Editable: Database Engine e.g. PostgreSQL / SQLite]',
      '[Editable: Framework e.g. LangChain / OpenAI API]',
    ],
    implementation:
      'Built as a modular Python application separating prompt construction, schema inspection, LLM inference, and database execution. Designed to prevent destructive operations while preserving query expressiveness.',
    results: {
      metrics: [
        {
          label: 'EXECUTION ACCURACY',
          value: '[EDITABLE: e.g. XX%]',
          note: 'Replace with measured benchmark on your test set',
        },
        {
          label: 'AVG QUERY LATENCY',
          value: '[EDITABLE: e.g. X.Xs]',
          note: 'End-to-end prompt to database result',
        },
        {
          label: 'SCHEMA COVERAGE',
          value: '[EDITABLE: e.g. X Tables]',
          note: 'Multi-table join support',
        },
      ],
      summary:
        '[EDITABLE: Summarize your actual evaluation results, query types handled reliably, and observed edge cases.]',
    },
    learnings: [
      '[EDITABLE: Schema context precision directly governs join accuracy in LLM-generated SQL.]',
      '[EDITABLE: Guardrails and read-only execution sandboxes are essential before running generated queries.]',
      '[EDITABLE: Ambiguous natural language phrasing requires clear fallback or clarification strategies.]',
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'spotify-pipeline',
    number: '02',
    title: 'SPOTIFY DATA PIPELINE',
    category: 'DATA ENGINEERING / ETL / ANALYTICS',
    headline: 'FROM MUSIC DATA\nTO DATA INTELLIGENCE.',
    shortDescription:
      'A data engineering project built around Spotify data, combining automated data extraction, orchestration, and transformation into a structured analytical pipeline.',
    overview:
      'Raw API responses are nested, ephemeral, and unsuitable for direct analytical querying. This project establishes an automated, reproducible ETL/ELT pipeline that extracts Spotify data, orchestrates scheduled runs, and transforms raw records into tested analytical models.',
    problem:
      'Manual API exports break reproducibility and lack schema enforcement, lineage tracking, and automated quality checks—making longitudinal listening or catalog analysis unreliable.',
    solution:
      'An end-to-end automated pipeline orchestrated by Apache Airflow and transformed with dbt, turning raw Spotify API payloads into clean, documented, analytics-ready tables.',
    methodology: [
      'Authenticate with the Spotify API and extract structured JSON payloads on a scheduled cadence.',
      'Persist raw payloads into the staging storage layer with ingestion timestamps for auditability.',
      'Orchestrate task dependencies, retries, and scheduling via Apache Airflow DAGs.',
      'Transform raw staging data into dimensional/analytical models using dbt with schema & data quality tests.',
    ],
    architectureSteps: [
      { step: 'SPOTIFY API', detail: 'Authenticated REST extraction' },
      { step: 'DATA EXTRACTION', detail: 'Python ingestion scripts' },
      { step: 'DATA STORAGE', detail: '[Editable: Storage / Warehouse]' },
      { step: 'APACHE AIRFLOW', detail: 'DAG scheduling & orchestration' },
      { step: 'DBT TRANSFORMATIONS', detail: 'SQL modeling & testing' },
      { step: 'ANALYTICAL DATA MODELS', detail: 'Clean fact & dimension tables' },
      { step: 'FINAL DATA OUTPUT', detail: 'Analytics-ready datasets' },
    ],
    technologies: [
      'Spotify API',
      'Python',
      'Apache Airflow',
      'dbt',
      'SQL',
      '[Editable: Storage / Warehouse e.g. PostgreSQL / Snowflake / BigQuery]',
    ],
    implementation:
      'Airflow manages the extraction-to-load lifecycle with explicit task dependencies and failure alerting, while dbt handles modular SQL transformations, documentation generation, and automated assertions (not_null, unique, referential integrity).',
    results: {
      metrics: [
        {
          label: 'PIPELINE CADENCE',
          value: '[EDITABLE: e.g. Daily / Hourly]',
          note: 'Automated Airflow schedule',
        },
        {
          label: 'DBT MODELS & TESTS',
          value: '[EDITABLE: e.g. X Models / Y Tests]',
          note: 'Automated schema & quality checks',
        },
        {
          label: 'RECORDS PROCESSED',
          value: '[EDITABLE: e.g. XX,XXX+]',
          note: 'Replace with actual dataset volume',
        },
      ],
      summary:
        '[EDITABLE: Describe the actual analytical outputs produced, data quality checks passed, and insights uncovered from your Spotify dataset.]',
    },
    learnings: [
      '[EDITABLE: Idempotent ingestion design prevents duplicate records during Airflow task retries.]',
      '[EDITABLE: Separating raw staging from dbt transformation layers simplifies debugging and schema evolution.]',
      '[EDITABLE: Automated dbt tests catch upstream API payload anomalies before they reach analytics.]',
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'amazon-recommendations',
    number: '03',
    title: 'AMAZON RECOMMENDATION SYSTEM',
    category: 'MACHINE LEARNING / RECOMMENDATION SYSTEMS / WEB DEVELOPMENT',
    headline: 'DISCOVER PRODUCTS.\nTHAT UNDERSTAND YOUR INTERESTS.',
    shortDescription:
      'A machine learning recommendation system built using Amazon product data and presented through an interactive website.',
    overview:
      'Modern e-commerce catalogs contain thousands to millions of items, making manual discovery overwhelming. This project applies recommendation modeling to Amazon product data and surfaces personalized suggestions through a dedicated interactive web interface.',
    problem:
      'Static keyword search fails to capture latent user preferences or surface relevant complementary items across large, sparse product catalogs.',
    solution:
      'A collaborative filtering recommendation engine trained on Amazon product data, paired with a clean web application where users can search products and inspect tailored recommendations.',
    methodology: [
      'Dataset Ingestion & Cleaning: [Editable: Specify exact Amazon dataset source, record count, and cleaning steps].',
      'User-Item Interactions: Constructed interaction representations from available rating/review/purchase signals.',
      'Collaborative Filtering Logic: Implemented collaborative filtering to model similarity and preference patterns across users and items.',
      'Recommendation Generation: Ranked top-N candidate products for a given query or product context.',
      'Evaluation Methodology: [Editable: Specify train/test split and actual evaluation metrics measured].',
    ],
    architectureSteps: [
      { step: 'AMAZON DATASET', detail: 'Product metadata & interactions' },
      { step: 'DATA PREPROCESSING', detail: 'Cleaning & sparsity filtering' },
      { step: 'COLLABORATIVE FILTERING', detail: 'Preference & similarity modeling' },
      { step: 'TOP-N RANKING', detail: 'Candidate recommendation generation' },
      { step: 'WEB INTERFACE', detail: 'Search & interactive discovery UI' },
    ],
    technologies: [
      'Python',
      'Pandas',
      'Scikit-learn',
      'Collaborative Filtering',
      '[Editable: Web Framework e.g. Streamlit / Flask / React]',
      '[Editable: Additional Libraries]',
    ],
    implementation:
      'Combines an offline/batch data preprocessing and collaborative filtering pipeline in Python with an interactive web frontend that lets users browse products, search by keyword, and explore generated recommendations.',
    results: {
      metrics: [
        {
          label: 'DATASET SCALE',
          value: '[EDITABLE: e.g. XX,XXX Products]',
          note: 'Replace with actual dataset size',
        },
        {
          label: 'EVALUATION METRIC',
          value: '[EDITABLE: e.g. RMSE / Precision@K]',
          note: 'Replace with actual measured score',
        },
        {
          label: 'TOP-N OUTPUT',
          value: '[EDITABLE: e.g. Top 5–10 Items]',
          note: 'Interactive web recommendations',
        },
      ],
      summary:
        '[EDITABLE: Summarize your actual evaluation results, cold-start limitations observed, and how the web interface presents recommendations.]',
    },
    learnings: [
      '[EDITABLE: Data sparsity and cold-start items significantly affect collaborative filtering quality.]',
      '[EDITABLE: Filtering low-interaction users/items stabilizes similarity calculations.]',
      '[EDITABLE: Bridging ML models with an intuitive web UI turns offline notebooks into usable products.]',
    ],
    githubUrl: '',
    liveUrl: '',
  },
];

export const TECH_STACK: TechCategory[] = [
  {
    category: 'PROGRAMMING',
    code: '01',
    items: [
      { name: 'Python', note: 'Core language' },
      { name: 'SQL', note: 'Relational querying' },
    ],
  },
  {
    category: 'DATA ANALYSIS',
    code: '02',
    items: [
      { name: 'Pandas', note: 'Tabular manipulation' },
      { name: 'NumPy', note: 'Numerical computing' },
      { name: 'Matplotlib', note: 'Statistical plotting' },
      { name: 'Seaborn', note: 'Exploratory visuals' },
    ],
  },
  {
    category: 'MACHINE LEARNING',
    code: '03',
    items: [
      { name: 'Scikit-learn', note: 'Classical ML & eval' },
      { name: 'Collaborative Filtering', note: 'Recommender systems' },
    ],
  },
  {
    category: 'DEEP LEARNING',
    code: '04',
    items: [
      { name: 'TensorFlow', note: 'If applicable / Editable' },
      { name: 'PyTorch', note: 'If applicable / Editable' },
    ],
  },
  {
    category: 'DATA ENGINEERING',
    code: '05',
    items: [
      { name: 'Apache Airflow', note: 'DAG orchestration' },
      { name: 'dbt', note: 'Data transformations & tests' },
    ],
  },
  {
    category: 'ARTIFICIAL INTELLIGENCE',
    code: '06',
    items: [
      { name: 'LLMs', note: 'Reasoning & generation' },
      { name: 'NLP', note: 'Language understanding' },
      { name: 'Text-to-SQL', note: 'Semantic parsing' },
    ],
  },
  {
    category: 'VISUALIZATION',
    code: '07',
    items: [
      { name: 'Power BI', note: 'If applicable / Editable' },
      { name: 'Tableau', note: 'If applicable / Editable' },
    ],
  },
  {
    category: 'DEVELOPMENT TOOLS',
    code: '08',
    items: [
      { name: 'Jupyter Notebook', note: 'Experimentation' },
      { name: 'Git', note: 'Version control' },
      { name: 'GitHub', note: 'Collaboration' },
    ],
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'DATA COLLECTION',
    description: 'Gathering relevant information from reliable sources.',
    artifact: 'APIs, Relational DBs, Raw Datasets',
  },
  {
    number: '02',
    title: 'DATA CLEANING',
    description: 'Preparing and validating structured datasets.',
    artifact: 'Null handling, Schema validation, Deduplication',
  },
  {
    number: '03',
    title: 'EXPLORATORY DATA ANALYSIS',
    description: 'Discovering hidden patterns and relationships.',
    artifact: 'Distributions, Correlations, Anomaly checks',
  },
  {
    number: '04',
    title: 'FEATURE ENGINEERING',
    description: 'Extracting meaningful features.',
    artifact: 'Encodings, Aggregations, Interaction matrices',
  },
  {
    number: '05',
    title: 'MODEL DEVELOPMENT',
    description: 'Building machine learning solutions.',
    artifact: 'Baselines, LLM prompts, Recommender models',
  },
  {
    number: '06',
    title: 'EVALUATION',
    description: 'Testing, validating, and improving results.',
    artifact: 'Cross-validation, Error analysis, Data tests',
  },
  {
    number: '07',
    title: 'INSIGHTS & DEPLOYMENT',
    description: 'Transforming technical outcomes into useful applications.',
    artifact: 'Automated pipelines, Web UIs, Decision reports',
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    period: '[YEAR — PRESENT]',
    type: 'EDUCATION',
    title: '[YOUR DEGREE — e.g. B.Sc. / M.Sc. in Data Science]',
    organization: '[YOUR UNIVERSITY NAME]',
    description:
      '[EDITABLE: Relevant coursework in Machine Learning, Statistics, Databases, and Artificial Intelligence.]',
    isPlaceholder: true,
  },
  {
    period: '[YEAR]',
    type: 'MILESTONE / PROJECT',
    title: 'Data Science & AI Systems Portfolio',
    organization: 'Independent & Academic Research',
    description:
      'Designed and built end-to-end systems spanning Text-to-SQL with LLMs, automated Spotify data pipelines with Airflow & dbt, and Amazon product recommendations.',
  },
  {
    period: '[YEAR]',
    type: 'CERTIFICATION / COURSEWORK',
    title: '[YOUR CERTIFICATION OR ONLINE COURSE]',
    organization: '[ISSUING INSTITUTION / PLATFORM]',
    description:
      '[EDITABLE: Add verified certifications, workshops, or specialized technical training completed.]',
    isPlaceholder: true,
  },
  {
    period: '[YEAR]',
    type: 'EXPERIENCE / INTERNSHIP',
    title: '[INTERNSHIP / WORKSHOP / ACHIEVEMENT]',
    organization: '[ORGANIZATION NAME]',
    description:
      '[EDITABLE: Replace with actual internship experience, hackathon milestone, or academic distinction.]',
    isPlaceholder: true,
  },
];

export const INTERESTS = [
  {
    title: 'Artificial Intelligence',
    detail: 'Following advances in reasoning models, retrieval, and language-to-action interfaces.',
  },
  {
    title: 'Emerging Technologies',
    detail: 'Exploring modern data stack tooling, vector databases, and cloud-native ML.',
  },
  {
    title: 'Problem Solving',
    detail: 'Deconstructing ambiguous real-world questions into testable analytical hypotheses.',
  },
  {
    title: 'Data Visualization',
    detail: 'Crafting clear visual narratives that make complex quantitative findings intuitive.',
  },
  {
    title: 'Continuous Learning',
    detail: 'Reading research papers, experimenting with new frameworks, and refining fundamentals.',
  },
  {
    title: 'Innovation',
    detail: 'Bridging research prototypes and usable software products.',
  },
];

export const CONTACT_INFO: ContactInfo = {
  headlineLine1: "LET'S BUILD",
  headlineLine2: 'SOMETHING INTELLIGENT.',
  supportingText: "Have a problem worth solving? Let's find the signal in the noise.",
  email: '[YOUR EMAIL]',
  linkedinUrl: '[YOUR LINKEDIN URL]',
  githubUrl: '[YOUR GITHUB URL]',
};
