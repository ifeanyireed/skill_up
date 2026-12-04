// ============================================================================
// SkillUp Academy Website — Dedicated Service Detail Page
// ============================================================================
import React from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ArrowLeft } from 'lucide-react'
import { ServiceItem } from '../data/servicesData'

interface ServicePageProps {
  service: ServiceItem
}

export function ServicePage({ service }: ServicePageProps) {
  return (
    <div>
      {/* Hero */}
      <section className="section-py" style={{ background: 'var(--color-nets-navy-dark)', color: '#FFFFFF' }}>
        <div className="container-nets" style={{ maxWidth: '820px' }}>
          <NavLink
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8125rem',
              color: 'rgba(255,255,255,0.75)',
              marginBottom: '1.25rem',
              textDecoration: 'none'
            }}
          >
            <ArrowLeft size={14} /> Back to Home
          </NavLink>
          <div className="overline-dark">{service.overline}</div>
          <h1 className="text-d2" style={{ color: '#FFFFFF', marginBottom: '1rem' }}>
            {service.title}
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'rgba(255, 255, 255, 0.85)', marginBottom: '2rem', lineHeight: 1.6 }}>
            {service.subtitle}
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <NavLink to="/contact" state={{ program: service.defaultInquiryProgram }} className="btn-nets btn-nets-red">
              {service.ctaButtonText} <ArrowRight size={16} />
            </NavLink>
            <NavLink to="/courses" className="btn-nets btn-nets-outline-white">
              View All Programs
            </NavLink>
          </div>
        </div>
      </section>

      {/* Overview & Audience */}
      <section className="section-py" style={{ background: 'var(--color-nets-white)' }}>
        <div className="container-nets">
          <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: '3rem', alignItems: 'start' }}>
            <div>
              <div className="overline">SERVICE OVERVIEW</div>
              <h2 className="text-d3" style={{ color: 'var(--color-nets-navy)', marginBottom: '1rem' }}>
                How We Deliver Value
              </h2>
              <p style={{ fontSize: '1.0625rem', color: 'var(--color-nets-text-2)', lineHeight: 1.75 }}>
                {service.overview}
              </p>
            </div>

            <div className="card-nets" style={{ background: 'var(--color-nets-light)', borderLeft: '4px solid var(--color-nets-red)', padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '1rem' }}>
                {service.audienceTitle}
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {service.audiences.map((aud) => (
                  <li key={aud} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9375rem', color: 'var(--color-nets-text-2)' }}>
                    <CheckCircle2 size={16} color="var(--color-nets-red)" /> {aud}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="section-py" style={{ background: 'var(--color-nets-light)', borderTop: '1px solid var(--color-nets-border)', borderBottom: '1px solid var(--color-nets-border)' }}>
        <div className="container-nets">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 3rem' }}>
            <div className="overline" style={{ justifyContent: 'center' }}>CAPABILITIES</div>
            <h2 className="text-d3" style={{ color: 'var(--color-nets-text)' }}>{service.highlightsTitle}</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {service.highlights.map((item) => (
              <div key={item.title} className="card-nets" style={{ borderTop: '3px solid var(--color-nets-navy)' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.5rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', lineHeight: 1.6 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section-py" style={{ background: 'var(--color-nets-white)' }}>
        <div className="container-nets">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 3rem' }}>
            <div className="overline" style={{ justifyContent: 'center' }}>METHODOLOGY</div>
            <h2 className="text-d3" style={{ color: 'var(--color-nets-text)' }}>{service.processTitle}</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {service.processSteps.map((step) => (
              <div key={step.step} className="card-nets" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-nets-red)', marginBottom: '0.5rem' }}>
                  {step.step}
                </div>
                <h3 style={{ fontSize: '1.0625rem', fontWeight: 600, color: 'var(--color-nets-text)', marginBottom: '0.375rem' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-py" style={{ background: 'var(--color-nets-navy)', color: '#FFFFFF', textAlign: 'center' }}>
        <div className="container-nets" style={{ maxWidth: '640px' }}>
          <h2 className="text-d3" style={{ color: '#FFFFFF', marginBottom: '0.75rem' }}>
            {service.ctaTitle}
          </h2>
          <p style={{ fontSize: '1rem', color: 'rgba(255, 255, 255, 0.85)', marginBottom: '1.75rem' }}>
            {service.ctaDescription}
          </p>
          <NavLink to="/contact" state={{ program: service.defaultInquiryProgram }} className="btn-nets btn-nets-red">
            {service.ctaButtonText} <ArrowRight size={16} />
          </NavLink>
        </div>
      </section>
    </div>
  )
}
