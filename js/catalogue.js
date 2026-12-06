/* EcoTech — service catalogue.
   Powers the value chain, ERP lifecycle, Data & AI and Industries sections and the details drawer.
   `en` holds the full structure (ids, icons, links, colours). `ar` only overrides text and is merged
   on top of `en` at runtime, so edit structure in `en` and wording in both. */
window.CATALOG = {
  en: {
    ui: {
      stage: "Stage",
      explore: "Select any service to see what’s included",
      runsAcross: "Runs across every stage",
      whatYouGet: "What you get",
      bestFor: "Best for",
      outcome: "Outcome",
      related: "Works with",
      cta: "Discuss this with an expert",
      details: "View details",
      visit: "Visit website",
      back: "Back",
      close: "Close",
      challenges: "Common challenges",
      solve: "How we solve it",
      recommended: "Recommended for this industry",
      platforms: "Platforms we implement",
      tools: "Platforms that power it",
      ownProduct: "EcoTech product",
      golden: "One source of truth",
      interestMsg: "I’d like to learn more about: "
    },

    order: ["discovery", "process", "mdm", "platforms", "ai"],

    stages: {
      discovery: {
        ico: "i-search",
        name: "Business Discovery",
        sum: "Reality before technology. We start by understanding how the business really runs today, before any technology is chosen.",
        items: ["health", "selection"]
      },
      process: {
        ico: "i-flow",
        name: "Process Re-Engineering",
        sum: "Redesign manual and fragmented workflows to remove obstacles, clarify accountability and improve end-to-end execution.",
        items: ["asis", "pain", "tobe", "raci", "controls", "auto"]
      },
      mdm: {
        ico: "i-db",
        name: "Master Data Management",
        line: "One Source of Truth. Consistent Data. Better Business Decisions.",
        sum: "We help organizations establish a unified, governed and reliable data foundation by standardizing, cleansing, controlling and managing critical business information across departments and systems.",
        items: ["m1", "m2", "m3", "m4", "m5", "watsonx"]
      },
      platforms: {
        ico: "i-layers",
        name: "ERP Platforms",
        line: "Turning Business Processes into Digital Capabilities",
        sum: "We implement and integrate enterprise business platforms that automate operations, connect business functions, improve visibility and enable data-driven decision-making.",
        sum2: "Our implementation approach ensures that technology is aligned with business strategy, optimized processes and organizational requirements.",
        svc: [
          ["ERP Advisory & Selection", "Business requirements, platform evaluation and selection"],
          ["ERP Solution Design", "Functional architecture and solution blueprint"],
          ["ERP Implementation", "Configuration, customization and deployment"],
          ["Data Migration", "Data preparation, cleansing and migration"],
          ["System Integration", "Integration with existing applications"],
          ["Business Process Automation", "Workflow automation and business controls"],
          ["Testing & Quality Assurance", "Functional testing and user acceptance testing"],
          ["Training & Change Management", "User training and adoption"],
          ["Go-Live & Support", "Deployment, stabilization and ongoing support"]
        ],
        items: ["sap", "d365", "odoo", "ecopro", "maximo"]
      },
      ai: {
        ico: "i-ai",
        name: "AI & Data-Driven Decision Enablement",
        line: "Turn Business Data into Intelligence. Turn Intelligence into Action.",
        sum: "Unlock the full potential of your business data through Artificial Intelligence, advanced analytics and intelligent automation.",
        kv: [
          ["Faster, better decisions", "Executives act on one trusted view of the business."],
          ["Anticipate challenges", "Forecasts and early warnings before problems hit."],
          ["Optimized operations", "AI finds waste, delays and cost to remove."],
          ["Better customer experience", "Engagement shaped by real customer data."]
        ],
        paras: [
          "EcoTech helps organizations transform disconnected business information into actionable intelligence, enabling executives to make informed decisions, anticipate business challenges, optimize operational performance and deliver better customer experiences.",
          "By combining enterprise data, Business Intelligence, predictive analytics, AI-powered solutions and intelligent automation, we help businesses move from traditional reporting towards proactive, data-driven operations.",
          "From executive decision-support systems and intelligent forecasting to AI-powered customer engagement and operational optimization, EcoTech enables organizations to build a smarter, more responsive and future-ready business."
        ],
        close: "With EcoTech, don’t just understand what happened. Anticipate what comes next and act on it.",
        items: ["watsonx", "cognos", "powerbi"]
      },
      change: {
        ico: "i-users",
        name: "Change Management & User Adoption",
        sum: "Facilitating seamless cultural and operational transitions to sustain digital transformation. Systems fail on people and process, not software.",
        items: ["adoption", "training", "run"]
      }
    },

    /* analytics value ladder: [stage, question, what it looks like, technology] */
    val: [
      ["Descriptive", "What happened?", "Dashboards and reports", "Business Intelligence"],
      ["Diagnostic", "Why did it happen?", "Drill-down and root cause", "Advanced analytics"],
      ["Predictive", "What will happen?", "Forecasts, early warnings", "Predictive analytics"],
      ["Prescriptive", "What should we do?", "AI-recommended actions", "AI and intelligent automation"]
    ],

    ind: [
      {
        k: "mfg", n: "Manufacturing", line: "From shop floor to top floor, one connected operation.",
        p: ["Production planned on spreadsheets", "True unit cost unknown", "Unplanned machine downtime", "Stock that never matches the system"],
        s: ["MRP and production planning", "Bills of materials and routing", "Shop-floor tracking and quality control", "Plant maintenance and product costing"],
        r: ["pain", "tobe", "m2", "sap", "d365", "maximo", "watsonx", "cognos", "adoption", "training"]
      },
      {
        k: "fmcg", n: "FMCG", line: "Move fast-moving goods with full visibility.",
        p: ["No visibility of distributor stock", "Route sales reconciled by hand", "Trade promotions with no measured return", "Batch and expiry risk"],
        s: ["Distribution and van sales", "Warehouse, batch and expiry management", "Trade promotion tracking", "Demand planning and collections"],
        r: ["asis", "m3", "sap", "d365", "watsonx", "powerbi", "adoption", "training"]
      },
      {
        k: "retail", n: "Retail", line: "Every channel, one stock and one customer view.",
        p: ["Online and in-store stock out of sync", "Manual order fulfilment", "Duplicate products and customers", "Slow month-end close"],
        s: ["Omnichannel inventory", "Order-to-cash automation", "POS and e-commerce integration", "Store performance dashboards"],
        r: ["tobe", "m3", "m5", "odoo", "d365", "ecopro", "powerbi", "adoption", "training"]
      },
      {
        k: "cons", n: "Construction", line: "Control every project, cost and contractor.",
        p: ["Project costs known only after the project ends", "Contractor progress billing on paper", "Site materials lost or double-ordered", "Idle equipment"],
        s: ["Project costing against budget", "Contractor and subcontractor progress billing", "Site procurement and inventory", "Equipment and fleet management"],
        r: ["raci", "controls", "m4", "sap", "ecopro", "maximo", "cognos", "adoption", "training"]
      },
      {
        k: "re", n: "Real Estate", line: "From unit sale to handover and beyond.",
        p: ["Unit availability tracked in spreadsheets", "Installment collections chased by phone", "Handover and maintenance requests lost between teams"],
        s: ["Unit inventory and pricing", "Sales contracts and installment schedules", "Collections and receivables", "Handover, facility and community management"],
        r: ["tobe", "controls", "m1", "sap", "d365", "ecopro", "maximo", "powerbi", "adoption", "training"]
      }
    ],

    items: {
      health: {
        n: "Operations Health Check", t: "Business Discovery",
        s: "A short diagnostic of how the business really runs today, before any system is chosen.",
        g: ["Interviews and walkthroughs across sales, operations and finance", "A map of manual work, data gaps and overlapping systems", "A prioritised roadmap with quick wins and a business case"],
        b: "Any company planning a new ERP, a replacement, or the rescue of a system that is not delivering."
      },
      selection: {
        n: "ERP Selection & Roadmap", t: "Business Discovery",
        s: "A neutral recommendation of the right platform for the client’s size, industry and budget.",
        g: ["Requirements and fit-gap across SAP, Dynamics 365, Odoo and EcoPro", "Total cost of ownership comparison", "A phased implementation roadmap"],
        b: "Companies choosing or replacing their core system.",
        r: ["sap", "d365", "odoo", "ecopro"]
      },
      asis: {
        n: "As-Is Process Mapping & Documentation", t: "Process Re-Engineering · Activity 1",
        s: "Documenting how work really flows today, across teams, handoffs and systems.",
        g: ["Workshops and walkthroughs with process owners and users", "Current-state process maps showing handoffs and systems", "Baseline of volumes, cycle times and known issues"],
        r: ["pain"]
      },
      pain: {
        n: "Pain-Point, Bottleneck & Root-Cause Analysis", t: "Process Re-Engineering · Activity 2",
        s: "Finding where work stalls, repeats or breaks, and why.",
        g: ["Bottlenecks, rework loops and delays identified", "Root causes traced behind each symptom", "Issues ranked by impact on cost, time and risk"],
        r: ["asis", "tobe"]
      },
      tobe: {
        n: "To-Be Process Design & Workflow Simplification", t: "Process Re-Engineering · Activity 3",
        s: "A simpler target process with fewer steps, handoffs and duplicate entries.",
        g: ["Redesigned end-to-end workflows", "Unneeded steps, approvals and re-keying removed", "Target processes ready to configure in the ERP"],
        r: ["raci", "controls"]
      },
      raci: {
        n: "Roles, Responsibilities & Process Ownership", t: "Process Re-Engineering · Activity 4",
        s: "Clear accountability for every step and every decision.",
        g: ["A named owner for each process", "RACI matrix per process", "Decision rights and escalation paths"],
        r: ["controls", "adoption"]
      },
      controls: {
        n: "Controls, Approvals, SOPs & Service Levels", t: "Process Re-Engineering · Activity 5",
        s: "The rules that keep the new process running the way it was designed.",
        g: ["Approval limits and control points", "Standard operating procedures for each process", "Service levels agreed between teams"],
        r: ["raci", "auto"]
      },
      auto: {
        n: "Automation Opportunities & Performance Measures", t: "Process Re-Engineering · Activity 6",
        s: "Where to automate, and how to measure whether the process is improving.",
        g: ["Automation opportunities ranked by value and effort", "Process KPIs with targets", "Performance tracking after go-live"],
        r: ["cognos", "watsonx"]
      },
      m1: {
        n: "Master Data Assessment & Discovery", t: "Master Data Management · Service 1",
        s: "Understand the current state of business data.", h: "What we do",
        g: ["Master data maturity assessment", "Data source and system identification", "Data duplication and inconsistency analysis", "Data ownership assessment", "Data quality assessment"],
        o: "Master Data Assessment & Gap Analysis Report", r: ["m2", "m3"]
      },
      m2: {
        n: "Master Data Standardization", t: "Master Data Management · Service 2",
        s: "Establish common data structures across the organization.", h: "What we do",
        g: ["Customer and supplier master data", "Product and material master data", "Chart of accounts and financial dimensions", "Employee and organizational master data", "Standardized naming and coding conventions", "Data classification and hierarchies"],
        o: "Standardized Master Data Structure & Data Dictionary", r: ["m1", "m3"]
      },
      m3: {
        n: "Data Cleansing & Quality Management", t: "Master Data Management · Service 3",
        s: "Improve the accuracy, completeness and consistency of business information.", h: "What we do",
        g: ["Duplicate record identification and removal", "Incomplete data identification", "Data validation and verification", "Data accuracy and consistency checks", "Data enrichment", "Data quality rules and monitoring"],
        o: "Clean, Validated & Reliable Master Data", r: ["m2", "m4"]
      },
      m4: {
        n: "Data Governance & Ownership", t: "Master Data Management · Service 4",
        s: "Establish accountability for business data.", h: "What we do",
        g: ["Data governance framework", "Data ownership and stewardship", "Data approval workflows", "Data access and authorization policies", "Data governance policies and procedures", "Data lifecycle management"],
        o: "Data Governance Framework & Accountability Model", r: ["m3", "m5", "watsonx"]
      },
      m5: {
        n: "Master Data Integration & Synchronization", t: "Master Data Management · Service 5",
        s: "Establish consistency across business applications.", h: "What we do",
        g: ["ERP master data alignment", "Cross-system data synchronization", "Data migration and consolidation", "Integration between business applications", "Centralized master data architecture", "Data integration rules"],
        o: "Integrated & Consistent Business Data Across Systems", r: ["m4", "sap", "ecopro"]
      },
      watsonx: {
        c: "#8a3ffc",
        n: "IBM watsonx", t: "IBM partner product · Data and AI",
        s: "IBM’s AI and data platform, used to govern data and run AI on the client’s own information.",
        hero: { h: ["PUT AI TO WORK.", "ON YOUR OWN DATA."], sub: "Build trusted, enterprise-grade AI with IBM watsonx.", body: "From governed data to AI assistants and forecasting models, EcoTech helps you deploy AI that is accurate, explainable and built on your business data." },
        benH: "Why IBM watsonx",
        ben: [
          ["ai", "Generative AI & Assistants", "AI assistants that answer, draft and act on business information."],
          ["chart", "Forecasting & Prediction", "Models that predict demand, sales and risk."],
          ["flow", "Process Automation", "AI agents that take over repetitive tasks and workflows."],
          ["link", "Unified Data Foundation", "Data from every system brought into one governed store."],
          ["shield", "AI Governance", "Every AI model tracked, explained and controlled for trust and compliance."],
          ["cloud", "Hybrid Deployment", "Runs on cloud or on-premises to meet data residency needs."]
        ],
        h: "Expected client outcomes",
        g: ["Faster answers from business data", "More accurate demand and sales forecasts", "Less manual work through AI automation", "Earlier warning of risks and exceptions", "Trusted, explainable and governed AI", "Better customer service through AI assistants", "Higher employee productivity", "Data kept secure and compliant", "A scalable AI foundation for future use cases"],
        b: "Organisations ready to use AI on governed enterprise data.",
        r: ["cognos", "m4"]
      },
      sap: {
        c: "#1f86ff", url: "https://sap.ecotech-mena.com/sap-products/",
        n: "SAP S/4HANA Cloud", t: "Partner ERP · Enterprise and mid-market",
        hero: { h: ["RISE ABOVE LEGACY ERP.", "GROW WITH SAP."], sub: "Modernize your business with SAP S/4HANA Cloud Public Edition.", body: "From process redesign to cloud ERP implementation, EcoTech helps you adopt a standardized, intelligent and scalable business platform." },
        ben: [
          ["bolt", "Accelerated Implementation", "Preconfigured industry best practices and a guided implementation approach."],
          ["cloud", "Cloud-Based ERP", "SAP-managed infrastructure and system operations."],
          ["flow", "Standardized Processes", "Integrated, end-to-end business processes."],
          ["chart", "Real-Time Insights", "Better visibility and informed business decisions."],
          ["ai", "Embedded AI & Innovation", "Modern AI capabilities and continuous product innovation."],
          ["trend", "Scalability", "A flexible foundation to support business growth."]
        ],
        h: "Our SAP services", num: 1,
        g: ["SAP S/4HANA Cloud Public Edition Advisory & Assessment", "Fit-to-Standard Business Process Workshops", "SAP Cloud ERP Implementation", "Financial Management & Controlling", "Procurement & Supply Chain Management", "Manufacturing & Production Management", "Sales & Distribution", "Data Migration & System Integration", "User Training, Go-Live & Post-Implementation Support"],
        b: "Mid-market and enterprise companies ready to move from legacy ERP to a standardized cloud platform.",
        r: ["maximo", "cognos", "m5"]
      },
      d365: {
        c: "#7b4fd6",
        n: "Microsoft Dynamics 365", t: "Partner ERP and CRM · Mid-market",
        s: "ERP and CRM that fit naturally into Microsoft 365 and Azure.",
        hero: { h: ["CONNECT YOUR ENTERPRISE.", "CONTROL YOUR OPERATIONS."], sub: "Transform your business with Microsoft Dynamics 365.", body: "From financial management to manufacturing and supply chain excellence, EcoTech connects your enterprise through intelligent, integrated business solutions." },
        h: "Expected client outcomes",
        g: ["Unified financial and operational management", "Improved financial transparency and cost control", "Greater visibility across procurement and supply chain", "Optimized inventory and warehouse operations", "Improved production planning and resource utilization", "Stronger internal controls and financial governance", "Faster management reporting and decision-making", "Better integration across business applications", "A scalable digital platform supporting enterprise growth"],
        b: "Mid-market companies standardised on Microsoft.",
        r: ["powerbi"]
      },
      odoo: {
        c: "#b0789f", url: "https://odoo.ecotech-mena.com/products/",
        n: "Odoo", t: "Partner ERP · SMEs",
        s: "A modular ERP licensed per user and configured to the client’s processes.",
        hero: { h: ["ONE PLATFORM.", "EVERY BUSINESS APP."], sub: "Run your growing business on Odoo.", body: "From sales and inventory to accounting and manufacturing, EcoTech configures Odoo around the way your business works, so you start lean and add apps as you grow." },
        h: "Expected client outcomes",
        g: ["All business functions on one integrated platform", "Faster order-to-cash with fewer manual steps", "Real-time inventory across warehouses and channels", "Accurate, up-to-date accounting and reporting", "Lower total cost of ownership than traditional ERP", "Apps added module by module as the business grows", "Automated workflows and approvals", "Integration with e-commerce, payments and marketplaces", "Higher user adoption through a simple, modern interface"],
        b: "SMEs and growing companies that want a licensed, configurable ERP."
      },
      ecopro: {
        c: "#16b086", url: "https://ecopro.ecotech-mena.com/", own: 1,
        n: "EcoPro", t: "EcoTech’s own cloud ERP · SMEs and micro companies",
        s: "A preconfigured cloud ERP, ready to run in weeks on a monthly subscription.",
        hero: { h: ["START SMART.", "SCALE FAST."], sub: "Run your business on EcoPro, EcoTech’s cloud ERP.", body: "Preconfigured for SMEs and growing companies, EcoPro brings sales, inventory, accounting, HR and customer conversations into one platform, live in weeks on a simple monthly subscription." },
        h: "Expected client outcomes",
        g: ["A complete ERP live in weeks, not months", "A predictable monthly subscription with no large upfront licence", "Sales, inventory, purchasing and accounting in one system", "Customer conversations managed through built-in CRM and WhatsApp", "Real-time visibility of stock, cash and sales", "Less manual work and fewer spreadsheet errors", "Ready-made processes based on business best practice", "Local support and training from EcoTech", "A clear upgrade path as the business grows"],
        b: "SMEs and micro companies that need a complete ERP fast, without a large upfront licence."
      },
      maximo: {
        c: "#4589ff",
        n: "IBM Maximo", t: "IBM partner product · Enterprise and mid-market asset management",
        s: "Enterprise asset management for maintenance, equipment and facilities.",
        hero: { h: ["PROTECT YOUR ASSETS.", "MAXIMIZE UPTIME."], sub: "Manage every asset with IBM Maximo.", body: "From preventive maintenance to asset lifecycle planning, EcoTech helps asset-intensive businesses reduce downtime, extend asset life and control maintenance costs." },
        benH: "Why IBM Maximo",
        ben: [
          ["gear", "Enterprise Asset Management", "One system for every asset, location and maintenance record."],
          ["ai", "Predictive Maintenance", "AI and sensor data flag likely failures before they happen."],
          ["pulse", "Asset Health Monitoring", "Live condition and health scores for critical assets."],
          ["mobile", "Mobile Workforce", "Technicians receive, update and close work orders on mobile."],
          ["link", "Works with SAP and Your ERP", "Integrates with SAP and other ERPs for finance, procurement and spare parts."],
          ["shield", "Safety & Compliance", "Permits, inspections and regulatory compliance tracked in one place."]
        ],
        h: "Expected client outcomes",
        g: ["Reduced unplanned downtime", "Longer asset life and better return on assets", "Planned preventive and predictive maintenance", "Lower maintenance and spare-parts costs", "Full asset history and lifecycle cost visibility", "Faster work order execution and technician scheduling", "Better compliance with safety and regulatory standards", "Optimized spare-parts inventory", "Maintenance connected to finance and procurement in the ERP"],
        b: "Enterprise and mid-market companies with critical assets: plants, contractors with heavy equipment, utilities and property operators.",
        r: ["sap"]
      },
      cognos: {
        c: "#33b1ff",
        n: "IBM Cognos Analytics", t: "IBM partner product · Analytics",
        s: "Enterprise reporting and dashboards that combine data from every system.",
        hero: { h: ["SEE THE WHOLE BUSINESS.", "DECIDE WITH CONFIDENCE."], sub: "Turn enterprise data into insight with IBM Cognos Analytics.", body: "From board-level dashboards to governed operational reporting, EcoTech brings data from every system into one trusted view of performance." },
        benH: "Why IBM Cognos Analytics",
        ben: [
          ["chart", "Enterprise Dashboards", "Interactive dashboards for executives and every department."],
          ["flow", "Governed Reporting", "Certified reports with one version of the truth."],
          ["ai", "AI-Assisted Insights", "Plain-language questions and automatic pattern detection."],
          ["link", "Connects Every Source", "Combines data from SAP, other ERPs, databases and spreadsheets."],
          ["trend", "Built-In Forecasting", "Time-series forecasting to spot where trends are heading."],
          ["shield", "Security & Control", "Role-based access to sensitive data."]
        ],
        h: "Expected client outcomes",
        g: ["One trusted version of business performance", "Faster month-end and management reporting", "Less time spent building reports in Excel", "Real-time visibility of KPIs across departments", "Earlier detection of trends and exceptions", "Consistent, governed reporting standards", "Better decisions at executive and operational level", "Less dependence on IT for reports", "A scalable analytics platform for enterprise growth"],
        b: "Companies whose data is spread across several systems.",
        r: ["watsonx"]
      },
      powerbi: {
        c: "#f2c811",
        n: "Microsoft Power BI", t: "Microsoft product · Business intelligence",
        s: "Self-service business intelligence that turns data from every system into interactive dashboards and reports.",
        hero: { h: ["YOUR DATA.", "EVERYONE’S INSIGHT."], sub: "Bring self-service analytics to every team with Microsoft Power BI.", body: "From executive scorecards to departmental dashboards, EcoTech connects Power BI to your ERP, CRM and business systems so every team sees the numbers that matter." },
        benH: "Why Microsoft Power BI",
        ben: [
          ["chart", "Interactive Dashboards", "Visual, drill-down dashboards built in days, not months."],
          ["mobile", "Self-Service Reporting", "Business users build and explore their own reports."],
          ["link", "Connects to Everything", "Connectors to ERP, CRM, Excel and cloud data."],
          ["ai", "AI Insights & Copilot", "Plain-language questions answered with instant visuals."],
          ["cloud", "Microsoft 365 Integration", "Dashboards shared in Teams, SharePoint and Excel."],
          ["trend", "Real-Time Monitoring", "Live dashboards and alerts on key metrics."]
        ],
        h: "Expected client outcomes",
        g: ["Faster access to business insights", "Self-service reporting for every department", "Less manual reporting in Excel", "Real-time KPI monitoring and alerts", "One version of the truth across teams", "Better collaboration through Microsoft 365", "A data-driven culture across the organization", "Lower cost of business intelligence", "Analytics that scale with the business"],
        b: "Companies on Microsoft 365 or Dynamics 365 that want fast, self-service reporting.",
        r: ["d365", "cognos"]
      },
      adoption: {
        n: "Change & Adoption Programme", t: "Change Management",
        s: "Making sure people use the new system the way it was designed.",
        g: ["Stakeholder and impact analysis", "Communication plan and change champions", "Adoption tracking after go-live"],
        b: "Every transformation. It runs alongside all other services.",
        r: ["training", "raci"]
      },
      training: {
        n: "Training & Enablement", t: "Change Management",
        s: "Role-based training so every user knows their part of the process.",
        g: ["Role-based training plans and materials", "Key-user and train-the-trainer programmes", "Playbooks for each department"],
        b: "Go-lives on any platform.",
        r: ["adoption", "run"]
      },
      run: {
        n: "Managed Services", t: "Run and improve",
        s: "Long-term support that keeps the system running and improving.",
        g: ["Application support with agreed response times", "Upgrades, enhancements and new modules", "Monthly retainer and licence renewals"],
        b: "Clients after go-live on any platform."
      }
    }
  },

  /* ---------------------------------------------------------------- Arabic */
  ar: {
    ui: {
      stage: "المرحلة",
      explore: "اختر أي خدمة لعرض ما تتضمنه",
      runsAcross: "تمتد عبر جميع المراحل",
      whatYouGet: "ما ستحصل عليه",
      bestFor: "الأنسب لـ",
      outcome: "النتيجة",
      related: "يعمل مع",
      cta: "ناقش ذلك مع أحد خبرائنا",
      details: "عرض التفاصيل",
      visit: "زيارة الموقع",
      back: "رجوع",
      close: "إغلاق",
      challenges: "التحديات الشائعة",
      solve: "كيف نعالجها",
      recommended: "موصى به لهذا القطاع",
      platforms: "المنصات التي نطبّقها",
      tools: "المنصات التي تدعمها",
      ownProduct: "منتج من إيكوتك",
      golden: "مصدر واحد للحقيقة",
      interestMsg: "أرغب في معرفة المزيد عن: "
    },

    stages: {
      discovery: {
        name: "اكتشاف الأعمال",
        sum: "الواقع قبل التقنية. نبدأ بفهم كيف تسير الأعمال فعليًا اليوم، قبل اختيار أي تقنية."
      },
      process: {
        name: "إعادة هندسة العمليات",
        sum: "إعادة تصميم سير العمل اليدوي والمجزأ لإزالة العوائق وتوضيح المسؤوليات وتحسين التنفيذ من البداية إلى النهاية."
      },
      mdm: {
        name: "إدارة البيانات الرئيسية",
        line: "مصدر واحد للحقيقة. بيانات متسقة. قرارات أعمال أفضل.",
        sum: "نساعد المؤسسات على بناء أساس بيانات موحد وموثوق وخاضع للحوكمة، من خلال توحيد معلومات الأعمال الحيوية وتنقيتها وضبطها وإدارتها عبر الإدارات والأنظمة."
      },
      platforms: {
        name: "منصات ERP",
        line: "تحويل عمليات الأعمال إلى قدرات رقمية",
        sum: "نطبّق منصات الأعمال المؤسسية وندمجها لأتمتة العمليات وربط وظائف الأعمال وتحسين الرؤية وتمكين اتخاذ القرار المبني على البيانات.",
        sum2: "يضمن نهجنا في التطبيق مواءمة التقنية مع استراتيجية الأعمال والعمليات المحسّنة ومتطلبات المؤسسة.",
        svc: [
          ["الاستشارات واختيار نظام ERP", "متطلبات الأعمال وتقييم المنصات واختيارها"],
          ["تصميم حل ERP", "البنية الوظيفية والمخطط التفصيلي للحل"],
          ["تطبيق نظام ERP", "الإعداد والتخصيص والنشر"],
          ["ترحيل البيانات", "تجهيز البيانات وتنقيتها وترحيلها"],
          ["تكامل الأنظمة", "التكامل مع التطبيقات القائمة"],
          ["أتمتة عمليات الأعمال", "أتمتة سير العمل وضوابط الأعمال"],
          ["الاختبار وضمان الجودة", "الاختبار الوظيفي واختبار قبول المستخدم"],
          ["التدريب وإدارة التغيير", "تدريب المستخدمين وتبنّي النظام"],
          ["الإطلاق والدعم", "النشر والاستقرار والدعم المستمر"]
        ]
      },
      ai: {
        name: "تمكين القرار بالذكاء الاصطناعي والبيانات",
        line: "حوّل بيانات أعمالك إلى معرفة. وحوّل المعرفة إلى أفعال.",
        sum: "أطلق الإمكانات الكاملة لبيانات أعمالك من خلال الذكاء الاصطناعي والتحليلات المتقدمة والأتمتة الذكية.",
        kv: [
          ["قرارات أسرع وأفضل", "يتخذ التنفيذيون قراراتهم بناءً على رؤية واحدة موثوقة للأعمال."],
          ["استباق التحديات", "توقعات وإنذارات مبكرة قبل وقوع المشكلات."],
          ["عمليات محسّنة", "يكشف الذكاء الاصطناعي الهدر والتأخير والتكاليف القابلة للخفض."],
          ["تجربة عملاء أفضل", "تفاعل مبني على بيانات العملاء الحقيقية."]
        ],
        paras: [
          "تساعد إيكوتك المؤسسات على تحويل معلومات الأعمال المتفرقة إلى معرفة قابلة للتنفيذ، تمكّن التنفيذيين من اتخاذ قرارات مدروسة واستباق تحديات الأعمال وتحسين الأداء التشغيلي وتقديم تجارب أفضل للعملاء.",
          "ومن خلال الجمع بين بيانات المؤسسة وذكاء الأعمال والتحليلات التنبؤية وحلول الذكاء الاصطناعي والأتمتة الذكية، نساعد الشركات على الانتقال من التقارير التقليدية إلى عمليات استباقية قائمة على البيانات.",
          "ومن أنظمة دعم القرار التنفيذي والتنبؤ الذكي إلى تفاعل العملاء المدعوم بالذكاء الاصطناعي وتحسين العمليات، تمكّن إيكوتك المؤسسات من بناء أعمال أذكى وأسرع استجابة وأكثر جاهزية للمستقبل."
        ],
        close: "مع إيكوتك، لا تكتفِ بفهم ما حدث. استبق ما سيأتي وتصرّف بناءً عليه."
      },
      change: {
        name: "إدارة التغيير وتبنّي المستخدمين",
        sum: "تيسير التحولات الثقافية والتشغيلية بسلاسة لضمان استدامة التحول الرقمي. فالأنظمة تفشل بسبب الأشخاص والعمليات، لا بسبب البرمجيات."
      }
    },

    val: [
      ["وصفي", "ماذا حدث؟", "لوحات معلومات وتقارير", "ذكاء الأعمال"],
      ["تشخيصي", "لماذا حدث؟", "تحليل تفصيلي ومعرفة الأسباب الجذرية", "التحليلات المتقدمة"],
      ["تنبؤي", "ماذا سيحدث؟", "توقعات وإنذارات مبكرة", "التحليلات التنبؤية"],
      ["توجيهي", "ماذا يجب أن نفعل؟", "إجراءات يوصي بها الذكاء الاصطناعي", "الذكاء الاصطناعي والأتمتة الذكية"]
    ],

    ind: [
      {
        n: "التصنيع", line: "من أرض المصنع إلى الإدارة العليا، عملية واحدة متصلة.",
        p: ["تخطيط الإنتاج على جداول البيانات", "التكلفة الحقيقية للوحدة غير معروفة", "توقف الآلات غير المخطط له", "مخزون لا يطابق النظام أبدًا"],
        s: ["تخطيط متطلبات المواد والإنتاج", "قوائم المواد ومسارات التصنيع", "تتبع أرض المصنع ومراقبة الجودة", "صيانة المصانع وتكلفة المنتجات"]
      },
      {
        n: "السلع الاستهلاكية سريعة الحركة", line: "حرّك السلع سريعة الحركة برؤية كاملة.",
        p: ["لا رؤية لمخزون الموزعين", "تسوية مبيعات خطوط التوزيع يدويًا", "عروض ترويجية تجارية دون قياس للعائد", "مخاطر التشغيلات وانتهاء الصلاحية"],
        s: ["التوزيع والبيع المتنقل", "إدارة المستودعات والتشغيلات وتواريخ الصلاحية", "تتبع العروض الترويجية التجارية", "تخطيط الطلب والتحصيل"]
      },
      {
        n: "التجزئة", line: "كل القنوات، مخزون واحد ورؤية واحدة للعميل.",
        p: ["عدم تزامن مخزون المتجر الإلكتروني والفروع", "تنفيذ الطلبات يدويًا", "تكرار المنتجات والعملاء", "إقفال شهري بطيء"],
        s: ["مخزون موحد متعدد القنوات", "أتمتة دورة الطلب حتى التحصيل", "تكامل نقاط البيع والتجارة الإلكترونية", "لوحات أداء الفروع"]
      },
      {
        n: "المقاولات والإنشاءات", line: "تحكّم في كل مشروع وكل تكلفة وكل مقاول.",
        p: ["تكاليف المشروع لا تُعرف إلا بعد انتهائه", "مستخلصات المقاولين على الورق", "مواد المواقع تضيع أو تُطلب مرتين", "معدات متوقفة عن العمل"],
        s: ["تكلفة المشاريع مقابل الميزانية", "مستخلصات المقاولين ومقاولي الباطن", "مشتريات ومخزون المواقع", "إدارة المعدات والأسطول"]
      },
      {
        n: "العقارات", line: "من بيع الوحدة إلى التسليم وما بعده.",
        p: ["تتبع توفر الوحدات على جداول البيانات", "متابعة تحصيل الأقساط عبر الهاتف", "ضياع طلبات التسليم والصيانة بين الفرق"],
        s: ["مخزون الوحدات وتسعيرها", "عقود البيع وجداول الأقساط", "التحصيل والذمم المدينة", "التسليم وإدارة المرافق والمجتمعات"]
      }
    ],

    items: {
      health: {
        n: "فحص صحة العمليات", t: "اكتشاف الأعمال",
        s: "تشخيص سريع لكيفية سير الأعمال فعليًا اليوم، قبل اختيار أي نظام.",
        g: ["مقابلات وجولات ميدانية عبر المبيعات والعمليات والمالية", "خريطة للعمل اليدوي وفجوات البيانات والأنظمة المتداخلة", "خارطة طريق مرتبة حسب الأولوية تتضمن مكاسب سريعة ودراسة جدوى"],
        b: "أي شركة تخطط لنظام ERP جديد أو لاستبدال نظامها أو لإنقاذ نظام لا يحقق النتائج المرجوة."
      },
      selection: {
        n: "اختيار نظام ERP وخارطة الطريق", t: "اكتشاف الأعمال",
        s: "توصية محايدة بالمنصة المناسبة لحجم العميل وقطاعه وميزانيته.",
        g: ["المتطلبات وتحليل الفجوات عبر SAP وDynamics 365 وOdoo وEcoPro", "مقارنة التكلفة الإجمالية للملكية", "خارطة طريق للتطبيق على مراحل"],
        b: "الشركات التي تختار نظامها الأساسي أو تستبدله."
      },
      asis: {
        n: "رسم العمليات الحالية وتوثيقها", t: "إعادة هندسة العمليات · النشاط 1",
        s: "توثيق كيفية سير العمل فعليًا اليوم عبر الفرق ونقاط التسليم والأنظمة.",
        g: ["ورش عمل وجولات مع مالكي العمليات والمستخدمين", "خرائط للعمليات الحالية توضح نقاط التسليم والأنظمة", "خط أساس لأحجام العمل ومدد الإنجاز والمشكلات المعروفة"]
      },
      pain: {
        n: "تحليل نقاط الألم والاختناقات والأسباب الجذرية", t: "إعادة هندسة العمليات · النشاط 2",
        s: "تحديد أين يتعثر العمل أو يتكرر أو يتوقف، ولماذا.",
        g: ["تحديد الاختناقات وحلقات إعادة العمل والتأخير", "تتبع الأسباب الجذرية وراء كل عَرَض", "ترتيب المشكلات حسب أثرها على التكلفة والوقت والمخاطر"]
      },
      tobe: {
        n: "تصميم العمليات المستهدفة وتبسيط سير العمل", t: "إعادة هندسة العمليات · النشاط 3",
        s: "عملية مستهدفة أبسط بخطوات ونقاط تسليم وإدخالات مكررة أقل.",
        g: ["إعادة تصميم سير العمل من البداية إلى النهاية", "إزالة الخطوات والموافقات وإعادة الإدخال غير الضرورية", "عمليات مستهدفة جاهزة للإعداد في نظام ERP"]
      },
      raci: {
        n: "الأدوار والمسؤوليات وملكية العمليات", t: "إعادة هندسة العمليات · النشاط 4",
        s: "مساءلة واضحة عن كل خطوة وكل قرار.",
        g: ["مالك محدد لكل عملية", "مصفوفة RACI لكل عملية", "صلاحيات اتخاذ القرار ومسارات التصعيد"]
      },
      controls: {
        n: "الضوابط والموافقات وإجراءات التشغيل ومستويات الخدمة", t: "إعادة هندسة العمليات · النشاط 5",
        s: "القواعد التي تحافظ على سير العملية الجديدة كما صُممت.",
        g: ["حدود الموافقات ونقاط الرقابة", "إجراءات تشغيل قياسية لكل عملية", "مستويات خدمة متفق عليها بين الفرق"]
      },
      auto: {
        n: "فرص الأتمتة ومقاييس الأداء", t: "إعادة هندسة العمليات · النشاط 6",
        s: "أين نؤتمت، وكيف نقيس مدى تحسّن العملية.",
        g: ["فرص أتمتة مرتبة حسب القيمة والجهد", "مؤشرات أداء للعمليات مع مستهدفاتها", "متابعة الأداء بعد الإطلاق"]
      },
      m1: {
        n: "تقييم البيانات الرئيسية واستكشافها", t: "إدارة البيانات الرئيسية · الخدمة 1",
        s: "فهم الوضع الحالي لبيانات الأعمال.", h: "ما نقوم به",
        g: ["تقييم نضج البيانات الرئيسية", "تحديد مصادر البيانات والأنظمة", "تحليل تكرار البيانات وعدم اتساقها", "تقييم ملكية البيانات", "تقييم جودة البيانات"],
        o: "تقرير تقييم البيانات الرئيسية وتحليل الفجوات"
      },
      m2: {
        n: "توحيد معايير البيانات الرئيسية", t: "إدارة البيانات الرئيسية · الخدمة 2",
        s: "إنشاء هياكل بيانات مشتركة على مستوى المؤسسة.", h: "ما نقوم به",
        g: ["البيانات الرئيسية للعملاء والموردين", "البيانات الرئيسية للمنتجات والمواد", "دليل الحسابات والأبعاد المالية", "البيانات الرئيسية للموظفين والهيكل التنظيمي", "اصطلاحات موحدة للتسمية والترميز", "تصنيف البيانات وتسلسلاتها الهرمية"],
        o: "هيكل موحد للبيانات الرئيسية وقاموس للبيانات"
      },
      m3: {
        n: "تنقية البيانات وإدارة جودتها", t: "إدارة البيانات الرئيسية · الخدمة 3",
        s: "تحسين دقة معلومات الأعمال واكتمالها واتساقها.", h: "ما نقوم به",
        g: ["تحديد السجلات المكررة وإزالتها", "تحديد البيانات غير المكتملة", "التحقق من صحة البيانات ومراجعتها", "فحوص دقة البيانات واتساقها", "إثراء البيانات", "قواعد جودة البيانات ومراقبتها"],
        o: "بيانات رئيسية نظيفة وموثقة وموثوقة"
      },
      m4: {
        n: "حوكمة البيانات وملكيتها", t: "إدارة البيانات الرئيسية · الخدمة 4",
        s: "ترسيخ المساءلة عن بيانات الأعمال.", h: "ما نقوم به",
        g: ["إطار حوكمة البيانات", "ملكية البيانات والإشراف عليها", "سير عمل اعتماد البيانات", "سياسات الوصول إلى البيانات وصلاحياتها", "سياسات وإجراءات حوكمة البيانات", "إدارة دورة حياة البيانات"],
        o: "إطار حوكمة البيانات ونموذج المساءلة"
      },
      m5: {
        n: "تكامل البيانات الرئيسية ومزامنتها", t: "إدارة البيانات الرئيسية · الخدمة 5",
        s: "تحقيق الاتساق عبر تطبيقات الأعمال.", h: "ما نقوم به",
        g: ["مواءمة البيانات الرئيسية في نظام ERP", "مزامنة البيانات بين الأنظمة", "ترحيل البيانات ودمجها", "التكامل بين تطبيقات الأعمال", "بنية مركزية للبيانات الرئيسية", "قواعد تكامل البيانات"],
        o: "بيانات أعمال متكاملة ومتسقة عبر الأنظمة"
      },
      watsonx: {
        t: "منتج شريك من IBM · البيانات والذكاء الاصطناعي",
        s: "منصة IBM للذكاء الاصطناعي والبيانات، تُستخدم لحوكمة البيانات وتشغيل الذكاء الاصطناعي على معلومات العميل الخاصة.",
        hero: { h: ["سخّر الذكاء الاصطناعي للعمل.", "على بياناتك أنت."], sub: "ابنِ ذكاءً اصطناعيًا موثوقًا بمستوى المؤسسات مع IBM watsonx.", body: "من البيانات الخاضعة للحوكمة إلى المساعدات الذكية ونماذج التنبؤ، تساعدك إيكوتك على نشر ذكاء اصطناعي دقيق وقابل للتفسير ومبني على بيانات أعمالك." },
        benH: "لماذا IBM watsonx",
        ben: [
          ["ai", "الذكاء الاصطناعي التوليدي والمساعدات", "مساعدات ذكية تجيب وتصيغ وتتصرف بناءً على معلومات الأعمال."],
          ["chart", "التنبؤ والتوقع", "نماذج تتنبأ بالطلب والمبيعات والمخاطر."],
          ["flow", "أتمتة العمليات", "وكلاء ذكاء اصطناعي يتولون المهام وسير العمل المتكرر."],
          ["link", "أساس بيانات موحد", "جمع البيانات من كل الأنظمة في مستودع واحد خاضع للحوكمة."],
          ["shield", "حوكمة الذكاء الاصطناعي", "تتبع كل نموذج وتفسيره وضبطه لضمان الثقة والامتثال."],
          ["cloud", "نشر هجين", "يعمل على السحابة أو داخل مقر المؤسسة لتلبية متطلبات إقامة البيانات."]
        ],
        h: "النتائج المتوقعة للعميل",
        g: ["إجابات أسرع من بيانات الأعمال", "توقعات أدق للطلب والمبيعات", "عمل يدوي أقل بفضل الأتمتة الذكية", "إنذار مبكر بالمخاطر والاستثناءات", "ذكاء اصطناعي موثوق وقابل للتفسير وخاضع للحوكمة", "خدمة عملاء أفضل عبر المساعدات الذكية", "إنتاجية أعلى للموظفين", "بيانات آمنة ومتوافقة مع المتطلبات", "أساس ذكاء اصطناعي قابل للتوسع لحالات الاستخدام المستقبلية"],
        b: "المؤسسات المستعدة لاستخدام الذكاء الاصطناعي على بيانات مؤسسية خاضعة للحوكمة."
      },
      sap: {
        t: "نظام ERP شريك · الشركات الكبيرة والمتوسطة",
        hero: { h: ["تجاوز أنظمة ERP التقليدية.", "وانمُ مع SAP."], sub: "حدّث أعمالك مع SAP S/4HANA Cloud Public Edition.", body: "من إعادة تصميم العمليات إلى تطبيق نظام ERP السحابي، تساعدك إيكوتك على تبنّي منصة أعمال موحدة وذكية وقابلة للتوسع." },
        ben: [
          ["bolt", "تطبيق أسرع", "أفضل ممارسات القطاع المعدّة مسبقًا ونهج تطبيق موجَّه."],
          ["cloud", "نظام ERP سحابي", "بنية تحتية وتشغيل للنظام تديرهما SAP."],
          ["flow", "عمليات موحدة", "عمليات أعمال متكاملة من البداية إلى النهاية."],
          ["chart", "رؤى لحظية", "رؤية أوضح وقرارات أعمال مدروسة."],
          ["ai", "ذكاء اصطناعي وابتكار مدمجان", "قدرات ذكاء اصطناعي حديثة وابتكار مستمر في المنتج."],
          ["trend", "قابلية التوسع", "أساس مرن يدعم نمو الأعمال."]
        ],
        h: "خدماتنا في SAP",
        g: ["الاستشارات والتقييم لـ SAP S/4HANA Cloud Public Edition", "ورش عمل مواءمة العمليات مع المعايير (Fit-to-Standard)", "تطبيق نظام SAP Cloud ERP", "الإدارة المالية والرقابة", "إدارة المشتريات وسلاسل الإمداد", "إدارة التصنيع والإنتاج", "المبيعات والتوزيع", "ترحيل البيانات وتكامل الأنظمة", "تدريب المستخدمين والإطلاق والدعم بعد التطبيق"],
        b: "الشركات المتوسطة والكبيرة المستعدة للانتقال من أنظمة ERP التقليدية إلى منصة سحابية موحدة."
      },
      d365: {
        t: "نظام ERP وCRM شريك · الشركات المتوسطة",
        s: "أنظمة ERP وCRM تندمج بسلاسة مع Microsoft 365 وAzure.",
        hero: { h: ["اربط مؤسستك.", "وتحكّم في عملياتك."], sub: "حوّل أعمالك مع Microsoft Dynamics 365.", body: "من الإدارة المالية إلى التميز في التصنيع وسلاسل الإمداد، تربط إيكوتك مؤسستك عبر حلول أعمال ذكية ومتكاملة." },
        h: "النتائج المتوقعة للعميل",
        g: ["إدارة مالية وتشغيلية موحدة", "شفافية مالية أعلى وتحكم أفضل في التكاليف", "رؤية أوضح عبر المشتريات وسلاسل الإمداد", "عمليات مخزون ومستودعات محسّنة", "تخطيط أفضل للإنتاج واستغلال الموارد", "رقابة داخلية وحوكمة مالية أقوى", "تقارير إدارية وقرارات أسرع", "تكامل أفضل بين تطبيقات الأعمال", "منصة رقمية قابلة للتوسع تدعم نمو المؤسسة"],
        b: "الشركات المتوسطة المعتمدة على منظومة Microsoft."
      },
      odoo: {
        t: "نظام ERP شريك · الشركات الصغيرة والمتوسطة",
        s: "نظام ERP معياري مرخّص لكل مستخدم ومُعدّ وفق عمليات العميل.",
        hero: { h: ["منصة واحدة.", "لكل تطبيقات أعمالك."], sub: "أدِر أعمالك النامية على Odoo.", body: "من المبيعات والمخزون إلى المحاسبة والتصنيع، تُعدّ إيكوتك نظام Odoo وفق طريقة عمل شركتك، لتبدأ بما تحتاجه وتضيف التطبيقات مع نموك." },
        h: "النتائج المتوقعة للعميل",
        g: ["جميع وظائف الأعمال على منصة واحدة متكاملة", "دورة أسرع من الطلب إلى التحصيل بخطوات يدوية أقل", "مخزون لحظي عبر المستودعات والقنوات", "محاسبة وتقارير دقيقة ومحدّثة", "تكلفة ملكية إجمالية أقل من أنظمة ERP التقليدية", "إضافة التطبيقات وحدة تلو الأخرى مع نمو الأعمال", "سير عمل وموافقات مؤتمتة", "تكامل مع التجارة الإلكترونية والمدفوعات والأسواق الإلكترونية", "تبنٍّ أعلى من المستخدمين بفضل واجهة بسيطة وحديثة"],
        b: "الشركات الصغيرة والمتوسطة والنامية التي تريد نظام ERP مرخّصًا وقابلًا للإعداد."
      },
      ecopro: {
        t: "نظام ERP السحابي من إيكوتك · الشركات الصغيرة والمتوسطة والمتناهية الصغر",
        s: "نظام ERP سحابي مُعدّ مسبقًا، جاهز للتشغيل خلال أسابيع باشتراك شهري.",
        hero: { h: ["ابدأ بذكاء.", "وتوسّع بسرعة."], sub: "أدِر أعمالك على EcoPro، نظام ERP السحابي من إيكوتك.", body: "مُعدّ مسبقًا للشركات الصغيرة والمتوسطة والنامية، يجمع EcoPro المبيعات والمخزون والمحاسبة والموارد البشرية ومحادثات العملاء في منصة واحدة، جاهزة للعمل خلال أسابيع باشتراك شهري بسيط." },
        h: "النتائج المتوقعة للعميل",
        g: ["نظام ERP متكامل يعمل خلال أسابيع لا أشهر", "اشتراك شهري متوقع دون رسوم ترخيص كبيرة مقدمًا", "المبيعات والمخزون والمشتريات والمحاسبة في نظام واحد", "إدارة محادثات العملاء عبر نظام CRM مدمج وواتساب", "رؤية لحظية للمخزون والنقد والمبيعات", "عمل يدوي أقل وأخطاء أقل في جداول البيانات", "عمليات جاهزة مبنية على أفضل ممارسات الأعمال", "دعم وتدريب محلي من إيكوتك", "مسار ترقية واضح مع نمو الأعمال"],
        b: "الشركات الصغيرة والمتوسطة والمتناهية الصغر التي تحتاج نظام ERP متكاملًا بسرعة، دون رسوم ترخيص كبيرة مقدمًا."
      },
      maximo: {
        t: "منتج شريك من IBM · إدارة الأصول للشركات الكبيرة والمتوسطة",
        s: "إدارة أصول مؤسسية للصيانة والمعدات والمرافق.",
        hero: { h: ["احمِ أصولك.", "وارفع جاهزيتها إلى أقصى حد."], sub: "أدِر كل أصل من أصولك مع IBM Maximo.", body: "من الصيانة الوقائية إلى تخطيط دورة حياة الأصول، تساعد إيكوتك الشركات كثيفة الأصول على تقليل التوقف وإطالة عمر الأصول والتحكم في تكاليف الصيانة." },
        benH: "لماذا IBM Maximo",
        ben: [
          ["gear", "إدارة الأصول المؤسسية", "نظام واحد لكل أصل وموقع وسجل صيانة."],
          ["ai", "الصيانة التنبؤية", "الذكاء الاصطناعي وبيانات المستشعرات تنبّه إلى الأعطال المحتملة قبل وقوعها."],
          ["pulse", "مراقبة صحة الأصول", "حالة لحظية ومؤشرات صحة للأصول الحيوية."],
          ["mobile", "فرق ميدانية متنقلة", "يستلم الفنيون أوامر العمل ويحدّثونها ويغلقونها عبر الجوال."],
          ["link", "يعمل مع SAP ونظام ERP لديك", "يتكامل مع SAP وأنظمة ERP الأخرى للمالية والمشتريات وقطع الغيار."],
          ["shield", "السلامة والامتثال", "تتبع التصاريح والفحوصات والامتثال التنظيمي في مكان واحد."]
        ],
        h: "النتائج المتوقعة للعميل",
        g: ["تقليل التوقف غير المخطط له", "عمر أطول للأصول وعائد أفضل عليها", "صيانة وقائية وتنبؤية مخطط لها", "تكاليف أقل للصيانة وقطع الغيار", "سجل كامل للأصول ورؤية لتكلفة دورة حياتها", "تنفيذ أسرع لأوامر العمل وجدولة الفنيين", "امتثال أفضل لمعايير السلامة والمتطلبات التنظيمية", "مخزون محسّن لقطع الغيار", "ربط الصيانة بالمالية والمشتريات في نظام ERP"],
        b: "الشركات الكبيرة والمتوسطة ذات الأصول الحيوية: المصانع، والمقاولون أصحاب المعدات الثقيلة، وشركات المرافق، ومشغلو العقارات."
      },
      cognos: {
        t: "منتج شريك من IBM · التحليلات",
        s: "تقارير ولوحات معلومات مؤسسية تجمع البيانات من كل الأنظمة.",
        hero: { h: ["شاهد أعمالك بالكامل.", "وقرّر بثقة."], sub: "حوّل بيانات مؤسستك إلى رؤى مع IBM Cognos Analytics.", body: "من لوحات معلومات مجلس الإدارة إلى التقارير التشغيلية الخاضعة للحوكمة، تجمع إيكوتك البيانات من كل الأنظمة في رؤية واحدة موثوقة للأداء." },
        benH: "لماذا IBM Cognos Analytics",
        ben: [
          ["chart", "لوحات معلومات مؤسسية", "لوحات تفاعلية للتنفيذيين ولكل إدارة."],
          ["flow", "تقارير خاضعة للحوكمة", "تقارير معتمدة بنسخة واحدة من الحقيقة."],
          ["ai", "رؤى مدعومة بالذكاء الاصطناعي", "أسئلة بلغة طبيعية واكتشاف تلقائي للأنماط."],
          ["link", "يتصل بكل المصادر", "يجمع البيانات من SAP وأنظمة ERP الأخرى وقواعد البيانات وجداول البيانات."],
          ["trend", "تنبؤ مدمج", "تنبؤ بالسلاسل الزمنية لمعرفة اتجاه المؤشرات."],
          ["shield", "الأمان والتحكم", "وصول قائم على الأدوار إلى البيانات الحساسة."]
        ],
        h: "النتائج المتوقعة للعميل",
        g: ["نسخة واحدة موثوقة لأداء الأعمال", "إقفال شهري وتقارير إدارية أسرع", "وقت أقل في إعداد التقارير على Excel", "رؤية لحظية لمؤشرات الأداء عبر الإدارات", "اكتشاف أبكر للاتجاهات والاستثناءات", "معايير تقارير متسقة وخاضعة للحوكمة", "قرارات أفضل على المستويين التنفيذي والتشغيلي", "اعتماد أقل على تقنية المعلومات في إعداد التقارير", "منصة تحليلات قابلة للتوسع تدعم نمو المؤسسة"],
        b: "الشركات التي تتوزع بياناتها على عدة أنظمة."
      },
      powerbi: {
        t: "منتج من Microsoft · ذكاء الأعمال",
        s: "ذكاء أعمال بالخدمة الذاتية يحوّل البيانات من كل الأنظمة إلى لوحات معلومات وتقارير تفاعلية.",
        hero: { h: ["بياناتك.", "رؤى للجميع."], sub: "قدّم التحليلات بالخدمة الذاتية لكل فريق مع Microsoft Power BI.", body: "من بطاقات الأداء التنفيذية إلى لوحات معلومات الإدارات، تربط إيكوتك منصة Power BI بأنظمة ERP وCRM وأنظمة أعمالك، ليرى كل فريق الأرقام التي تهمه." },
        benH: "لماذا Microsoft Power BI",
        ben: [
          ["chart", "لوحات معلومات تفاعلية", "لوحات مرئية قابلة للتعمق تُبنى في أيام لا أشهر."],
          ["mobile", "تقارير بالخدمة الذاتية", "يبني مستخدمو الأعمال تقاريرهم ويستكشفونها بأنفسهم."],
          ["link", "يتصل بكل شيء", "موصلات لأنظمة ERP وCRM وExcel وبيانات السحابة."],
          ["ai", "رؤى الذكاء الاصطناعي وCopilot", "أسئلة بلغة طبيعية تُجاب فورًا بعروض مرئية."],
          ["cloud", "التكامل مع Microsoft 365", "مشاركة لوحات المعلومات في Teams وSharePoint وExcel."],
          ["trend", "مراقبة لحظية", "لوحات معلومات وتنبيهات مباشرة على المؤشرات الرئيسية."]
        ],
        h: "النتائج المتوقعة للعميل",
        g: ["وصول أسرع إلى رؤى الأعمال", "تقارير بالخدمة الذاتية لكل إدارة", "تقارير يدوية أقل على Excel", "مراقبة لحظية لمؤشرات الأداء مع تنبيهات", "نسخة واحدة من الحقيقة عبر الفرق", "تعاون أفضل عبر Microsoft 365", "ثقافة قائمة على البيانات في أنحاء المؤسسة", "تكلفة أقل لذكاء الأعمال", "تحليلات تتوسع مع نمو الأعمال"],
        b: "الشركات التي تستخدم Microsoft 365 أو Dynamics 365 وتريد تقارير سريعة بالخدمة الذاتية."
      },
      adoption: {
        n: "برنامج التغيير والتبنّي", t: "إدارة التغيير",
        s: "ضمان استخدام الموظفين للنظام الجديد بالطريقة التي صُمم بها.",
        g: ["تحليل أصحاب المصلحة والأثر", "خطة تواصل وسفراء للتغيير", "متابعة التبنّي بعد الإطلاق"],
        b: "كل عملية تحول، إذ يعمل بالتوازي مع جميع الخدمات الأخرى."
      },
      training: {
        n: "التدريب والتمكين", t: "إدارة التغيير",
        s: "تدريب حسب الأدوار ليعرف كل مستخدم دوره في العملية.",
        g: ["خطط ومواد تدريب حسب الأدوار", "برامج للمستخدمين الرئيسيين وتدريب المدربين", "أدلة عمل لكل إدارة"],
        b: "عمليات الإطلاق على أي منصة."
      },
      run: {
        n: "الخدمات المُدارة", t: "التشغيل والتحسين",
        s: "دعم طويل الأمد يحافظ على عمل النظام ويحسّنه باستمرار.",
        g: ["دعم التطبيقات بأوقات استجابة متفق عليها", "الترقيات والتحسينات والوحدات الجديدة", "عقد شهري وتجديد التراخيص"],
        b: "العملاء بعد الإطلاق على أي منصة."
      }
    }
  }
};
