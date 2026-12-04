// ============================================================================
// SkillUp Academy — Dedicated Service Pages Data
// Aligned with SkillUp Academy Company Profile 2026 & IT Outsourcing Sales Deck
// ============================================================================

export interface ServiceItem {
  slug: string
  route: string
  overline: string
  title: string
  subtitle: string
  overview: string
  highlightsTitle: string
  highlights: { title: string; description: string }[]
  processTitle: string
  processSteps: { step: string; title: string; description: string }[]
  audienceTitle: string
  audiences: string[]
  ctaTitle: string
  ctaDescription: string
  ctaButtonText: string
  defaultInquiryProgram: string
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: 'digital-skills',
    route: '/services/digital-skills',
    overline: 'SERVICE 01 • DIGITAL SKILLS ACADEMY',
    title: 'Digital Skills Academy',
    subtitle: 'Practical, instructor-led training across high-demand digital and technology disciplines.',
    overview:
      'Our Digital Skills Academy equips students, graduates, NYSC members, job seekers, career changers, and professionals with hands-on, industry-relevant competencies. Every cohort combines guided instruction, real-life projects, and certification preparation to bridge the gap between learning and employability.',
    highlightsTitle: '9 Core Digital Programs',
    highlights: [
      { title: 'Data Analytics', description: 'Excel, SQL, Python, Power BI, and business intelligence dashboards.' },
      { title: 'Cybersecurity', description: 'Network defense, threat analysis, ethical hacking intro, and data protection.' },
      { title: 'AI and Robotics', description: 'AI workplace productivity, prompt engineering, automation, and applied robotics.' },
      { title: 'Web Development', description: 'Responsive frontend design, JavaScript, React, backend APIs, and databases.' },
      { title: 'MS Office Productivity / Basic IT', description: 'Essential IT literacy, Word, Excel formulas, and PowerPoint fluency.' },
      { title: 'UI/UX Design', description: 'User research, wireframing, Figma prototyping, and scalable design systems.' },
      { title: 'Graphic Design', description: 'Color theory, typography, brand identity, Photoshop, and Illustrator.' },
      { title: 'Digital Marketing', description: 'SEO, content strategy, social media growth, and performance analytics.' },
      { title: 'Project Management', description: 'Agile, Scrum, scope planning, risk management, and stakeholder delivery.' }
    ],
    processTitle: 'Our 4-Step Learning Approach',
    processSteps: [
      { step: '01', title: 'Instructor-Led Training', description: 'Guided delivery by experienced industry facilitators.' },
      { step: '02', title: 'Hands-On Practical Sessions', description: 'Real-life projects, demos, and case studies.' },
      { step: '03', title: 'Assessments & Feedback', description: 'Built-in evaluations and certification preparation.' },
      { step: '04', title: 'Post-Training Support', description: 'Continued mentorship and career guidance after certification.' }
    ],
    audienceTitle: 'Who This Service Serves',
    audiences: [
      'Students & recent graduates',
      'NYSC members & job seekers',
      'Career changers & freelancers',
      'Entrepreneurs & working professionals'
    ],
    ctaTitle: 'Ready to Build In-Demand Digital Skills?',
    ctaDescription: 'Enroll in an upcoming cohort at our Raji Rasaki Centre or Festac CBT Centre.',
    ctaButtonText: 'Enroll in a Program',
    defaultInquiryProgram: 'Data Analytics'
  },
  {
    slug: 'corporate-learning',
    route: '/services/corporate-learning',
    overline: 'SERVICE 02 • CORPORATE LEARNING & WORKFORCE DEVELOPMENT',
    title: 'Corporate Learning & Workforce Development',
    subtitle: 'Building future-ready organizations through customized on-site, virtual, and hybrid training.',
    overview:
      'We partner with SMEs, large corporations, financial and healthcare institutions, government agencies, NGOs, and faith-based organizations to close technology skill gaps, boost workforce productivity, and accelerate digital transformation.',
    highlightsTitle: '6 Corporate Training Focus Areas',
    highlights: [
      { title: 'Data Analytics & Business Intelligence', description: 'Equip teams to turn operational data into clear executive decisions.' },
      { title: 'Cybersecurity Awareness', description: 'Protect organizational assets with practical security hygiene and threat awareness.' },
      { title: 'Soft Skill Training', description: 'Strengthen workplace communication, leadership, and team collaboration.' },
      { title: 'Microsoft Office & Digital Productivity', description: 'Boost daily efficiency across Excel, Word, PowerPoint, and cloud tools.' },
      { title: 'AI and Workplace Productivity', description: 'Integrate modern AI tools safely into daily workflows and reporting.' },
      { title: 'Digital Marketing & Business Communication', description: 'Empower growth and communications teams with modern digital channels.' }
    ],
    processTitle: 'Flexible Delivery & Execution',
    processSteps: [
      { step: '01', title: 'Needs Assessment', description: 'Identify workforce skill gaps and organizational goals.' },
      { step: '02', title: 'Custom Curriculum', description: 'Tailor modules and real-world case studies to your industry.' },
      { step: '03', title: 'Flexible Delivery', description: 'Deliver on-site at your office, virtually, or via hybrid cohorts.' },
      { step: '04', title: 'Impact Measurement', description: 'Track competence with pre/post assessments and capability reports.' }
    ],
    audienceTitle: 'Organizations We Support',
    audiences: [
      'SMEs & large enterprises',
      'Financial & healthcare institutions',
      'Government agencies & parastatals',
      'NGOs & educational groups'
    ],
    ctaTitle: 'Upskill Your Workforce Today',
    ctaDescription: 'Speak with our Business Development Manager to design a customized corporate training proposal.',
    ctaButtonText: 'Request Corporate Training',
    defaultInquiryProgram: 'Corporate Learning & Workforce Development'
  },
  {
    slug: 'certification-prep',
    route: '/services/certification-prep',
    overline: 'SERVICE 03 • PROFESSIONAL CERTIFICATION PREPARATION',
    title: 'Professional Certification Preparation',
    subtitle: 'Preparation for globally recognized certifications that validate skills and improve employability.',
    overview:
      'We prepare candidates for internationally recognized certifications across technology, business, productivity, and digital disciplines. By combining structured instruction with mock assessments, we help learners and professionals earn credentials employers trust.',
    highlightsTitle: 'Certification Tracks & Benefits',
    highlights: [
      { title: 'Technology & Cloud Credentials', description: 'Focused readiness for software, networking, cybersecurity, and cloud exams.' },
      { title: 'Data & Business Intelligence', description: 'Structured preparation for analytics, SQL, and BI certification paths.' },
      { title: 'Productivity & IT Foundations', description: 'Globally recognized digital literacy and Microsoft Office credentials.' },
      { title: 'Project Management & Agile', description: 'Exam-focused coaching for project delivery and agile methodologies.' },
      { title: 'Simulated Exam Practice', description: 'Timed mock tests in our CBT environment to build exam confidence.' },
      { title: 'Career & Employability Boost', description: 'Validate competence for promotions, recruitment, and global roles.' }
    ],
    processTitle: 'How We Prepare Candidates',
    processSteps: [
      { step: '01', title: 'Diagnostic Baseline', description: 'Assess current knowledge against official exam objectives.' },
      { step: '02', title: 'Guided Exam Coaching', description: 'Cover core domains with experienced, certified facilitators.' },
      { step: '03', title: 'CBT Mock Testing', description: 'Practice under real computer-based exam conditions.' },
      { step: '04', title: 'Certification & Beyond', description: 'Sit your exam and receive post-certification career guidance.' }
    ],
    audienceTitle: 'Ideal For',
    audiences: [
      'IT & digital professionals seeking career advancement',
      'Graduates & NYSC members boosting employability',
      'Corporate teams standardizing technical competence',
      'Academic institutions preparing students for global credentials'
    ],
    ctaTitle: 'Earn Globally Recognized Certifications',
    ctaDescription: 'Join our next certification preparation cohort and validate your skills.',
    ctaButtonText: 'Start Certification Prep',
    defaultInquiryProgram: 'Professional Certification Preparation'
  },
  {
    slug: 'cbt-services',
    route: '/services/cbt-services',
    overline: 'SERVICE 04 • COMPUTER-BASED TESTING (CBT) SERVICES',
    title: 'Computer-Based Testing (CBT) Services',
    subtitle: 'A modern, secure testing centre meeting international standards for exams and assessments.',
    overview:
      'Located at House 32, 2nd Avenue, Festac Town, Lagos, our accredited CBT Centre provides reliable workstations, high-speed connectivity, backup power, and strict invigilation for examination bodies, employers, and institutions—trusted by WAEC, JAMB, NETS, and partner organizations.',
    highlightsTitle: 'Assessment & Testing Capabilities',
    highlights: [
      { title: 'Professional Certification Exams', description: 'Secure, proctored testing environment for global and local credentials.' },
      { title: 'Recruitment Assessments', description: 'High-volume pre-employment and technical screening for organizations.' },
      { title: 'Institutional Examinations', description: 'Reliable CBT hosting for universities, polytechnics, colleges, and exam boards.' },
      { title: 'Corporate & Digital Skills Assessments', description: 'Custom workforce competency and promotion evaluations.' }
    ],
    processTitle: 'End-to-End Assessment Delivery',
    processSteps: [
      { step: '01', title: 'Scheduling & Setup', description: 'Coordinate exam windows, candidate batches, and software requirements.' },
      { step: '02', title: 'Candidate Verification', description: 'Structured check-in and identity verification at the centre.' },
      { step: '03', title: 'Secure Exam Administration', description: 'Monitored testing with reliable workstations and backup power.' },
      { step: '04', title: 'Reporting & Support', description: 'Prompt delivery of assessment logs and institutional reports.' }
    ],
    audienceTitle: 'Trusted By',
    audiences: [
      'Examination & certification bodies (e.g. WAEC, JAMB)',
      'Recruitment agencies & HR departments',
      'Universities, polytechnics & educational groups',
      'Government & professional associations'
    ],
    ctaTitle: 'Host Your Next Exam or Assessment With Us',
    ctaDescription: 'Book our Festac CBT Centre for institutional, recruitment, or certification testing.',
    ctaButtonText: 'Book CBT Centre',
    defaultInquiryProgram: 'Computer-Based Testing (CBT) Services'
  },
  {
    slug: 'it-outsourcing',
    route: '/services/it-outsourcing',
    overline: 'SERVICE 05 • IT OUTSOURCING & TECHNOLOGY TALENT SOLUTIONS',
    title: 'IT Outsourcing & Technology Talent Solutions',
    subtitle: 'Building better teams and powering digital transformation with vetted technology professionals.',
    overview:
      'We solve hard-to-find IT hiring challenges, high onboarding costs, and critical technical delays. SkillUp Academy doesn’t just source talent—we recruit, verify, train, assess through practical projects and workplace-readiness evaluations, and match businesses with professionals who deliver.',
    highlightsTitle: 'Technology Talent We Supply',
    highlights: [
      { title: 'IT Support & Systems Admin', description: 'Technical support, helpdesk, and systems administration.' },
      { title: 'Data Analytics & BI', description: 'Data Analysts, Power BI, SQL, and Excel specialists.' },
      { title: 'Software Development', description: 'Frontend, backend, and QA / software testers.' },
      { title: 'ERP & Enterprise Systems', description: 'ERP support, administration, and implementation.' },
      { title: 'Cloud, Network & Infrastructure', description: 'Cloud support, network administration, and DevOps.' },
      { title: 'Cybersecurity & Governance', description: 'Junior analysts, security, and compliance support.' }
    ],
    processTitle: '5-Step Talent Delivery Process',
    processSteps: [
      { step: '01', title: 'Discovery', description: 'Understand your IT workforce needs and team culture.' },
      { step: '02', title: 'Identification', description: 'Source vetted candidates from our structured talent pipeline.' },
      { step: '03', title: 'Assessment', description: 'Evaluate via practical technical tests and portfolio reviews.' },
      { step: '04', title: 'Client Review', description: 'Interview shortlisted professionals, select, and place.' },
      { step: '05', title: 'Onboarding', description: 'Provide ongoing support and monitor workplace performance.' }
    ],
    audienceTitle: 'Engagement Models',
    audiences: [
      'IT Personnel Outsourcing',
      'Dedicated IT Staffing',
      'Recruitment & Placement',
      'Internship-to-Employment & Technical Support Partnerships'
    ],
    ctaTitle: 'Let’s Build Your Next Great Technology Team',
    ctaDescription: 'Connect with our Business Development Manager (BDM) to discuss your IT staffing needs.',
    ctaButtonText: 'Request IT Talent',
    defaultInquiryProgram: 'IT Outsourcing & Technology Talent Solutions'
  }
]
