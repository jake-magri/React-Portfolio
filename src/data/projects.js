// Public summaries only. No client code, patient data, or internal architecture is included.
export const projects = [
  {
    "slug": "reporting-assistant",
    "title": "Natural-Language Reporting",
    "category": "Professional work · ImagineSoftware",
    "summary": "Mapped healthcare reporting requirements across 11 business domains and 300+ fields and developed a natural-language reporting MVP.",
    "stack": "C# / .NET, SQL Server, T-SQL, SSAS, WinUI, OpenAI APIs, RDP, Azure DevOps Wiki, Confluence",
    "problem": "Business questions need to map to the right metrics, filters, and reporting context before a result can be useful.",
    "contribution": [
      "Conducted stakeholder discovery meetings, established functional reporting requirements and presented prototypes to the CEO.",
      "Translated business requirements into technical requirements, implementation plans and milestones; maintained dashboards and Gantt charts for leadership.",
      "Mapped reporting requirements across 11 business domains and 300+ fields and developed a C#/.NET WinUI reporting MVP with OpenAI APIs and T-SQL.",
      "Worked with DBAs to evaluate SSAS production feasibility using RDP and server environments; identified architectural limitations requiring redesign.",
      "Tested 79 RCM business questions across four formal rounds against stored procedures and reference reports; investigated joins, filters, dates, aggregations and unsupported relationships.",
      "Discussed technical options with overseas data engineering and data science contractors and documented the proposed data lake approach and handoff in Azure DevOps Wiki and Confluence."
    ],
    "validation": "The important checks are whether the interpreted question, selected data, and returned result agree. Ambiguous requests need clarification and test cases.",
    "boundary": "Reporting MVP pending further QA and stakeholder testing. Internal code and client data are not published; no production rollout or universal query accuracy is claimed."
  },
  {
    "slug": "patient-billing-estimation",
    "title": "Patient Billing Estimation",
    "category": "Professional work · ImagineSoftware",
    "summary": "Helped define a patient billing-estimation workflow combining insurance eligibility, payer fee schedules, procedure codes and business rules.",
    "stack": "Healthcare revenue cycle management, requirements analysis, business rules, insurance eligibility",
    "problem": "A patient estimate depends on the interaction of insurance eligibility, applicable fees, procedures and business rules.",
    "contribution": [
      "Helped define the workflow and the business information needed for explainable estimates.",
      "Considered how eligibility data, fee schedules, procedure codes and business rules could be combined."
    ],
    "validation": "Estimates would need verification against applicable coverage and pricing rules, with clear communication of uncertainty.",
    "boundary": "Workflow definition contribution, not a claim of a deployed estimation system or guaranteed patient costs."
  },
  {
    "slug": "document-processing",
    "title": "Healthcare Document Processing",
    "category": "Professional work · ImagineSoftware",
    "summary": "Developed OCR workflows using AWS Textract and OpenAI for medical charge and demographic forms.",
    "stack": "Python, AWS Lambda, AWS Textract, OpenAI APIs, OCR, structured data extraction",
    "problem": "Billing documents vary in structure and quality, making reliable extraction and review difficult.",
    "contribution": [
      "Developed Python OCR workflows deployed through AWS Lambda using Textract and OpenAI APIs to extract data from variable-layout medical charge and demographic forms, including handwriting and checkboxes.",
      "Supported a human-in-the-loop SaaS data intake workflow associated with a $60K upfront sale and recurring processing revenue."
    ],
    "validation": "Extracted values need comparison with source documents and review of missing or uncertain fields before downstream use.",
    "boundary": "A public summary of my contribution. No patient data, proprietary implementation, compliance certification or unattended production reliability is claimed."
  },
  {
    "slug": "knowledge-retrieval",
    "title": "Enterprise Knowledge Retrieval",
    "category": "Professional work · ImagineSoftware",
    "summary": "Built an AWS document processing pipeline to prepare enterprise documentation for retrieval and synchronize an OpenAI vector store.",
    "stack": "AWS Lambda, S3, EventBridge, API Gateway, IAM coordination, OpenAI APIs",
    "problem": "Useful organizational knowledge is difficult to access when it is distributed across documentation and systems.",
    "contribution": [
      "Built a scheduled AWS Lambda, S3 and EventBridge pipeline to synchronize documentation with an OpenAI vector store; implemented JSON workflows through API Gateway and coordinated IAM access with cloud administrators. Supported source-grounded chatbot responses and hyperlinked references."
    ],
    "validation": "Answers should be checked against their source material. Retrieval quality, missing context, and uncertain answers remain important test cases.",
    "boundary": "Public summary of a technical contribution. Internal sources, code, and architecture are private."
  },
  {
    "slug": "release-coordination",
    "title": "Enterprise Release Coordination",
    "category": "Professional work · Brooksource at Ally Financial",
    "summary": "Supported Digital and Storefront release cycles, change management and Mobile release process onboarding across an enterprise engineering organization.",
    "stack": "ServiceNow, Jira, JQL, Confluence, GitLab CI/CD, AWS, LaunchDarkly",
    "problem": "Enterprise release processes need clear visibility into release tickets and linked change requests.",
    "contribution": [
      "Reviewed weekly Digital Sprint Release tickets and linked changes across three Jira dashboards for a process involving 15+ engineering teams.",
      "Prepared alternating biweekly Digital and Storefront release documentation, facilitated scope reviews and release calls, and coordinated change management approvals.",
      "Created and tracked ServiceNow change requests and maintained release procedures in Confluence.",
      "Configured application secrets and supported controlled production deployments using GitLab CI/CD, AWS and LaunchDarkly feature flags.",
      "Prepared weekly and biweekly executive release activity summaries and used JQL to investigate historical tickets and verify closure with owners.",
      "Mapped legacy workflows and team structures, created Jira dashboards and facilitated Mobile engineering team onboarding into release management."
    ],
    "validation": "Reviewed release records and linked changes, followed up on action items, and communicated issues to relevant stakeholders.",
    "boundary": "Supported release coordination and process improvements; did not own engineering teams or overall delivery outcomes."
  },
  {
    "slug": "sap-erp-test-automation",
    "title": "SAP ERP Test Automation",
    "category": "Professional work · Domtar",
    "summary": "Facilitated automated SAP ERP testing using Tricentis Tosca.",
    "stack": "SAP ERP, Tricentis Tosca",
    "problem": "Enterprise changes require repeatable validation of workflows and communication of defects before release.",
    "contribution": [
      "Facilitated automated SAP ERP testing using Tricentis Tosca; reviewed test results, investigated failures and documented defects."
    ],
    "validation": "Reviewed test results, investigated failures and documented defects.",
    "boundary": "Internship contribution to enterprise testing, not ownership of release quality or team performance metrics."
  },
  {
    "slug": "insurance-company-database",
    "title": "Insurance Company Database",
    "category": "Academic project · UNC Charlotte",
    "summary": "Led a five-person team designing a relational insurance database covering 15 entities.",
    "stack": "Microsoft Access, SQL, relational database design, reports and forms",
    "problem": "An insurance business needs structured relationships between operational records and useful ways to query and report on them.",
    "contribution": [
      "Led a five-person academic team designing a Microsoft Access relational database covering 15 entities.",
      "Developed five SQL queries, five reports and five forms."
    ],
    "validation": "The schema, queries, reports and forms demonstrated relational modeling and business information access.",
    "boundary": "Academic project; no production deployment or customer adoption is claimed."
  },
  {
    "slug": "outreachflow",
    "title": "OutreachFlow",
    "category": "Portfolio project · Business applications",
    "summary": "Independent application for prospect research, lead management and reviewed outreach.",
    "stack": "C# / .NET 10, Blazor, ASP.NET Core Identity, EF Core, SQLite",
    "problem": "Prospect research and follow-up can involve repetitive work. The application is designed to organize leads while preserving human review before outreach.",
    "contribution": [
      "Implemented authenticated access, workspace data isolation, and prospect management workflows.",
      "Integrated Tavily Search and Gmail APIs for research and reviewed outreach.",
      "Implemented Playwright browser tests and GitHub Actions CI."
    ],
    "validation": "Browser tests and CI support regression checks; workspace isolation and approval workflows are important verification points.",
    "boundary": "Independent portfolio project; no external customer adoption, production impact metric or Azure deployment is claimed."
  },
  {
    "slug": "volt-underground",
    "title": "Volt Underground",
    "category": "Portfolio project · Web development",
    "image": "/images/volt-underground.png",
    "summary": "An e-commerce web application demonstrating a product catalog, shopping cart, and checkout workflow.",
    "stack": "React, TypeScript, MongoDB, Apollo GraphQL, Cypress",
    "problem": "An online store needs a coherent path from browsing products to reviewing a cart and checking out.",
    "contribution": [
      "Built web application features using React and TypeScript.",
      "Worked with a GraphQL API and MongoDB-backed application data.",
      "Used Cypress to exercise application behavior."
    ],
    "validation": "Key behaviors include cart updates, navigation, and checkout interactions. A portfolio project is not evidence of a live commercial payment operation.",
    "boundary": "Portfolio work demonstrating web application skills. The image is a project screenshot; it is not a claim of commercial customer adoption."
  },
  {
    "slug": "hi-pub",
    "title": "HiPub",
    "category": "Portfolio project · Web development",
    "image": "/images/hi-pub.png",
    "summary": "A web application exploring conversational recommendations and location-based discovery.",
    "stack": "JavaScript, LangChain.js, OpenAI API, Google Places, PostgreSQL, JWT",
    "problem": "A recommendation experience needs to connect conversational input with useful location data.",
    "contribution": [
      "Integrated AI and location services in a web application.",
      "Worked with PostgreSQL application data and JWT authentication.",
      "Explored conversational interactions as a way to discover places."
    ],
    "validation": "Useful checks include API error handling, authentication behavior, and whether returned place information matches user intent.",
    "boundary": "Portfolio work. External API availability and generated recommendations require independent validation."
  },
  {
    "slug": "ai-receptionist",
    "title": "AI Receptionist Workflow",
    "category": "Concept · Workflow exploration",
    "summary": "A concept for capturing routine inquiries and routing follow-up to a person.",
    "stack": "Conversation design, API integration concepts",
    "problem": "Routine inquiries need consistent capture, clear ownership, and a reliable handoff.",
    "contribution": [
      "Explored the steps from an incoming inquiry to a structured follow-up.",
      "Outlined where human confirmation and escalation would be needed."
    ],
    "validation": "Before deployment, the concept would need tests for consent, incorrect details, failed integrations, and escalation.",
    "boundary": "A concept, not a deployed customer system. No production outcomes or customer adoption are claimed."
  }
];
