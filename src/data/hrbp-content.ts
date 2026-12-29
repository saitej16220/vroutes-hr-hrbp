export interface ServiceArea {
  id: string;
  number: string;
  title: string;
  shortSummary: string;
  description: string;
  bullets: string[];
  iconName:
    | "briefcase"
    | "sitemap"
    | "trending"
    | "users"
    | "award"
    | "heartHandshake"
    | "refresh"
    | "barChart";
  relatedLink?: {
    prefixText: string;
    label: string;
    suffixText: string;
    href: string;
  };
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  client: string;
  industry: string;
  businessPresence: string;
  engagementPeriodLabel: string;
  engagementPeriodValue: string;
  understandingTitle: string;
  understandingParagraphs: string[];
  approachTitle: string;
  approachIntro: string[];
  approachBullets: string[];
  approachNote?: string;
  followUpTitle: string;
  followUpParagraphs: string[];
  followUpBullets?: string[];
  outcomeTitle: string;
  outcomeParagraphs: string[];
  largerImpact: string;
}

export const HRBP_WHEN_NEEDED = [
  {
    title: "Your business is growing, but your organisation structure is not keeping pace.",
    description:
      "Teams are expanding, responsibilities are overlapping and reporting relationships need attention. HRBP support can help review structures, define roles and align workforce requirements with business priorities.",
  },
  {
    title: "Managers are struggling to manage people and performance.",
    description:
      "Performance conversations, accountability, employee issues and team development need stronger management support. An HRBP can guide managers and help establish consistent people management practices.",
  },
  {
    title: "Management lacks visibility into workforce challenges.",
    description:
      "Decisions about manpower, productivity, attrition and employee performance are being made without sufficient workforce insights. An HRBP can help bring relevant information and recommendations into management discussions.",
  },
  {
    title: "The organisation depends heavily on a few key employees.",
    description:
      "Critical roles, succession readiness and talent development have not received sufficient attention. An HRBP can help identify key talent, assess development needs and support succession planning.",
  },
  {
    title: "The business is going through organisational changes.",
    description:
      "Expansion, restructuring, new leadership or changing business priorities require people-related planning. An HRBP can help management assess the workforce implications and support the transition.",
  },
  {
    title: "Your HR team needs stronger strategic support.",
    description:
      "The internal HR team is managing operations but needs experienced support for leadership advisory, workforce planning, talent management and organisational development.",
  },
];

export const HRBP_SERVICE_AREAS: ServiceArea[] = [
  {
    id: "workforce-planning",
    number: "01",
    title: "1. Business and Workforce Planning",
    shortSummary:
      "Align workforce requirements with business priorities and growth plans.",
    description:
      "Understanding business priorities and translating them into workforce requirements.",
    iconName: "briefcase",
    bullets: [
      "Understand business goals, operating priorities and workforce challenges.",
      "Support manpower planning and resource requirement assessments.",
      "Review workforce capacity, skill requirements and resource allocation.",
      "Identify gaps between current workforce capabilities and business needs.",
      "Support workforce budgeting and hiring prioritisation.",
      "Review workforce costs, salary budgets and manpower-related expenditure.",
      "Provide management with workforce-related observations and recommendations.",
      "Support planning for business expansion, new functions and additional teams.",
    ],
  },
  {
    id: "organisation-effectiveness",
    number: "02",
    title: "2. Organisation Effectiveness and Structure",
    shortSummary:
      "Improve structures, roles, responsibilities and organisational capability.",
    description:
      "Helping organisations establish clarity in roles, responsibilities and reporting relationships.",
    iconName: "sitemap",
    bullets: [
      "Review organisational structures and reporting arrangements.",
      "Identify overlapping responsibilities and gaps in role ownership.",
      "Support job role definition and responsibility mapping.",
      "Review management layers, reporting levels and team structures.",
      "Assess span of control and management responsibilities.",
      "Support organisation design and restructuring initiatives.",
      "Improve role clarity, accountability and coordination across departments.",
      "Identify organisational gaps that may affect business performance.",
    ],
    relatedLink: {
      prefixText:
        "Where changes to reporting relationships, role responsibilities or organisational levels are required, we can support the process through ",
      label: "Organisation Design and Career Architecture",
      suffixText: ".",
      href: "#",
    },
  },
  {
    id: "performance-management",
    number: "03",
    title: "3. Performance Management and Workforce Productivity",
    shortSummary:
      "Strengthen performance frameworks and workforce productivity.",
    description:
      "Helping management establish performance expectations and improve how teams work.",
    iconName: "trending",
    bullets: [
      "Develop and review performance management frameworks.",
      "Align individual goals with departmental and business priorities.",
      "Support KRA, KPI and goal-setting processes.",
      "Facilitate performance reviews and management discussions.",
      "Identify recurring performance gaps and improvement requirements.",
      "Support performance improvement plans and follow-up.",
      "Review workload distribution, workforce utilisation and productivity concerns.",
      "Help managers establish performance expectations and accountability.",
      "Support compensation and performance review alignment.",
      "Identify opportunities to improve workforce effectiveness.",
    ],
    relatedLink: {
      prefixText:
        "Where organisations need to establish or improve their performance framework, our HRBP team can work alongside managers and leadership. We also provide dedicated ",
      label: "Performance Management Consulting",
      suffixText: " support for organisations requiring a more structured approach.",
      href: "#",
    },
  },
  {
    id: "leadership-advisory",
    number: "04",
    title: "4. Leadership and Manager Advisory",
    shortSummary:
      "Help managers handle people matters and make informed decisions.",
    description:
      "Supporting managers in handling people-related responsibilities and developing their management capabilities.",
    iconName: "users",
    bullets: [
      "Advise managers on employee performance and people-related matters.",
      "Support managers in conducting feedback and performance conversations.",
      "Guide managers on employee concerns, conflict and workplace issues.",
      "Help managers address team effectiveness and accountability.",
      "Support leadership development and people management capability.",
      "Provide guidance on handling difficult employee situations and organisational challenges.",
      "Help managers improve communication, delegation and team management.",
      "Support leadership teams in understanding the people implications of business decisions.",
    ],
    relatedLink: {
      prefixText:
        "For organisations seeking senior executive HR leadership alongside manager advisory, explore our ",
      label: "Virtual CHRO and Strategic HR Advisory",
      suffixText: " services.",
      href: "#",
    },
  },
  {
    id: "talent-management",
    number: "05",
    title: "5. Talent Management and Succession Planning",
    shortSummary:
      "Identify critical talent, development needs and succession risks.",
    description:
      "Helping businesses identify, develop and retain the people they depend on.",
    iconName: "award",
    bullets: [
      "Facilitate talent reviews and performance-potential assessments.",
      "Support talent calibration discussions across departments.",
      "Identify critical roles and key talent.",
      "Support succession planning for important positions.",
      "Identify employee development and capability-building requirements.",
      "Review internal career progression and growth opportunities.",
      "Support retention planning for critical employees.",
      "Identify leadership development needs and succession readiness.",
      "Help management assess talent risks and dependency on key employees.",
    ],
    relatedLink: {
      prefixText:
        "When workforce and succession plans identify external capability gaps, our ",
      label: "Hiring and Talent Acquisition Services",
      suffixText: " can support structured recruitment.",
      href: "#",
    },
  },
  {
    id: "employee-relations",
    number: "06",
    title: "6. Employee Relations, Engagement and Retention",
    shortSummary:
      "Address employee concerns, engagement and workforce stability.",
    description:
      "Helping management understand employee concerns and maintain a healthy working environment.",
    iconName: "heartHandshake",
    bullets: [
      "Support employee relations and grievance management.",
      "Conduct employee discussions and structured feedback sessions.",
      "Review employee engagement and workplace concerns.",
      "Analyse attrition trends and exit feedback.",
      "Identify recurring employee issues and potential retention risks.",
      "Recommend suitable engagement and retention interventions.",
      "Support managers in addressing behavioural and workplace concerns.",
      "Review the employee experience across different stages of the employee lifecycle.",
      "Help management identify factors affecting employee satisfaction and workforce stability.",
    ],
    relatedLink: {
      prefixText:
        "Consistent workplace practices are reinforced through clear guidelines and ",
      label: "HR Policy Development and Consulting",
      suffixText: ".",
      href: "#",
    },
  },
  {
    id: "change-management",
    number: "07",
    title: "7. Change Management and Organisational Development",
    shortSummary:
      "Support restructuring, organisational changes and transformation.",
    description:
      "Supporting people and teams through business and organisational changes.",
    iconName: "refresh",
    bullets: [
      "Support organisational restructuring and workforce realignment.",
      "Assist with change communication and employee transition planning.",
      "Support team integration during business expansion or restructuring.",
      "Help management assess people-related implications of business changes.",
      "Support organisational development initiatives.",
      "Monitor employee and manager concerns during transitions.",
      "Help define responsibilities and communication arrangements during organisational changes.",
      "Support HR integration and people-related planning during business transitions and acquisitions, where applicable.",
    ],
    relatedLink: {
      prefixText:
        "For complex transitions, our team also delivers dedicated ",
      label: "Organisation Restructuring",
      suffixText: " support.",
      href: "#",
    },
  },
  {
    id: "hr-analytics",
    number: "08",
    title: "8. HR Analytics, Governance and Management Insights",
    shortSummary:
      "Use workforce information to support management decisions and HR governance.",
    description:
      "Helping management make better-informed people decisions through structured information and regular reviews.",
    iconName: "barChart",
    bullets: [
      "Prepare and review HR dashboards and management reports.",
      "Analyse headcount, attrition, attendance and workforce trends.",
      "Review performance, engagement and talent-related information.",
      "Identify recurring people-related concerns and organisational gaps.",
      "Establish HR review mechanisms and action tracking.",
      "Present workforce observations and recommendations to management.",
      "Support periodic HR strategy and business reviews.",
      "Review HR responsibilities, processes and governance arrangements.",
      "Identify opportunities to improve HR function effectiveness and service delivery.",
    ],
    relatedLink: {
      prefixText:
        "Stronger HR governance also aligns with statutory readiness and ",
      label: "HR Compliance Services",
      suffixText: ".",
      href: "#",
    },
  },
];

export const ADDITIONAL_ADVISORY_AREAS = [
  {
    title: "Compensation Strategy and Pay Structure",
    description:
      "Support management in reviewing salary structures, compensation practices, internal pay alignment, salary revisions and compensation-related decisions.",
  },
  {
    title: "Workforce Cost and Budget Planning",
    description:
      "Review manpower costs, workforce budgets, resource requirements and salary expenditure to support informed workforce planning.",
  },
  {
    title: "Organisational Health Assessment",
    description:
      "Review leadership effectiveness, communication, accountability, organisational culture and workforce-related challenges to identify areas requiring management attention.",
  },
  {
    title: "HR Function Assessment and Transformation",
    description:
      "Assess the existing HR function, identify gaps in processes and responsibilities, and develop an improvement roadmap to strengthen HR practices and service delivery.",
  },
  {
    title: "Critical Role and Talent Risk Assessment",
    description:
      "Identify positions where employee departure, skill shortages or leadership gaps could affect business continuity and recommend suitable development and succession measures.",
  },
  {
    title: "People Due Diligence and Integration Support",
    description:
      "Support agreed workforce and HR reviews during acquisitions, mergers, business integration and other organisational changes.",
  },
];

export const BUSINESS_VALUE_PILLARS = [
  {
    title: "Better Workforce Alignment",
    description:
      "A clearer understanding of workforce requirements, skills, resource gaps and hiring priorities.",
  },
  {
    title: "Stronger Management Effectiveness",
    description:
      "Managers who are better equipped to handle performance, employee concerns, team development and people-related responsibilities.",
  },
  {
    title: "Improved Performance and Accountability",
    description:
      "Clearer goals, more consistent performance discussions and better follow-through on improvement actions.",
  },
  {
    title: "Stronger Talent Continuity",
    description:
      "Better visibility into critical roles, employee potential, development needs and succession requirements.",
  },
  {
    title: "Greater Organisational Clarity",
    description:
      "Improved role definition, reporting relationships, accountability and coordination across teams.",
  },
  {
    title: "More Informed People Decisions",
    description:
      "Management insights that help leaders understand workforce trends, employee concerns and organisational risks before making important decisions.",
  },
  {
    title: "Better Workforce Cost Visibility",
    description:
      "A clearer understanding of manpower requirements, workforce expenditure and resource allocation to support business planning.",
  },
];

export const KEY_DELIVERABLES = [
  "Workforce planning and manpower insights.",
  "Organisation structure and role effectiveness reviews.",
  "Performance management frameworks and review reports.",
  "Talent review and succession planning inputs.",
  "Employee engagement and attrition analysis.",
  "Manager advisory and development action plans.",
  "People-related risk assessments and recommendations.",
  "HRBP dashboards and periodic leadership reports.",
  "Workforce cost and resource planning inputs.",
  "Organisational health and HR function assessment findings.",
  "Action plans for organisational and workforce improvement.",
];

export const BUSINESS_SITUATIONS_TABLE = [
  {
    situation: "Rapid workforce expansion",
    support:
      "Workforce planning, organisation structure, hiring priorities and management capability.",
  },
  {
    situation: "High or unexpected attrition",
    support:
      "Attrition analysis, employee feedback, retention recommendations and management interventions.",
  },
  {
    situation: "Poor performance across teams",
    support:
      "Performance diagnosis, goal alignment, manager discussions and improvement plans.",
  },
  {
    situation: "Lack of role clarity",
    support:
      "Job responsibilities, reporting structures, accountability and organisation design.",
  },
  {
    situation: "Leadership and management gaps",
    support:
      "Manager advisory, leadership development and succession planning.",
  },
  {
    situation: "Increasing employee costs",
    support:
      "Workforce cost reviews, resource planning and compensation structure analysis.",
  },
  {
    situation: "HR function not delivering expected value",
    support:
      "HR function assessment, process improvement and HR transformation roadmap.",
  },
  {
    situation: "Business restructuring or expansion",
    support:
      "Workforce impact assessment, change management and organisational transition support.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "Step 1",
    title: "Step 1 – Understand the Business and Its Priorities",
    description:
      "We interact with business leaders and relevant stakeholders to understand the business model, organisational goals, workforce structure, current challenges and expectations from the HRBP function.",
  },
  {
    step: "Step 2",
    title: "Step 2 – Assess the Existing Workforce and HR Practices",
    description:
      "We review relevant HR processes, workforce information, performance practices, organisational structure and people-related concerns to identify gaps and improvement areas.",
  },
  {
    step: "Step 3",
    title: "Step 3 – Define the HRBP Scope and Action Plan",
    description:
      "Based on the assessment, we establish priorities, responsibilities, deliverables, review mechanisms and the level of HRBP support required.",
  },
  {
    step: "Step 4",
    title: "Step 4 – Work Alongside Leaders and Managers",
    description:
      "Our HR Business Partner works with management and department heads on agreed priorities, provides guidance, facilitates people-related interventions and supports implementation.",
  },
  {
    step: "Step 5",
    title: "Step 5 – Review Progress and Recommend Improvements",
    description:
      "We periodically review progress, discuss workforce insights, track agreed actions and recommend changes based on business requirements and emerging organisational needs.",
  },
];

export const WORKING_QUADRANTS = [
  {
    title: "Leadership Engagement",
    bullets: [
      "Understand business priorities and workforce challenges.",
      "Discuss critical people-related decisions.",
      "Review organisation structure and workforce requirements.",
      "Present recommendations and action plans.",
    ],
  },
  {
    title: "Department and Manager Engagement",
    bullets: [
      "Discuss team performance and workforce requirements.",
      "Support managers with employee and performance matters.",
      "Identify team-level concerns and development needs.",
      "Review accountability and role clarity.",
    ],
  },
  {
    title: "Employee Engagement",
    bullets: [
      "Conduct structured employee discussions.",
      "Understand workplace concerns and feedback.",
      "Identify engagement and retention issues.",
      "Facilitate appropriate follow-up with management.",
    ],
  },
  {
    title: "HR and Workforce Reviews",
    bullets: [
      "Review people metrics and workforce trends.",
      "Monitor performance and talent initiatives.",
      "Track agreed actions.",
      "Share observations and recommendations.",
    ],
  },
];

export const GOVERNANCE_ITEMS = [
  "Periodic discussions with department heads and managers.",
  "Monthly workforce and HRBP reviews.",
  "Performance and talent review discussions.",
  "Review of employee relations and retention matters.",
  "Quarterly leadership discussions and recommendations.",
  "Tracking of agreed people and organisational action plans.",
];

export const PRE_RECOMMENDATION_REVIEW = [
  "Business model and growth priorities.",
  "Organisation structure and reporting relationships.",
  "Employee strength and workforce composition.",
  "Existing HR team and responsibilities.",
  "Performance management practices.",
  "Employee relations and engagement concerns.",
  "Attrition and workforce stability.",
  "Leadership and management capability.",
  "HR systems, policies and processes.",
  "Current HR challenges and management expectations.",
];

export const DELIVERY_MODELS = [
  {
    title: "Virtual HR Business Partner Services",
    description:
      "Our HR Business Partner works remotely with business leaders, managers and employees through agreed communication channels and review meetings. This arrangement is suitable for organisations that need ongoing HRBP support without requiring a professional to be physically present at their office.",
    tag: "Remote Delivery",
  },
  {
    title: "Hybrid HR Business Partner Services",
    description:
      "The HR Business Partner works through a combination of remote support and scheduled office visits. This allows for regular interaction with employees and managers while maintaining flexibility in service delivery.",
    tag: "Remote + On-site",
  },
  {
    title: "On-site HR Business Partner Services",
    description:
      "The HR Business Partner works from the client's office as per the agreed schedule, providing closer interaction with leadership, managers and employees.",
    tag: "In-Office Presence",
  },
];

export const ENGAGEMENT_ARRANGEMENTS = [
  "Hourly HRBP advisory and consulting support.",
  "Weekly HRBP support for defined requirements.",
  "Monthly HRBP retainers for ongoing support.",
  "Project-based HRBP assignments.",
  "Dedicated HRBP resource arrangements.",
  "Defined leadership advisory and review engagements.",
];

export const WHO_CAN_BENEFIT = [
  {
    title: "Startups and Growing Businesses",
    description:
      "Businesses building their teams and management structures can benefit from workforce planning, role clarity, performance frameworks and guidance on people-related decisions.",
  },
  {
    title: "Small and Mid-sized Organisations",
    description:
      "Businesses that need experienced HR guidance but may not require a full-time senior HR Business Partner can access ongoing support through a flexible engagement.",
  },
  {
    title: "Organisations with Existing HR Teams",
    description:
      "Our HR Business Partners can work alongside internal HR teams, providing additional support in areas such as workforce planning, leadership advisory, talent reviews, performance management, employee relations and organisational development.",
  },
  {
    title: "Large Organisations and GCCs",
    description:
      "Established organisations can engage HRBP support for specific business units, functions, workforce groups or organisational projects, depending on the agreed scope.",
  },
  {
    title: "Organisations Going Through Change",
    description:
      "Businesses experiencing expansion, restructuring, leadership changes or workforce transitions can benefit from structured HR and organisational support.",
  },
];

export const SERVICE_COMPARISON_ROWS = [
  {
    service: "HR Business Partnering",
    receives:
      "Ongoing support to business leaders and managers on workforce, people and organisational matters.",
    bestFor:
      "Businesses needing a closer connection between HR and business operations.",
    isHighlighted: true,
  },
  {
    service: "HR Consulting",
    receives:
      "Expert advice or project-based support for a specific HR problem, requirement or improvement initiative.",
    bestFor:
      "Businesses needing help with a defined HR issue or project.",
    isHighlighted: false,
  },
  {
    service: "Virtual CHRO",
    receives:
      "Senior-level HR leadership, strategic direction, HR governance and oversight of the broader HR function.",
    bestFor:
      "Businesses needing senior HR leadership without appointing a full-time CHRO.",
    isHighlighted: false,
  },
  {
    service: "HR Operations Outsourcing",
    receives:
      "Ongoing management and execution of agreed HR administration and employee lifecycle activities.",
    bestFor:
      "Businesses needing operational HR support and process execution.",
    isHighlighted: false,
  },
];

export const WHY_VROUTES_DIFFERENTIATORS = [
  {
    title: "Experience Across HR Functions and Industries",
    description:
      "Our experience across different industries and HR functions helps us understand varied workforce structures, management practices and organisational requirements.",
  },
  {
    title: "Business-Focused HR Support",
    description:
      "We look beyond routine HR activities to understand business priorities, identify people-related challenges and recommend practical interventions.",
  },
  {
    title: "Access to Experienced HR Professionals",
    description:
      "Our HR Business Partners are supported by wider HR expertise, allowing the engagement to draw on relevant knowledge across HR operations, performance, employee relations, policies and organisational matters.",
  },
  {
    title: "Flexible Engagement Arrangements",
    description:
      "Businesses can access HRBP support through virtual, hybrid, on-site, retainer or project-based arrangements based on their requirements.",
  },
  {
    title: "Working Alongside Your Management Team",
    description:
      "We work closely with business leaders and managers, providing guidance, facilitating discussions and supporting agreed people-related actions.",
  },
  {
    title: "Structured Reviews and Accountability",
    description:
      "We establish clear responsibilities, periodic reviews and action tracking to help ensure that recommendations are followed through and progress is visible to management.",
  },
  {
    title: "HR Expertise at an Accessible Cost",
    description:
      "Businesses can access HR Business Partner support through flexible engagement arrangements, without necessarily appointing a full-time HRBP. Our HRBP services start from ₹5,000 per month, subject to the agreed scope of work.",
  },
];

export const ASSESSMENT_COVERAGE = [
  "Organisation structure and role clarity.",
  "Workforce planning and resource requirements.",
  "Performance management practices.",
  "Manager effectiveness and people management.",
  "Employee engagement and attrition trends.",
  "Talent management and critical role risks.",
  "Existing HR function, processes and responsibilities.",
  "People-related challenges and management expectations.",
];

export const ASSESSMENT_DELIVERABLES = [
  "Current-state assessment.",
  "Key findings and identified gaps.",
  "Priority areas requiring management attention.",
  "Practical recommendations.",
  "A suggested 90-day HR improvement roadmap.",
  "Proposed HRBP engagement scope, where required.",
];

export const EXPERIENCE_APPLICATIONS = [
  "Workforce planning and manpower management.",
  "Performance management frameworks.",
  "Talent assessment and succession planning.",
  "Organisation design and restructuring support.",
  "Leadership and manager advisory.",
  "Employee relations and retention initiatives.",
  "HR strategy, governance and process improvement.",
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "newwave",
    number: "Case Study 01",
    title:
      "Case Study 01: Strengthening Employee Engagement and Reducing Attrition Through HR Business Partnering",
    client: "Newwave",
    industry: "IT Offshore Services",
    businessPresence: "India and USA",
    engagementPeriodLabel: "Engagement Started",
    engagementPeriodValue: "2022",
    understandingTitle: "Understanding the Challenge",
    understandingParagraphs: [
      "Established in 2021, Newwave is a technology services organisation headquartered in the USA, providing offshore IT services.",
      "As the organisation began growing, it faced challenges around employee engagement, role clarity and organisational structure. Retaining employees and building a more engaged workforce became important priorities for the management team. The organisation needed more than individual HR initiatives; it needed a structured approach that connected its people practices with its business goals and future growth plans.",
    ],
    approachTitle: "How Vroutes HR Approached It",
    approachIntro: [
      "Vroutes HR began its engagement in 2022 with an extensive assessment of the organisation. Rather than introducing standard HR practices immediately, we first took time to understand the business, its people, existing organisational structure, management expectations and future plans.",
      "Based on these findings, we worked with the management team to develop an employee engagement plan suited to the organisation's working environment and workforce.",
      "The engagement also involved putting greater structure into the organisation's people and performance practices. This included:",
    ],
    approachBullets: [
      "Mapping job roles and defining responsibilities across positions.",
      "Developing role-specific KRAs and KPIs to establish clearer performance expectations.",
      "Creating a career architecture to bring more clarity to career progression and growth opportunities.",
      "Developing and implementing employee engagement initiatives aligned with the organisation's requirements.",
      "Establishing ongoing HR Business Partnering support to work with management and employees.",
    ],
    followUpTitle: "Building on the Foundation",
    followUpParagraphs: [
      "The engagement continued beyond the initial organisational assessment and implementation. Vroutes HR provided ongoing HRBP support, with initiatives covering Learning and Development, Individual Development Plans (IDPs), Rewards and Recognition, and other employee development and engagement activities.",
      "This helped the organisation move towards a more structured and consistent approach to managing its workforce.",
    ],
    outcomeTitle: "The Outcome",
    outcomeParagraphs: [
      "One of the most significant outcomes was the improvement in employee retention. Over the course of the engagement, Newwave's attrition rate reduced from 36% to 7.5%.",
      "Alongside this improvement, the organisation established clearer job roles, more structured performance expectations, defined career pathways and ongoing employee development initiatives.",
    ],
    largerImpact:
      "The larger impact: The engagement helped Newwave move from addressing employee engagement challenges individually to building a more structured approach to organisational effectiveness and people management.",
  },
  {
    id: "quantspro",
    number: "Case Study 02",
    title:
      "Case Study 02: Building a Role-Based Performance Management Framework for Quantspro",
    client: "Quantspro",
    industry: "Medical Billing Services",
    businessPresence: "Hyderabad, India and USA",
    engagementPeriodLabel: "Engagement Period",
    engagementPeriodValue: "2024–2025",
    understandingTitle: "Understanding the Challenge",
    understandingParagraphs: [
      "Quantspro, a medical billing services organisation with its head office in Hyderabad and a major business presence in the USA, wanted to bring greater clarity and consistency to how employee performance was measured across the organisation.",
      "The management team wanted to understand what productivity should look like across different roles, what was expected from employees in each position, and how performance could be assessed against meaningful business requirements.",
      "The requirement was not simply to introduce KRAs and KPIs. It was to establish a performance framework that reflected the actual responsibilities of each role, management expectations and relevant industry practices.",
    ],
    approachTitle: "How Vroutes HR Approached It",
    approachIntro: [
      "Vroutes HR began the engagement in 2024 by conducting a detailed study of the organisation's existing roles and responsibilities.",
      "The assessment considered three important dimensions:",
    ],
    approachBullets: [
      "Existing role responsibilities: Understanding the work performed by employees, their responsibilities and how each role contributed to the organisation.",
      "Management expectations: Understanding what the leadership team expected from different roles in terms of productivity, performance and contribution.",
      "Industry practices and performance standards: Reviewing relevant industry benchmarks and identifying practical performance expectations for the different functions.",
    ],
    approachNote:
      "Based on this assessment, Vroutes HR developed a customised performance management framework for the organisation.",
    followUpTitle: "Developing and Implementing the Framework",
    followUpParagraphs: [
      "The framework was designed around a Balanced Scorecard approach, with role-specific Key Result Areas (KRAs) and Key Performance Indicators (KPIs).",
      "The work covered:",
    ],
    followUpBullets: [
      "Mapping responsibilities and expected outcomes for different roles.",
      "Developing customised KRAs and KPIs based on role requirements.",
      "Establishing measurable performance indicators through a Balanced Scorecard framework.",
      "Aligning performance measures with management expectations and business requirements.",
      "Conducting training sessions to help employees understand their performance parameters and expectations.",
      "Conducting training and orientation for the HR team to support consistent implementation.",
      "Providing implementation support to help the organisation put the framework into practice.",
    ],
    outcomeTitle: "The Outcome",
    outcomeParagraphs: [
      "The engagement gave Quantspro a more structured and role-based approach to performance management. Employees had clearer performance expectations, while managers and the HR team had a defined framework to assess performance and monitor productivity.",
      "The customised framework also provided management with a more consistent basis for reviewing performance across different roles and functions.",
    ],
    largerImpact:
      "The larger impact: The work helped establish a clearer connection between individual role responsibilities, measurable performance expectations and the organisation's productivity objectives.",
  },
];

export const HRBP_FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "1. What are HR Business Partner services?",
    answer:
      "HR Business Partner services provide businesses with experienced HR professionals who work alongside management to align workforce and people-related matters with business priorities. The scope may include workforce planning, performance management, employee relations, leadership advisory, talent management and organisational development.",
  },
  {
    id: "faq-2",
    question: "2. How is an HR Business Partner different from an HR Manager?",
    answer:
      "An HR Manager generally oversees the HR function and its day-to-day activities, depending on the organisation's structure. An HR Business Partner works closely with business leaders and managers to address workforce requirements, people-related challenges and organisational priorities. In some organisations, these responsibilities may overlap.",
  },
  {
    id: "faq-3",
    question:
      "3. What is the difference between HR Operations and HR Business Partnering?",
    answer:
      "HR Operations focuses on the execution and administration of HR activities such as onboarding, attendance, leave, payroll coordination and employee documentation. HR Business Partnering focuses on connecting people management, workforce planning and organisational effectiveness with business goals. Both functions complement each other.",
  },
  {
    id: "faq-4",
    question: "4. Can we outsource our HR Business Partner function?",
    answer:
      "Yes. Businesses can engage Vroutes HR for ongoing HR Business Partner support through an agreed service arrangement. The scope, responsibilities, availability and deliverables are defined based on the organisation's requirements.",
  },
  {
    id: "faq-5",
    question: "5. Can you provide a dedicated HR Business Partner?",
    answer:
      "Yes. Depending on the agreed engagement, we can assign a dedicated HR professional to work with your leadership team and managers. The level of seniority, allocation and support from the wider Vroutes HR team will be determined by the scope of work.",
  },
  {
    id: "faq-6",
    question: "6. Can your HR Business Partner work under our company brand?",
    answer:
      "Yes. We offer white-label HR support arrangements where our HR professionals can work as an extension of your internal team under your company's brand, using agreed company communication channels and email arrangements.",
  },
  {
    id: "faq-7",
    question: "7. Do you provide virtual, hybrid and on-site HRBP services?",
    answer:
      "Yes. HRBP services can be delivered virtually, through a hybrid arrangement or on-site, depending on the organisation's requirements and agreed engagement.",
  },
  {
    id: "faq-8",
    question: "8. Can you support our existing HR team?",
    answer:
      "Yes. Our HR Business Partners can work alongside an existing HR team, providing additional support in areas such as workforce planning, leadership advisory, talent reviews, performance management, employee relations and organisational development.",
  },
  {
    id: "faq-9",
    question: "9. Can an HR Business Partner help improve employee retention?",
    answer:
      "An HR Business Partner can help management understand attrition trends, review employee feedback, identify workplace concerns and recommend suitable retention measures. Actual retention outcomes depend on several factors, including management decisions, compensation, work environment and business conditions.",
  },
  {
    id: "faq-10",
    question:
      "10. Do your HRBP services include performance management and succession planning?",
    answer:
      "Yes. Depending on the agreed scope, support can include performance frameworks, goal setting, appraisal processes, talent reviews, critical role identification, employee development and succession planning.",
  },
  {
    id: "faq-11",
    question:
      "11. Will the HR Business Partner make employee and management decisions on our behalf?",
    answer:
      "The HR Business Partner provides guidance, recommendations and implementation support. Decisions relating to hiring, compensation, promotions, disciplinary action, restructuring and other employment matters remain with the client's authorised management, unless specific authority is formally agreed and legally appropriate.",
  },
  {
    id: "faq-12",
    question:
      "12. How frequently will the HR Business Partner interact with our management team?",
    answer:
      "The frequency depends on the engagement model and business requirements. It may include regular manager discussions, monthly HRBP reviews, periodic leadership meetings and quarterly workforce or talent discussions.",
  },
  {
    id: "faq-13",
    question: "13. How do you measure the effectiveness of HR Business Partnering?",
    answer:
      "Effectiveness can be reviewed through agreed measures such as workforce planning progress, performance review completion, manager effectiveness initiatives, talent development, employee relations trends, attrition insights and progress against agreed organisational action plans. The relevant measures are defined according to the engagement's objectives.",
  },
  {
    id: "faq-14",
    question: "14. How long does it take to start an HRBP engagement?",
    answer:
      "The starting timeline depends on the organisation's requirements, the scope of work, resource availability and the information needed to understand the business. We first discuss the requirements and agree on the engagement plan before commencement.",
  },
  {
    id: "faq-15",
    question: "15. How much do HR Business Partner services cost?",
    answer:
      "Vroutes HR Business Partner services start from ₹5,000 per month, subject to the agreed scope of work. The actual fee depends on the level of HRBP support, engagement frequency, delivery arrangement and expected responsibilities.",
  },
  {
    id: "faq-16",
    question: "16. Can we engage HRBP services on an hourly or weekly basis?",
    answer:
      "Yes. We offer flexible engagement arrangements, including hourly advisory support, weekly engagements, monthly retainers and project-based assignments. The arrangement is selected based on the organisation's requirements and mutually agreed scope.",
  },
  {
    id: "faq-17",
    question:
      "17. Can we start with a few HRBP activities and expand the scope later?",
    answer:
      "Yes. Businesses can begin with selected HRBP requirements and expand the engagement as their workforce, management needs and business priorities change. The revised scope and commercials can be mutually agreed.",
  },
  {
    id: "faq-18",
    question:
      "18. Do we need to have an internal HR team to engage your HRBP services?",
    answer:
      "No. An organisation can engage HRBP support whether it has an existing HR team or not. We can work alongside internal HR professionals or provide agreed HRBP support directly to management, depending on the organisation's requirements.",
  },
];
