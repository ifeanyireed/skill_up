// ============================================================================
// SkillUp Academy Website — About Page (NETS Swiss Enterprise Design System)
// Source UI Design System: ~/Downloads/nets-logistics/frontend
// ============================================================================
import React from 'react'
import { NavLink } from 'react-router-dom'
import { Building2, Target, ArrowRight, Lightbulb, CheckCircle2, Users } from 'lucide-react'

const CORE_VALUES = [
  { title: 'Excellence', desc: 'The highest standards in learning and service delivery.' },
  { title: 'Innovation', desc: 'Emerging technologies and creative learning approaches.' },
  { title: 'Integrity', desc: 'Professionalism, transparency, and ethical standards.' },
  { title: 'Impact', desc: 'Measured by the transformation we create.' },
  { title: 'Collaboration', desc: 'Partnerships that expand opportunity and growth.' },
  { title: 'Lifelong Learning', desc: 'Continuous personal and professional growth.' },
]

const APPROACH_STEPS = [
  { step: '01', title: 'Instructor-Led Training', desc: 'Guided delivery by industry facilitators' },
  { step: '02', title: 'Hands-On Practical Sessions', desc: 'Real-life projects and case studies' },
  { step: '03', title: 'Assessments & Feedback', desc: 'Certification preparation built in' },
  { step: '04', title: 'Post-Training Support', desc: 'Continued guidance after certification' },
]

export function AboutPage() {
  return (
    <div>
      <section className="section-py" style={{ background: 'var(--color-nets-navy-dark)', color: '#FFFFFF' }}>
        <div className="container-nets" style={{ textAlign: 'center', maxWidth: '760px' }}>
          <div className="overline-dark" style={{ justifyContent: 'center' }}>ABOUT SKILLUP ACADEMY</div>
          <h1 className="text-d2" style={{ color: '#FFFFFF', marginBottom: '1rem' }}>
            Empowering Talent. Transforming Careers. Driving Digital Excellence.
          </h1>
          <p style={{ fontSize: '1.0625rem', color: 'rgba(255, 255, 255, 0.85)' }}>
            SkillUp Academy equips individuals, professionals, businesses, and educational institutions with the practical skills needed to thrive in today's digital economy.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-py" style={{ background: 'var(--color-nets-white)' }}>
        <div className="container-nets">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'center' }}>
            <div>
              <div className="overline">VISION & MISSION</div>
              <h2 className="text-d3" style={{ color: 'var(--color-nets-navy)', marginBottom: '1.25rem' }}>
                Bridging the Gap Between Learning & Employability
              </h2>

              <div className="card-nets" style={{ padding: '1.25rem', borderLeft: '3px solid var(--color-nets-navy)', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', fontWeight: 600, color: 'var(--color-nets-navy)', marginBottom: '0.375rem' }}>
                  <Target size={18} /> Our Vision
                </div>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-nets-text-2)', lineHeight: 1.6 }}>
                  To be a leading skills institute shaping talent for the digital age, empowering individuals and enterprises with globally competitive skills that fuel innovation and career excellence.
                </p>
              </div>

              <div className="card-nets" style={{ padding: '1.25rem', borderLeft: '3px solid var(--color-nets-red)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', fontWeight: 600, color: 'var(--color-nets-red)', marginBottom: '0.375rem' }}>
                  <Lightbulb size={18} /> Our Mission
                </div>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-nets-text-2)', lineHeight: 1.6 }}>
                  To deliver high-quality, hands-on IT education that equips individuals and enterprises with industry-relevant skills and internationally recognized certifications.
                </p>
              </div>
            </div>

            <div>
              <img
                src="/cbt-centre.jpeg"
                alt="SkillUp Academy CBT Centre"
                style={{ width: '100%', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-nets-border)', boxShadow: 'var(--shadow-card-lg)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-py" style={{ background: 'var(--color-nets-light)', borderTop: '1px solid var(--color-nets-border)' }}>
        <div className="container-nets">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3rem' }}>
            <div className="overline" style={{ justifyContent: 'center' }}>WHAT DRIVES US</div>
            <h2 className="text-d3" style={{ color: 'var(--color-nets-text)' }}>Our Core Values</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {CORE_VALUES.map((val) => (
              <div key={val.title} className="card-nets" style={{ borderTop: '3px solid var(--color-nets-navy)' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.5rem' }}>{val.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve & Our Impact */}
      <section className="section-py" style={{ background: 'var(--color-nets-white)', borderTop: '1px solid var(--color-nets-border)' }}>
        <div className="container-nets">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 3rem' }}>
            <div className="overline" style={{ justifyContent: 'center' }}>OUR COMMUNITY & IMPACT</div>
            <h2 className="text-d3" style={{ color: 'var(--color-nets-text)' }}>Who We Serve</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
            <div className="card-nets" style={{ borderLeft: '3px solid var(--color-nets-navy)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-nets-text)' }}>
                <Users size={18} color="var(--color-nets-navy)" /> Individuals
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>
                Students, graduates, NYSC members, job seekers, career changers, entrepreneurs, professionals, and freelancers.
              </p>
            </div>
            <div className="card-nets" style={{ borderLeft: '3px solid var(--color-nets-navy)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-nets-text)' }}>
                <Building2 size={18} color="var(--color-nets-navy)" /> Corporate Organizations
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>
                SMEs, large corporations, financial & healthcare institutions, government agencies, NGOs, and faith-based organizations.
              </p>
            </div>
            <div className="card-nets" style={{ borderLeft: '3px solid var(--color-nets-navy)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-nets-text)' }}>
                <Building2 size={18} color="var(--color-nets-navy)" /> Educational Institutions
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>
                Universities, polytechnics, colleges of education, and educational groups.
              </p>
            </div>
            <div className="card-nets" style={{ borderLeft: '3px solid var(--color-nets-red)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-nets-text)' }}>
                <CheckCircle2 size={18} color="var(--color-nets-red)" /> Certification & Assessment Bodies
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>
                Certification bodies, recruitment agencies, government and professional associations.
              </p>
            </div>
          </div>

          {/* Learning Approach */}
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 2.5rem' }}>
            <div className="overline" style={{ justifyContent: 'center' }}>METHODOLOGY</div>
            <h2 className="text-d3" style={{ color: 'var(--color-nets-text)', marginBottom: '0.5rem' }}>Our Learning Approach</h2>
            <p style={{ fontSize: '0.9375rem', color: 'var(--color-nets-text-2)' }}>
              Blended with collaborative learning, real-life projects, and case studies for both knowledge and practical competence.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {APPROACH_STEPS.map((item) => (
              <div key={item.step} className="card-nets" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-nets-red)', marginBottom: '0.5rem' }}>{item.step}</div>
                <h3 style={{ fontSize: '1.0625rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.375rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Comparison */}
      <section className="section-py" style={{ background: 'var(--color-nets-light)', borderTop: '1px solid var(--color-nets-border)' }}>
        <div className="container-nets">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3rem' }}>
            <div className="overline" style={{ justifyContent: 'center' }}>OUR CENTERS & CLIENTS</div>
            <h2 className="text-d3" style={{ color: 'var(--color-nets-text)', marginBottom: '0.5rem' }}>Two Dedicated Training & CBT Hubs</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>
              Trusted by partners including Kingshouse Learning Centre, WAEC, JAMB, NETS, TeKnowledge, IHS, and Funmy Clothing.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div className="card-nets" style={{ borderLeft: '4px solid var(--color-nets-navy)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <Building2 size={24} color="var(--color-nets-navy)" />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-nets-text)' }}>1. Raji Rasaki Centre</h3>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', marginBottom: '1rem' }}>
                Located at Raji Rasaki Road. Features active training classrooms, youth tech bootcamps, and personalized instructor mentoring spaces.
              </p>
              <div style={{ fontSize: '0.8125rem', color: 'var(--color-nets-text)', fontWeight: 600 }}>Key Highlights:</div>
              <ul style={{ listStyle: 'disc', paddingLeft: '1.25rem', marginTop: '0.5rem', fontSize: '0.8125rem', color: 'var(--color-nets-text-2)' }}>
                <li>Instructor-led digital skills classrooms</li>
                <li>Parent drop-off reception with digital 6-digit PIN safety verification</li>
                <li>Hands-on group collaboration spaces</li>
              </ul>
            </div>

            <div className="card-nets" style={{ borderLeft: '4px solid var(--color-nets-red)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <Building2 size={24} color="var(--color-nets-red)" />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-nets-text)' }}>2. Festac CBT Centre Complex</h3>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', marginBottom: '1rem' }}>
                Located at House 32, 2nd Avenue, Festac Town, Lagos, Nigeria. Designed for high-density secure testing, corporate training, and digital skills labs.
              </p>
              <div style={{ fontSize: '0.8125rem', color: 'var(--color-nets-text)', fontWeight: 600 }}>Key Highlights:</div>
              <ul style={{ listStyle: 'disc', paddingLeft: '1.25rem', marginTop: '0.5rem', fontSize: '0.8125rem', color: 'var(--color-nets-text-2)' }}>
                <li>Modern, secure Computer-Based Testing (CBT) hall meeting international standards</li>
                <li>Professional certification, recruitment, and institutional exam hosting</li>
                <li>On-site corporate workforce training suites</li>
              </ul>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <NavLink to="/contact" className="btn-nets btn-nets-red">
              Visit Our Centers <ArrowRight size={16} />
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  )
}
