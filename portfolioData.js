// Central content source for Ahmed Elbitarr's Interactive Portfolio.
// Content below follows the supplied Portfolio Content Integration specification.
export const portfolioData = {
  header: {
    name: 'Ahmed Elbitarr',
    specialties: ['B2B Sales', 'CRM Systems', 'Sales Analytics'],
    tagline: 'Turning field execution, custom CRM workflows, and data reporting into measurable commercial growth.'
  },
  hero: {
    status: 'OPEN TO SALES OPS, CRM & DATA ROLES',
    locationEducation: 'CAIRO, EGYPT • MIS GRADUATE',
    keywords: ['SALES.', 'SYSTEMS.', 'SCALE.'],
    summary: 'Results-driven B2B sales professional with experience across retail, real estate, and consumer goods, backed by a Management Information Systems degree. Proven track record in field sales, account management, opening new markets, and building simple CRM and data reporting tools (Excel, Google Sheets, Python, and AI automation). Seeking remote or high-impact opportunities in sales operations, CRM management, or sales data analysis.',
    metrics: [
      { value: 'B2B & Field Sales Experience', label: 'Retail, real estate, packaging & consumer goods.' },
      { value: 'Founding Sales Manager', label: 'Helped launch a new B2B wholesale operation at Al Qirsh Group.' },
      { value: 'Data Analysis & Automation', label: 'Data cleaning and sales reports with Excel, Python and AI tools.' }
    ]
  },
  projects: [
    {
      id: 'elbitaar-crm', number: '01', title: 'Elbitaar Customer Reactivation CRM', role: 'CRM Designer & Developer', category: 'CRM & Retention Tooling',
      description: 'Developed a custom CRM web interface using HTML to identify inactive customer ordering patterns and facilitate structured win-back workflows.',
      fullDescription: 'A lightweight, browser-based CRM interface tailored for B2B wholesale and repeat-order accounts. The system identifies inactive accounts by comparing order frequency gaps against historical baselines, enabling rapid outreach and structured reactivation pipelines without enterprise software overhead.',
      tools: ['HTML', 'CRM Design', 'Win-Back Workflows', 'Account Segmentation'],
      features: ['Tracks lapsed customer ordering intervals to flag churn risk early.', 'Structures win-back follow-up workflows for account managers.', 'Designed for field and phone sales teams.'],
      stats: [{label:'Lapsed Flag',value:'> 30 Days'},{label:'Workflow',value:'Win-Back'},{label:'Interface',value:'Web HTML'}]
    },
    {
      id: 'sales-dashboards', number: '02', title: 'Sales Performance Analysis & Dashboards', role: 'Sales Data Analyst', category: 'Reporting & BI',
      description: 'Designed sales performance dashboards and reporting tools in Excel and Google Sheets using pivot tables and dynamic charts.',
      fullDescription: 'Modular sales reporting dashboards for monitoring account revenue, regional performance, and product-line velocity. Combines pivot tables, dynamic charts, and structured data cleaning workflows to transform raw transaction logs into actionable management reports.',
      tools: ['Excel', 'Google Sheets', 'Pivot Tables', 'Dynamic Charts', 'Sales Reporting'],
      features: ['Centralized revenue tracking across accounts, periods, and product lines.', 'Interactive pivot tables and dynamic chart views.', 'Standardized monthly reporting templates.'],
      stats: [{label:'Tools',value:'Excel + Sheets'},{label:'Focus',value:'Reporting'},{label:'Engine',value:'Pivot + Charts'}]
    },
    {
      id: 'betapack', number: '03', title: 'Betapack Printing & Packaging Venture Plan', role: 'Market & Supply Chain Strategist', category: 'Commercial Strategy',
      description: 'Conducted market analysis on packaging supply chains and drafted a market entry strategy for restaurant and cafe clients.',
      fullDescription: "Researched Egypt's food-service packaging supply chain to map unit economics, vendor lead times, and customer acquisition channels. Developed a focused go-to-market plan targeting restaurants and cafes seeking reliable printed and eco-friendly packaging.",
      tools: ['Market Analysis', 'Supply Chain Mapping', 'B2B Go-To-Market', 'Commercial Strategy'],
      features: ['Evaluated packaging supply chain bottlenecks and fulfillment timelines.', 'Defined target segments across restaurants, cafes, and food-service buyers.', 'Structured commercial positioning around reliable delivery and product quality.'],
      stats: [{label:'Target',value:'F&B / Cafes'},{label:'Scope',value:'Supply Chain'},{label:'Output',value:'GTM Plan'}]
    },
    {
      id: 'alqirsh-launch', number: '04', title: 'Al Qirsh Group B2B Wholesale Launch', role: 'Sales Manager (Founding Team)', category: '0-to-1 Commercial Buildout',
      description: 'Set up the commercial operation of a new B2B wholesale company, onboarding retailers onto an ordering app.',
      fullDescription: 'Worked as the sole field sales representative alongside a two-person phone marketing team to launch a new cleaning products and cosmetics wholesale operation in Cairo. Responsibilities included daily retailer visits, digital ordering app onboarding, and full-cycle closing.',
      tools: ['Field Sales', 'App Onboarding', 'B2B Wholesale', 'Team Coordination'],
      features: ["Onboarded retail accounts onto the ordering app.", 'Coordinated with a two-person phone marketing team to scale market coverage.'],
      stats: [{label:'Role',value:'Founding Team'},{label:'Period',value:'Sep–Nov 2026'},{label:'Channel',value:'Field + App'}]
    }
  ],
  experience: [
    {company:'Al Qirsh Group',role:'Sales Manager (Founding Team)',period:'Sep 2026 – Nov 2026',sector:'Cleaning Products & Cosmetics (B2B)',responsibilities:['Helped establish the commercial operation of a new wholesale company.','Worked as the sole sales representative alongside a two-person phone marketing team.','Conducted regular field visits to introduce the brand to retailers.','Onboarded retail accounts onto the company\'s ordering app.']},
    {company:'Packtec Egypt',role:'Sales Representative',period:'2024 – 2026',sector:'Packaging Solutions',responsibilities:['Marketed eco-friendly non-woven and paper bags to retail and food-service clients.','Managed customer accounts and resolved service issues.','Tracked production flow from down payment through completion.']},
    {company:'Address Investments',role:'Sales Agent',period:'2021 – 2022',sector:'Real Estate',responsibilities:['Marketed real estate developer projects to prospective buyers and investors.','Guided customers through residential and commercial property purchases.','Prepared market trend reports to support client decisions and sales strategy.']},
    {company:'Mr. Tailor for Clothing Repair',role:'Branch Manager',period:'2019 – 2020',sector:'Operations & Retail Management',responsibilities:['Managed daily branch operations and staff scheduling.','Monitored performance and prepared reports.','Coordinated between branch staff and company ownership.','Resolved customer issues.']},
    {company:'El Rwad High Services',role:'Collector',period:'2017 – 2018',sector:'Corporate Collections & Finance Operations',responsibilities:['Collected outstanding company accruals.','Processed related bank transactions.','Issued invoices to corporate and banking clients.','Followed up until complete payment collection.']},
    {company:'International for Commerce and Engineering',role:'Sales Representative',period:'2015 – 2016',sector:'Commercial & Engineering Equipment',responsibilities:['Prepared price lists and commercial proposals.','Developed new target markets.','Expanded the client base.','Coordinated equipment delivery schedules.']}
  ],
  education: [{degree:"Bachelor's Degree in Management Information Systems",institution:'Modern Academy in Maadi',graduationYear:'2017'}],
  skillCategories: [
    {name:'Sales & Management',skills:['B2B Sales','Field Sales','Account Management','Retail Onboarding','Negotiation & Deal Closing','Team Leadership']},
    {name:'Data & Analytics',skills:['Excel & Google Sheets (Pivot Tables, Dashboards)','Python (Pandas, Matplotlib, Seaborn)','Sales Reporting']},
    {name:'Tools & Automation',skills:['CRM Design','AI Tools for Workflow Automation','MS Office','Google Workspace']}
  ],
  contact: {
    headline:'Need sales execution backed by CRM & data systems?',
    subtext:'Available for remote or high-impact roles in Sales Operations, CRM Management, and Sales Data Analysis.',
    email:'a.elbitaarr@gmail.com', phone:'+20 114 763 3600', whatsapp:'https://wa.me/201147633600', linkedin:'https://www.linkedin.com/in/ahmed-elbitarr-b944bb232'
  }
};
