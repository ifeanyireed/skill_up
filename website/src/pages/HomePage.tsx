// ============================================================================
// SkillUp Academy Website — Home Page (NETS Swiss Enterprise Design System)
// Source UI Design System: ~/Downloads/nets-logistics/frontend
// Layout Reference: https://skilluplearningacademy.com/
// ============================================================================
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { ImageSlideshow } from '../components/ImageSlideshow'

export function HomePage() {
  const [subscribed, setSubscribed] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubscribed(true)
  }

  return (
    <div>
      {/* ── 1. HERO SECTION (Editorial Enterprise Dark Navy) ── */}
      <section className="section-py-lg" style={{ background: "linear-gradient(135deg, rgba(13, 16, 96, 0.88) 0%, rgba(26, 31, 168, 0.78) 100%), url('/cbt-centre.jpeg') center/cover no-repeat", color: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
        <div className="container-nets">
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: '3.5rem', alignItems: 'center' }}>
            <div>
              <div className="overline-dark">SKILLUP ACADEMY</div>
              <h1 className="text-d1" style={{ color: '#FFFFFF', marginBottom: '1.5rem' }}>
                Empowering Talent. Transforming Careers. <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Driving Digital Excellence.</span>
              </h1>
              <p style={{ fontSize: '1.125rem', color: 'rgba(255, 255, 255, 0.85)', marginBottom: '2.5rem', maxWidth: '560px' }}>
                SkillUp Academy equips individuals, professionals, businesses, and educational institutions with practical digital skills, globally recognized certifications, and a modern, secure Computer-Based Testing (CBT) centre.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <NavLink to="/courses" className="btn-nets btn-nets-red">
                  Explore Programs <ArrowRight size={16} />
                </NavLink>
                <NavLink to="/about" className="btn-nets btn-nets-outline-white">
                  About Our Ecosystem
                </NavLink>
              </div>

              {/* Stats Bar */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '1.5rem',
                  marginTop: '3.5rem',
                  paddingTop: '2rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.15)'
                }}
              >
                <div>
                  <div style={{ fontSize: '2.25rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-sans)' }}>9</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.7)' }}>Core Digital Programs</div>
                </div>
                <div>
                  <div style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--color-nets-red)', fontFamily: 'var(--font-sans)' }}>5</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.7)' }}>Service Pillars</div>
                </div>
                <div>
                  <div style={{ fontSize: '2.25rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-sans)' }}>2</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.7)' }}>Training & CBT Hubs</div>
                </div>
              </div>
            </div>

            <div>
              <ImageSlideshow />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. EMPOWERING YOUR GROWTH (Editorial Swiss White Section) ── */}
      <section className="section-py" style={{ background: 'var(--color-nets-white)' }}>
        <div className="container-nets">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <div className="overline">WELCOME TO OUR COMPANY</div>
              <h2 className="text-d2" style={{ color: 'var(--color-nets-navy)', marginBottom: '1.25rem' }}>
                A Comprehensive Learning Ecosystem
              </h2>
              <p style={{ fontSize: '1.0625rem', color: 'var(--color-nets-text-2)', marginBottom: '1.25rem', lineHeight: 1.7 }}>
                SkillUp Academy equips individuals, professionals, businesses, and educational institutions with the practical skills needed to thrive in today's digital economy.
              </p>
              <p style={{ fontSize: '1.0625rem', color: 'var(--color-nets-text-2)', marginBottom: '2rem', lineHeight: 1.7 }}>
                We bridge the gap between learning and employability with industry-relevant training, globally recognized certifications, and a modern, secure computer-based testing centre—making us a trusted partner for sustainable growth and measurable impact.
              </p>
              <div>
                <NavLink to="/about" className="btn-nets btn-nets-primary">
                  Learn About Us <ArrowRight size={16} />
                </NavLink>
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                alt="Empowering Your Growth"
                style={{ width: '100%', borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-card-md)' }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '-24px',
                  right: '-16px',
                  background: 'var(--color-nets-navy-dark)',
                  color: '#FFFFFF',
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-sm)',
                  boxShadow: 'var(--shadow-card-lg)',
                  width: '260px',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1, color: '#fff' }}>2026</div>
                <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)', marginTop: '4px' }}>Future-Ready Talent Ecosystem</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. OUR SERVICES & SKILL PATHWAYS (Swiss Light Background) ── */}
      <section className="section-py" style={{ background: 'var(--color-nets-light)', borderTop: '1px solid var(--color-nets-border)', borderBottom: '1px solid var(--color-nets-border)' }}>
        <div className="container-nets">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 3.5rem' }}>
            <div className="overline" style={{ justifyContent: 'center' }}>OUR OFFER</div>
            <h2 className="text-d3" style={{ color: 'var(--color-nets-text)', marginBottom: '0.75rem' }}>
              What We Do
            </h2>
            <p style={{ fontSize: '1.0625rem', color: 'var(--color-nets-text-2)' }}>
              Training, corporate learning, certification preparation, secure CBT, and IT talent outsourcing in one integrated ecosystem.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '3rem', alignItems: 'start' }}>
            <div>
              <img
                src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800"
                alt="Workspace"
                style={{ width: '100%', borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-card)' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <NavLink to="/services/digital-skills" className="card-nets" style={{ borderLeft: '3px solid var(--color-nets-navy)', textDecoration: 'none', display: 'block' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.5rem' }}>Digital Skills Academy</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', marginBottom: '0.75rem' }}>
                  Practical, instructor-led training across high-demand digital and technology disciplines.
                </p>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-nets-navy)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Explore Service <ArrowRight size={13} />
                </span>
              </NavLink>

              <NavLink to="/services/corporate-learning" className="card-nets" style={{ borderLeft: '3px solid var(--color-nets-navy)', textDecoration: 'none', display: 'block' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.5rem' }}>Corporate Learning & Workforce Development</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', marginBottom: '0.75rem' }}>
                  Customized corporate learning delivered on-site, virtually, or through hybrid models.
                </p>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-nets-navy)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Explore Service <ArrowRight size={13} />
                </span>
              </NavLink>

              <NavLink to="/services/certification-prep" className="card-nets" style={{ borderLeft: '3px solid var(--color-nets-navy)', textDecoration: 'none', display: 'block' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.5rem' }}>Professional Certification Preparation</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', marginBottom: '0.75rem' }}>
                  Preparation for globally recognized certifications that validate skills and improve employability.
                </p>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-nets-navy)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Explore Service <ArrowRight size={13} />
                </span>
              </NavLink>

              <NavLink to="/services/cbt-services" className="card-nets" style={{ borderLeft: '3px solid var(--color-nets-red)', textDecoration: 'none', display: 'block' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.5rem' }}>Computer-Based Testing (CBT) Services</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', marginBottom: '0.75rem' }}>
                  A modern, secure testing centre meeting international standards for exams and assessments.
                </p>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-nets-red)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Explore Service <ArrowRight size={13} />
                </span>
              </NavLink>

              <NavLink to="/services/it-outsourcing" className="card-nets" style={{ gridColumn: '1 / -1', borderLeft: '3px solid var(--color-nets-navy)', textDecoration: 'none', display: 'block' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.5rem' }}>IT Outsourcing & Technology Talent Solutions</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', marginBottom: '0.75rem' }}>
                  We identify, train, assess, match, and support vetted IT professionals across IT support, data analytics, software development, ERP, cloud, and cybersecurity.
                </p>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-nets-navy)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Explore Service <ArrowRight size={13} />
                </span>
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. OUR CBT CENTRE (Enterprise Dark Navy) ── */}
      <section className="section-py" style={{ background: 'var(--color-nets-navy-dark)', color: '#FFFFFF' }}>
        <div className="container-nets">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '2rem', alignItems: 'center' }}>
            <div>
              <div className="overline-dark">CERTIFICATION & ASSESSMENT</div>
              <h2 className="text-d3" style={{ color: '#FFFFFF', marginBottom: '0.75rem' }}>Certification & Secure CBT Centre</h2>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.85)', marginBottom: '1.25rem', lineHeight: 1.6 }}>
                Trusted by leading organizations including WAEC, JAMB, NETS, TeKnowledge, IHS, Kingshouse Learning Centre, and Funmy Clothing for secure assessments and technology talent.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.75rem', fontSize: '0.875rem', color: 'rgba(255,255,255,0.85)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={15} color="var(--color-nets-red)" /> Professional Certification Exams</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={15} color="var(--color-nets-red)" /> Recruitment Assessments</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={15} color="var(--color-nets-red)" /> Institutional Examinations</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={15} color="var(--color-nets-red)" /> Corporate & Digital Skills Assessments</li>
              </ul>
              <NavLink to="/about" className="btn-nets btn-nets-outline-white">
                Explore Our Facilities <ArrowRight size={16} />
              </NavLink>
            </div>

            <div>
              <img
                src="/cbt-centre.jpeg"
                alt="Modern CBT Centre Facility"
                style={{ width: '100%', borderRadius: 'var(--radius-sm)', height: '320px', objectFit: 'cover' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <img
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600"
                alt="Coding Lab"
                style={{ width: '100%', borderRadius: 'var(--radius-sm)', height: '150px', objectFit: 'cover' }}
              />
              <img
                src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=600"
                alt="UI/UX Design Room"
                style={{ width: '100%', borderRadius: 'var(--radius-sm)', height: '150px', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SUBSCRIBE CTA BANNER ── */}
      <section className="section-py" style={{ background: 'var(--color-nets-navy)', color: '#FFFFFF', textAlign: 'center' }}>
        <div className="container-nets" style={{ maxWidth: '640px' }}>
          <div className="overline-dark" style={{ justifyContent: 'center' }}>PARTNER WITH US</div>
          <h2 className="text-d3" style={{ color: '#FFFFFF', marginBottom: '0.75rem' }}>
            Let's Build Future-Ready Talent Together
          </h2>
          <p style={{ fontSize: '1rem', color: 'rgba(255, 255, 255, 0.85)', marginBottom: '2rem' }}>
            Receive updates on upcoming Digital Skills cohorts, Corporate Training programs, and CBT assessment schedules.
          </p>

          {subscribed ? (
            <div style={{ color: '#16A34A', fontSize: '1rem', fontWeight: 600, background: 'rgba(255,255,255,0.95)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
              ✓ Thanks for subscribing to SkillUp updates!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem', background: '#FFFFFF', padding: '6px', borderRadius: 'var(--radius-sm)' }}>
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ flex: 1, border: 'none', outline: 'none', padding: '0.5rem 1rem', fontSize: '0.9375rem', color: '#000' }}
              />
              <button type="submit" className="btn-nets btn-nets-red" style={{ padding: '0.625rem 1.5rem' }}>
                Subscribe Now
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
