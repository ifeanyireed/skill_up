// ============================================================================
// SkillUp Academy Website — Pricing Page (NETS Swiss Enterprise Design System)
// Source UI Design System: ~/Downloads/nets-logistics/frontend
// ============================================================================
import React from 'react'
import { NavLink } from 'react-router-dom'
import { CheckCircle2, ArrowRight } from 'lucide-react'

export function PricingPage() {
  return (
    <div>
      <section className="section-py" style={{ background: 'var(--color-nets-navy-dark)', color: '#FFFFFF' }}>
        <div className="container-nets" style={{ textAlign: 'center', maxWidth: '720px' }}>
          <div className="overline-dark" style={{ justifyContent: 'center' }}>FLEXIBLE TRAINING & ASSESSMENT PLANS</div>
          <h1 className="text-d2" style={{ color: '#FFFFFF', marginBottom: '1rem' }}>Training & Corporate Plans</h1>
          <p style={{ fontSize: '1.0625rem', color: 'rgba(255, 255, 255, 0.85)' }}>
            Flexible options for individuals, corporate teams, educational institutions, and certification candidates at our Raji Rasaki and Festac CBT hubs.
          </p>
        </div>
      </section>

      <section className="section-py" style={{ background: 'var(--color-nets-light)' }}>
        <div className="container-nets">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {/* Plan 1 */}
            <div className="card-nets" style={{ textAlign: 'center', padding: '2.5rem 1.75rem', borderTop: '3px solid var(--color-nets-border)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-nets-text-2)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                INDIVIDUALS
              </div>
              <h3 style={{ fontSize: '1.375rem', fontWeight: 600, marginTop: '0.5rem', color: 'var(--color-nets-text)' }}>Digital Skills Academy</h3>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-nets-navy)', margin: '1rem 0 0.25rem' }}>Cohort Tuition</div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', marginBottom: '1.5rem' }}>
                For students, graduates, NYSC members, job seekers, and career changers.
              </p>

              <ul style={{ listStyle: 'none', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem', fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-navy)" /> Choice of 9 Core Digital Programs
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-navy)" /> Instructor-Led & Hands-On Sessions
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-navy)" /> Real-Life Projects & Case Studies
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-navy)" /> Certification Prep & Post-Training Support
                </li>
              </ul>

              <NavLink to="/contact" className="btn-nets btn-nets-outline" style={{ width: '100%' }}>
                Request Program Fee
              </NavLink>
            </div>

            {/* Plan 2 Featured */}
            <div className="card-nets" style={{ textAlign: 'center', padding: '2.5rem 1.75rem', border: '2px solid var(--color-nets-red)', position: 'relative', boxShadow: 'var(--shadow-card-lg)' }}>
              <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: 'var(--color-nets-red)', color: '#fff', fontSize: '0.6875rem', fontWeight: 800, padding: '3px 12px', borderRadius: '2px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                ENTERPRISE
              </div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-nets-red)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                ORGANIZATIONS & TEAMS
              </div>
              <h3 style={{ fontSize: '1.375rem', fontWeight: 600, marginTop: '0.5rem', color: 'var(--color-nets-text)' }}>Corporate Learning & IT Outsourcing</h3>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-nets-navy)', margin: '1rem 0 0.25rem' }}>Custom Proposal</div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', marginBottom: '1.5rem' }}>
                Workforce upskilling, dedicated IT staffing, and technology talent outsourcing for organizations.
              </p>

              <ul style={{ listStyle: 'none', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem', fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-red)" /> On-Site, Virtual, or Hybrid Training
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-red)" /> IT Personnel Outsourcing & Dedicated Staffing
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-red)" /> Recruitment, Placement & Internship Pipelines
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-red)" /> Pre & Post-Training Skill Assessments
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-red)" /> Ongoing Technical & Performance Support
                </li>
              </ul>

              <NavLink to="/contact" className="btn-nets btn-nets-red" style={{ width: '100%' }}>
                Request Enterprise Proposal <ArrowRight size={16} />
              </NavLink>
            </div>

            {/* Plan 3 */}
            <div className="card-nets" style={{ textAlign: 'center', padding: '2.5rem 1.75rem', borderTop: '3px solid var(--color-nets-border)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-nets-text-2)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                TESTING & EXAMS
              </div>
              <h3 style={{ fontSize: '1.375rem', fontWeight: 600, marginTop: '0.5rem', color: 'var(--color-nets-text)' }}>Certification & CBT Centre</h3>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-nets-navy)', margin: '1rem 0 0.25rem' }}>Per-Session / Institutional</div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-nets-text-2)', marginBottom: '1.5rem' }}>
                Secure Computer-Based Testing and global certification preparation.
              </p>

              <ul style={{ listStyle: 'none', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem', fontSize: '0.875rem', color: 'var(--color-nets-text-2)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-navy)" /> Professional Certification Exams
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-navy)" /> Recruitment & Institutional Assessments
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-navy)" /> Corporate & Digital Skills Testing
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--color-nets-navy)" /> International Standard Security & Invigilation
                </li>
              </ul>

              <NavLink to="/contact" className="btn-nets btn-nets-outline" style={{ width: '100%' }}>
                Book CBT Assessment
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
