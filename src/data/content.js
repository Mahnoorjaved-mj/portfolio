// ---------------------------------------------------------------------------
// All site content lives here. Edit this file to change text, links and
// projects; no component changes are needed. Keep every fact accurate.
// ---------------------------------------------------------------------------

// Public URL of the live site (no trailing slash). Used for SEO tags, canonical link
// and sitemap. Change it if you move to a custom domain.
export const site = {
  url: 'https://mahnoorjaved.vercel.app',
}

export const profile = {
  name: 'Mahnoor Javed',
  initials: 'MJ',
  location: 'Karachi, Pakistan',
  headline: 'Data Analyst & Full-Stack Developer',
  subheadline: 'Business Intelligence & AI-Driven Analytics',
  // Short tool list shown under the headline in the hero.
  heroStack: ['Python', 'SQL', 'Power BI', 'React', 'FastAPI'],
  // One-line intro for the hero (the full summary is shown in About).
  intro:
    'I build data-driven business solutions, from cleaning and modelling raw data to shipping analytics platforms that support real decisions.',
  summary:
    'I build data-driven business solutions, from cleaning and modelling raw data to shipping analytics platforms that support real decisions. I work across Python, SQL, React and FastAPI, with hands-on experience in Power BI reporting, ETL pipelines and ML forecasting (Scikit-learn, PyTorch LSTM).',
  // Put your CV at public/Mahnoor_Javed_CV.pdf (see README).
  cvUrl: '/Mahnoor_Javed_CV.pdf',
  cvFileName: 'Mahnoor_Javed_CV.pdf',
}

export const contact = {
  email: 'mahnoorjaved823@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mahnoor-javed-b84a50270/',
  github: 'https://github.com/Mahnoorjaved-mj',
  intro: 'Email is the best way to reach me. You can also find me on LinkedIn, or browse my code on GitHub.',
}

// KPI tiles under the hero. Use only real, verifiable numbers.
export const highlights = [
  { value: '3', label: 'Platforms', caption: 'Full-stack analytics platforms built' },
  { value: '17', label: 'LSTM models', caption: 'PyTorch models trained for StockSense' },
  { value: 'Power BI', label: 'Certified', caption: 'Data Modeling, Microsoft via Coursera' },
]

// Navigation links. `id` must match a section id below.
export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  title: 'Turning raw data into decisions',
  paragraphs: [profile.summary],
  facts: [
    { label: 'Based in', value: 'Karachi, Pakistan' },
    { label: 'Studying', value: 'BS Computer Science, final year' },
    { label: 'University', value: 'Muhammad Ali Jinnah University' },
    { label: 'CGPA', value: '3.24 / 4.00' },
    { label: 'Award', value: "Chancellor's Award for Academic Excellence (Spring 2024)" },
  ],
}

// `icon` is one of: chart, brain, code, database.
export const skills = {
  groups: [
    {
      title: 'Data & Analytics',
      icon: 'chart',
      items: [
        'Power BI',
        'Data Modeling',
        'ETL Pipelines',
        'EDA',
        'Data Cleaning',
        'Pandas',
        'NumPy',
        'Matplotlib',
      ],
    },
    {
      title: 'Machine Learning',
      icon: 'brain',
      items: ['Scikit-learn', 'PyTorch (LSTM)', 'Time-Series Forecasting', 'Anomaly Detection'],
    },
    {
      title: 'Languages & Frameworks',
      icon: 'code',
      items: [
        'Python',
        'SQL',
        'JavaScript',
        'React',
        'FastAPI',
        'SQLAlchemy',
        'Node.js',
        'Flask',
        'REST APIs',
      ],
    },
    {
      title: 'Databases & Tools',
      icon: 'database',
      items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Git/GitHub', 'Jupyter Notebook', 'Postman'],
    },
  ],
  coursework: {
    title: 'Coursework exposure',
    note: 'Studied in university coursework, not used in project work yet.',
    items: ['Hadoop', 'Spark', 'Hive', 'Airflow'],
  },
}

// Projects. Leave `live` empty ('') to hide the Live button.
// Visual: `image` is a screenshot file name in src/assets/projects/ (png, jpg, jpeg or webp;
// 16:10, ideally 1600x1000; optimised automatically at build time). Without an image, the card
// shows a designed illustration chosen by `cover` (marketlens, sellthru or budgetwise).
// `featured: true` shows the project as the wide card at the top.
export const projects = [
  {
    name: 'MarketLens',
    tags: ['Business intelligence', 'ML forecasting'],
    tagline: 'Business & Sales Intelligence Platform',
    dates: 'Jan – Apr 2026',
    stack: [
      'React',
      'Vite',
      'Tailwind',
      'Recharts',
      'FastAPI',
      'SQLAlchemy',
      'PostgreSQL',
      'Scikit-learn',
      'Power BI',
    ],
    bullets: [
      'BI platform for sales, customer, product and KPI analysis with ML revenue forecasting and automatic anomaly detection.',
      'Built the ETL pipeline and delivered dual reporting: an interactive React dashboard plus an executive Power BI report (.pbix).',
    ],
    github: 'https://github.com/Mahnoorjaved-mj/MarketLens',
    // The demo at https://market-lens-sigma-eight.vercel.app currently returns 404 (deployment not found).
    // Put the URL back here once MarketLens is redeployed to show the Live demo button again.
    live: '',
    featured: true,
    image: '',
    cover: 'marketlens',
    imageAlt:
      'Illustration of a business intelligence dashboard with KPI tiles, a forecast line and bar charts',
  },
  {
    name: 'StockSense',
    tags: ['Time-series forecasting', 'Live market data'],
    tagline: 'Stock Analytics & LSTM Forecasting Platform',
    dates: 'Jun – Sep 2026',
    stack: ['React', 'FastAPI', 'MongoDB', 'PyTorch', 'APScheduler'],
    bullets: [
      'Live price streaming (SSE), portfolio and watchlist tracking with P&L, price alerts with email digests.',
      '17 PyTorch LSTM models using RSI, MACD and Bollinger features, with confidence bands and Buy/Hold/Sell signals.',
    ],
    github: 'https://github.com/Mahnoorjaved-mj/Stock-Market',
    live: '',
    image: 'stocksense.png',
    imageAlt:
      'StockSense dashboard showing market sentiment, volatility and a grid of tracked stocks with live prices',
  },
  {
    name: 'SellThru',
    tags: ['Demand forecasting', 'Anomaly detection'],
    tagline: 'AI Sales Forecasting Platform',
    dates: 'Aug – Nov 2025',
    stack: ['React', 'FastAPI', 'MongoDB', 'Scikit-learn', 'APScheduler'],
    bullets: [
      'Stores upload sales CSVs and get daily Random Forest demand predictions with weekly auto-retraining.',
      'KPI dashboard, z-score anomaly detection, trend insights, role-based admin access, OTP-verified accounts.',
    ],
    github: 'https://github.com/Mahnoorjaved-mj/SellThru',
    live: 'https://sell-thru.vercel.app',
    image: '',
    cover: 'sellthru',
    imageAlt: 'Illustration of a demand forecast: actual sales bars, forecast bars and flagged anomalies',
  },
  {
    name: 'BudgetWise',
    tags: ['Power BI', 'Spending analysis'],
    tagline: 'Power BI Household Spending Analysis',
    dates: '', // add dates here when you have them, e.g. 'Sep – Nov 2026'
    stack: ['Power BI', 'Power Query', 'DAX', 'Data Visualization'],
    bullets: [
      'Forensic Power BI analysis of household spending that uncovers hidden patterns, recurring expenses and behavioural trends.',
      'Highlights potential savings opportunities, built with Power Query transformations and DAX measures.',
    ],
    github: 'https://github.com/Mahnoorjaved-mj/Budgetwise-Spending-Analysis',
    live: '',
    image: '',
    cover: 'budgetwise',
    imageAlt:
      'Illustration of a Power BI report with a spending donut chart, category bars and a heat-map matrix',
  },
]

export const certifications = [
  {
    title: 'Data Modeling in Power BI',
    issuer: 'Microsoft (via Coursera)',
    date: 'Aug 2026',
    verifyUrl: 'https://coursera.org/verify/00G7164MCMO3',
  },
]

export const education = [
  {
    degree: 'BS Computer Science',
    school: 'Muhammad Ali Jinnah University',
    dates: 'Jan 2023 – Jul 2027',
    details: ['CGPA 3.24 / 4.00', 'Final-year student'],
  },
]

export const awards = [
  {
    title: "Chancellor's Award for Academic Excellence",
    date: 'Spring 2024',
  },
]
