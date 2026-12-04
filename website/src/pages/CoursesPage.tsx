// ============================================================================
// SkillUp Academy Website — Courses Page (NETS Swiss Enterprise Design System)
// Source UI Design System: ~/Downloads/nets-logistics/frontend
// ============================================================================
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRight, Search, Clock, CheckCircle2 } from 'lucide-react'

const COURSES = [
  {
    id: 'c-1',
    category: 'tech',
    title: 'Data Analytics',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600',
    description: 'Analyze real-world data, build interactive business intelligence dashboards, and drive data-informed decisions.',
    duration: '10 Weeks',
    level: 'Beginner to Intermediate',
    price: 'Certification Track',
    topics: ['Excel & SQL Querying', 'Python for Data Analysis', 'Power BI & Dashboards', 'Business Intelligence']
  },
  {
    id: 'c-2',
    category: 'tech',
    title: 'Cybersecurity',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600',
    description: 'Master network security fundamentals, threat analysis, system hardening, and data protection.',
    duration: '10 Weeks',
    level: 'Beginner to Intermediate',
    price: 'Certification Track',
    topics: ['Network Protocols & Defense', 'Threat & Vulnerability Analysis', 'Ethical Hacking Intro', 'Data & System Protection']
  },
  {
    id: 'c-3',
    category: 'tech',
    title: 'AI and Robotics',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600',
    description: 'Explore artificial intelligence tools, automation workflows, and hands-on robotics engineering.',
    duration: '10 Weeks',
    level: 'All Levels',
    price: 'Hands-On Lab',
    topics: ['AI Workplace Productivity', 'Prompt Engineering & Automation', 'Robotics Fundamentals', 'Applied AI Projects']
  },
  {
    id: 'c-4',
    category: 'tech',
    title: 'Web Development',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600',
    description: 'Build responsive, modern web applications using HTML, CSS, JavaScript, React, and backend APIs.',
    duration: '12 Weeks',
    level: 'Beginner to Advanced',
    price: 'Certification Track',
    topics: ['Responsive Web Design', 'JavaScript & React', 'Backend & REST APIs', 'Database Management']
  },
  {
    id: 'c-5',
    category: 'digital',
    title: 'MS Office Productivity / Basic IT',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
    description: 'Build essential workplace fluency in Microsoft Word, Excel, PowerPoint, and modern digital productivity.',
    duration: '6 Weeks',
    level: 'Beginner Friendly',
    price: 'Foundation Track',
    topics: ['Computer & IT Essentials', 'Microsoft Word & Docs', 'Excel Spreadsheets & Formulas', 'PowerPoint Presentations']
  },
  {
    id: 'c-6',
    category: 'design',
    title: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=600',
    description: 'Master user research, wireframing, interactive prototyping in Figma, and digital product design systems.',
    duration: '8 Weeks',
    level: 'Beginner Friendly',
    price: 'Portfolio Track',
    topics: ['User Persona & Journey Maps', 'Figma Mastery', 'Wireframing & Prototyping', 'Design Systems']
  },
  {
    id: 'c-7',
    category: 'design',
    title: 'Graphic Design',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600',
    description: 'Create memorable logos, brand kits, typography, and visual assets for digital and print media.',
    duration: '6 Weeks',
    level: 'Beginner Friendly',
    price: 'Portfolio Track',
    topics: ['Color Theory', 'Typography Principles', 'Logo & Brand Identity', 'Photoshop & Illustrator']
  },
  {
    id: 'c-8',
    category: 'digital',
    title: 'Digital Marketing',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    description: 'Drive traffic, run targeted ad campaigns, master SEO, and convert leads across digital channels.',
    duration: '6 Weeks',
    level: 'All Levels',
    price: 'Certification Track',
    topics: ['Search Engine Optimization (SEO)', 'Content & Social Strategy', 'Paid Advertising Campaigns', 'Performance Analytics']
  },
  {
    id: 'c-9',
    category: 'digital',
    title: 'Project Management',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600',
    description: 'Learn agile and traditional project delivery frameworks, stakeholder communication, and team execution.',
    duration: '8 Weeks',
    level: 'All Levels',
    price: 'Certification Track',
    topics: ['Project Lifecycle & Scope', 'Agile & Scrum Frameworks', 'Risk & Resource Planning', 'Stakeholder Communication']
  }
]

const CORPORATE_FOCUS_AREAS = [
  'Data Analytics & Business Intelligence',
  'Cybersecurity Awareness',
  'Soft Skill Training',
  'Microsoft Office & Digital Productivity',
  'AI and Workplace Productivity',
  'Digital Marketing & Business Communication'
]

const IT_TALENT_ROLES = [
  { title: 'IT Support & Systems Admin', desc: 'Technical support, helpdesk, systems administration' },
  { title: 'Data Analytics & BI', desc: 'Data Analysts, Power BI, SQL and Excel' },
  { title: 'Software Development', desc: 'Frontend, backend, testers / QA' },
  { title: 'ERP & Enterprise Systems', desc: 'ERP support, administration, implementation' },
  { title: 'Cloud, Network & Infrastructure', desc: 'Cloud support, network admin, DevOps' },
  { title: 'Cybersecurity & Governance', desc: 'Junior analysts, security and compliance support' }
]

const OUTSOURCING_MODELS = [
  'IT Personnel Outsourcing',
  'Dedicated IT Staffing',
  'Recruitment & Placement',
  'Internship-to-Employment',
  'Technical Support Partnerships'
]

const OUTSOURCING_STEPS = [
  { step: '01', title: 'Discovery', desc: 'Understand your IT workforce needs' },
  { step: '02', title: 'Identification', desc: 'Source from our talent pipeline' },
  { step: '03', title: 'Assessment', desc: 'Evaluate and shortlist' },
  { step: '04', title: 'Client Review', desc: 'Interview, select, place' },
  { step: '05', title: 'Onboarding', desc: 'Support and monitor performance' }
]

export function CoursesPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCourses = COURSES.filter((course) => {
    const matchesTab = activeTab === 'all' || course.category === activeTab
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  return (
    <div>
      <section className="section-py" style={{ background: 'var(--color-nets-navy-dark)', color: '#FFFFFF' }}>
        <div className="container-nets" style={{ textAlign: 'center', maxWidth: '720px' }}>
          <div className="overline-dark" style={{ justifyContent: 'center' }}>DIGITAL SKILLS ACADEMY</div>
          <h1 className="text-d2" style={{ color: '#FFFFFF', marginBottom: '1rem' }}>Our Programs</h1>
          <p style={{ fontSize: '1.0625rem', color: 'rgba(255, 255, 255, 0.85)' }}>
            Practical, instructor-led training across high-demand digital, technology, design, and management disciplines.
          </p>

          <div
            style={{
              marginTop: '2rem',
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.625rem 1.25rem',
              maxWidth: '500px',
              margin: '2rem auto 0'
            }}
          >
            <Search size={18} color="rgba(255,255,255,0.7)" style={{ marginRight: '0.75rem' }} />
            <input
              type="text"
              placeholder="Search courses (e.g. Fullstack, Figma, Python)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                color: '#fff',
                outline: 'none',
                fontSize: '0.9375rem'
              }}
            />
          </div>
        </div>
      </section>

      <section className="section-py" style={{ background: 'var(--color-nets-light)' }}>
        <div className="container-nets">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '3.5rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveTab('all')}
              className={`btn-nets ${activeTab === 'all' ? 'btn-nets-primary' : 'btn-nets-outline'}`}
            >
              All Programs
            </button>
            <button
              onClick={() => setActiveTab('tech')}
              className={`btn-nets ${activeTab === 'tech' ? 'btn-nets-primary' : 'btn-nets-outline'}`}
            >
              Tech & Coding
            </button>
            <button
              onClick={() => setActiveTab('design')}
              className={`btn-nets ${activeTab === 'design' ? 'btn-nets-primary' : 'btn-nets-outline'}`}
            >
              UI/UX & Design
            </button>
            <button
              onClick={() => setActiveTab('digital')}
              className={`btn-nets ${activeTab === 'digital' ? 'btn-nets-primary' : 'btn-nets-outline'}`}
            >
              Digital Skills
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
            {filteredCourses.map((course) => (
              <div key={course.id} className="card-nets" style={{ padding: 0, overflow: 'hidden' }}>
                <img src={course.image} alt={course.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--color-nets-red)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.375rem' }}>
                    {course.category.toUpperCase()} • {course.level}
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.5rem' }}>{course.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', marginBottom: '1.25rem', flex: 1 }}>{course.description}</p>

                  <div style={{ marginBottom: '1.25rem' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-nets-text)', marginBottom: '0.5rem' }}>Key Modules:</div>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {course.topics.map((t, idx) => (
                        <li key={idx} style={{ fontSize: '0.8125rem', color: 'var(--color-nets-text-2)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <CheckCircle2 size={13} color="var(--color-nets-red)" /> {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--color-nets-border)', fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={14} /> {course.duration}</span>
                    <strong style={{ color: 'var(--color-nets-navy)', fontSize: '1.125rem' }}>{course.price}</strong>
                  </div>

                  <NavLink
                    to="/contact"
                    className="btn-nets btn-nets-primary"
                    style={{ marginTop: '1.25rem', width: '100%', justifyContent: 'center' }}
                  >
                    Enroll in Course <ArrowRight size={15} />
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Learning & Workforce Development */}
      <section className="section-py" style={{ background: 'var(--color-nets-white)', borderTop: '1px solid var(--color-nets-border)' }}>
        <div className="container-nets">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem', alignItems: 'center' }}>
            <div>
              <div className="overline">CORPORATE LEARNING & WORKFORCE DEVELOPMENT</div>
              <h2 className="text-d3" style={{ color: 'var(--color-nets-navy)', marginBottom: '0.75rem' }}>
                Building Future-Ready Organizations
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--color-nets-text-2)', marginBottom: '1.5rem', lineHeight: 1.7 }}>
                Customized corporate learning delivered on-site, virtually, or through hybrid models to strengthen workforce capability, improve operational efficiency, and accelerate digital transformation.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
                {CORPORATE_FOCUS_AREAS.map((area) => (
                  <div key={area} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--color-nets-text)' }}>
                    <CheckCircle2 size={15} color="var(--color-nets-red)" /> {area}
                  </div>
                ))}
              </div>
              <NavLink to="/contact" className="btn-nets btn-nets-red">
                Request Corporate Training <ArrowRight size={16} />
              </NavLink>
            </div>

            <div className="card-nets" style={{ background: 'var(--color-nets-navy-dark)', color: '#FFFFFF', padding: '2rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '0.75rem' }}>
                DELIVERY MODES
              </div>
              <h3 style={{ fontSize: '1.375rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1.25rem' }}>
                Flexible Training for Teams & Institutions
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.875rem', fontSize: '0.9375rem', color: 'rgba(255,255,255,0.9)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--color-nets-red)" /> On-Site Corporate Training</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--color-nets-red)" /> Hybrid Learning</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--color-nets-red)" /> Virtual Instructor-Led Cohorts</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* IT Outsourcing & Technology Talent Solutions */}
      <section className="section-py" style={{ background: 'var(--color-nets-light)', borderTop: '1px solid var(--color-nets-border)' }}>
        <div className="container-nets">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem' }}>
            <div className="overline" style={{ justifyContent: 'center' }}>IT OUTSOURCING & TECHNOLOGY TALENT SOLUTIONS</div>
            <h2 className="text-d3" style={{ color: 'var(--color-nets-navy)', marginBottom: '0.75rem' }}>
              Building Better Teams. Powering Digital Transformation.
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--color-nets-text-2)' }}>
              We develop talent, validate competence through practical technical assessments and portfolio reviews, and connect businesses with professionals who deliver.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            {IT_TALENT_ROLES.map((role) => (
              <div key={role.title} className="card-nets" style={{ borderLeft: '3px solid var(--color-nets-navy)' }}>
                <h3 style={{ fontSize: '1.0625rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.375rem' }}>{role.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>{role.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem', alignItems: 'stretch' }}>
            <div className="card-nets" style={{ background: 'var(--color-nets-navy-dark)', color: '#FFFFFF', padding: '2rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '0.75rem' }}>
                ENGAGEMENT MODELS
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1.25rem' }}>
                Flexible Workforce Solutions
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9375rem', color: 'rgba(255,255,255,0.9)', marginBottom: '1.75rem' }}>
                {OUTSOURCING_MODELS.map((model) => (
                  <li key={model} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={15} color="var(--color-nets-red)" /> {model}
                  </li>
                ))}
              </ul>
              <NavLink to="/contact" className="btn-nets btn-nets-red" style={{ width: '100%', justifyContent: 'center' }}>
                Request IT Talent <ArrowRight size={16} />
              </NavLink>
            </div>

            <div className="card-nets" style={{ padding: '2rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-nets-red)', marginBottom: '0.5rem' }}>
                DELIVERY PROCESS
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '1.5rem' }}>
                From Business Needs to the Right Technology Professionals
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
                {OUTSOURCING_STEPS.map((item) => (
                  <div key={item.step} style={{ padding: '0.75rem', background: 'var(--color-nets-light)', borderRadius: 'var(--radius-sm)' }}>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-nets-red)', marginBottom: '0.25rem' }}>{item.step}</div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.25rem' }}>{item.title}</div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--color-nets-text-2)' }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
