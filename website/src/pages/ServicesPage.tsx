// ============================================================================
// SkillUp Academy Website — Services Overview Page
// Dedicated sections for all 5 core service pillars with Learn More links
// ============================================================================
import React from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { SERVICES_DATA } from '../data/servicesData'

export function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="section-py" style={{ background: 'var(--color-nets-navy-dark)', color: '#FFFFFF' }}>
        <div className="container-nets" style={{ textAlign: 'center', maxWidth: '780px' }}>
          <div className="overline-dark" style={{ justifyContent: 'center' }}>OUR OFFER • 5 CORE PILLARS</div>
          <h1 className="text-d2" style={{ color: '#FFFFFF', marginBottom: '1rem' }}>
            Comprehensive Digital Skills, Workforce &amp; Talent Solutions
          </h1>
          <p style={{ fontSize: '1.0625rem', color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.65 }}>
            From hands-on tech training and corporate upskilling to globally recognized certifications, secure Computer-Based Testing (CBT), and IT talent outsourcing—explore how SkillUp Academy drives measurable impact.
          </p>
        </div>
      </section>

      {/* Dedicated Section per Service */}
      {SERVICES_DATA.map((service, index) => {
        const isEven = index % 2 === 0
        const bg = isEven ? 'var(--color-nets-white)' : 'var(--color-nets-light)'
        const accentColor = index === 3 ? 'var(--color-nets-red)' : 'var(--color-nets-navy)'

        return (
          <section
            key={service.slug}
            id={service.slug}
            className="section-py"
            style={{
              background: bg,
              borderTop: '1px solid var(--color-nets-border)'
            }}
          >
            <div className="container-nets">
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.15fr 1fr',
                  gap: '3.5rem',
                  alignItems: 'start'
                }}
              >
                {/* Left: Service Narrative & CTA */}
                <div>
                  <div className="overline">{service.overline}</div>
                  <h2 className="text-d3" style={{ color: accentColor, marginBottom: '0.75rem' }}>
                    {service.title}
                  </h2>
                  <p style={{ fontSize: '1.0625rem', fontWeight: 500, color: 'var(--color-nets-text)', marginBottom: '1rem', lineHeight: 1.6 }}>
                    {service.subtitle}
                  </p>
                  <p style={{ fontSize: '0.9375rem', color: 'var(--color-nets-text-2)', marginBottom: '1.75rem', lineHeight: 1.75 }}>
                    {service.overview}
                  </p>

                  {/* Audience Pills */}
                  <div style={{ marginBottom: '2rem' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-nets-text-2)', marginBottom: '0.625rem' }}>
                      {service.audienceTitle}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {service.audiences.map((aud) => (
                        <span
                          key={aud}
                          style={{
                            fontSize: '0.8125rem',
                            padding: '0.375rem 0.75rem',
                            background: isEven ? 'var(--color-nets-light)' : '#FFFFFF',
                            border: '1px solid var(--color-nets-border)',
                            borderRadius: 'var(--radius-sm)',
                            color: 'var(--color-nets-text)'
                          }}
                        >
                          {aud}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <NavLink to={service.route} className="btn-nets btn-nets-primary">
                      Learn More <ArrowRight size={16} />
                    </NavLink>
                    <NavLink
                      to="/contact"
                      state={{ program: service.defaultInquiryProgram }}
                      className="btn-nets btn-nets-outline"
                    >
                      {service.ctaButtonText}
                    </NavLink>
                  </div>
                </div>

                {/* Right: Key Capabilities Card */}
                <div
                  className="card-nets"
                  style={{
                    background: isEven ? 'var(--color-nets-light)' : '#FFFFFF',
                    borderTop: `4px solid ${accentColor}`,
                    padding: '2rem'
                  }}
                >
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: accentColor, marginBottom: '0.5rem' }}>
                    KEY CAPABILITIES
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '1.25rem' }}>
                    {service.highlightsTitle}
                  </h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                    {service.highlights.slice(0, 6).map((item) => (
                      <li key={item.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <CheckCircle2 size={16} color={accentColor} style={{ flexShrink: 0, marginTop: '3px' }} />
                        <div>
                          <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--color-nets-text)' }}>
                            {item.title}
                          </div>
                          <div style={{ fontSize: '0.8125rem', color: 'var(--color-nets-text-2)', lineHeight: 1.5 }}>
                            {item.description}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {service.highlights.length > 6 && (
                    <div style={{ marginTop: '1rem', fontSize: '0.8125rem', color: accentColor, fontWeight: 600 }}>
                      + {service.highlights.length - 6} more disciplines on the full service page
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* Bottom CTA */}
      <section className="section-py" style={{ background: 'var(--color-nets-navy)', color: '#FFFFFF', textAlign: 'center' }}>
        <div className="container-nets" style={{ maxWidth: '640px' }}>
          <div className="overline-dark" style={{ justifyContent: 'center' }}>PARTNER WITH US</div>
          <h2 className="text-d3" style={{ color: '#FFFFFF', marginBottom: '0.75rem' }}>
            Let’s Build Future-Ready Talent Together
          </h2>
          <p style={{ fontSize: '1rem', color: 'rgba(255, 255, 255, 0.85)', marginBottom: '1.75rem' }}>
            Not sure which service fits your personal or organizational goals? Speak with our team today.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href="https://learn.skilluplearningacademy.com/cohorts"
              target="_blank"
              rel="noreferrer"
              className="btn-nets btn-nets-red"
            >
              Enroll in a Cohort <ArrowRight size={16} />
            </a>
            <NavLink to="/contact" className="btn-nets btn-nets-outline-white">
              Contact Our Team
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  )
}
