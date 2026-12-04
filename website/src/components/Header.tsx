// ============================================================================
// SkillUp Academy Website — Deep Blue Header Navigation (Reference Style)
// Source UI Design System: ~/Downloads/nets-logistics/frontend
// ============================================================================
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, LogIn, ArrowRight, GraduationCap, ChevronDown } from 'lucide-react'
import { SERVICES_DATA } from '../data/servicesData'

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  const navItems = [
    { to: '/', label: 'Home', end: true },
    { to: '/about', label: 'About Us' },
    { to: '/courses', label: 'Courses' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <header className="header-nets">
      <div className="container-nets">
        <div className="header-nets-inner">
          {/* Logo */}
          <NavLink to="/" className="logo-nets">
            <img src="/logo.avif" alt="SkillUp Academy logo" className="logo-nets-img" style={{ filter: 'brightness(0) invert(1)' }} />
          </NavLink>

          {/* Desktop Nav Links */}
          <nav>
            <ul className="nav-links-nets">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `nav-link-nets${isActive ? ' active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li
                style={{ position: 'relative' }}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <NavLink
                  to="/services"
                  onClick={() => setServicesOpen(false)}
                  className={({ isActive }) => `nav-link-nets${isActive ? ' active' : ''}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  Services <ChevronDown size={14} />
                </NavLink>
                {servicesOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      minWidth: '280px',
                      background: '#FFFFFF',
                      borderRadius: 'var(--radius-sm)',
                      boxShadow: 'var(--shadow-card-lg)',
                      border: '1px solid var(--color-nets-border)',
                      padding: '0.5rem 0',
                      zIndex: 100
                    }}
                  >
                    {SERVICES_DATA.map((service) => (
                      <NavLink
                        key={service.slug}
                        to={service.route}
                        onClick={() => setServicesOpen(false)}
                        style={({ isActive }) => ({
                          display: 'block',
                          padding: '0.625rem 1rem',
                          fontSize: '0.875rem',
                          fontWeight: isActive ? 600 : 500,
                          color: isActive ? 'var(--color-nets-red)' : 'var(--color-nets-text)',
                          textDecoration: 'none',
                          borderBottom: '1px solid var(--color-nets-light)'
                        })}
                      >
                        {service.title}
                      </NavLink>
                    ))}
                  </div>
                )}
              </li>
            </ul>
          </nav>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <a
              href="https://learn.skilluplearningacademy.com"
              target="_blank"
              rel="noreferrer"
              className="btn-nets btn-nets-outline-white"
              style={{ padding: '0.5rem 0.875rem', fontSize: '0.875rem' }}
            >
              <GraduationCap size={15} /> LMS Portal
            </a>
            <a
              href="https://kids.skilluplearningacademy.com"
              target="_blank"
              rel="noreferrer"
              className="btn-nets btn-nets-outline-white"
              style={{ padding: '0.5rem 0.875rem', fontSize: '0.875rem' }}
            >
              <LogIn size={15} /> Kid's Portal
            </a>
            <a
              href="https://learn.skilluplearningacademy.com/cohorts"
              target="_blank"
              rel="noreferrer"
              className="btn-nets btn-nets-red"
              style={{ padding: '0.5rem 1.125rem', fontSize: '0.875rem' }}
            >
              Enroll Now <ArrowRight size={15} />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="mobile-toggle-nets"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer-nets">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `nav-link-nets${isActive ? ' active' : ''}`}
              style={{ fontSize: '1.125rem', padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}
            >
              {item.label}
            </NavLink>
          ))}
          <div style={{ padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
            <NavLink
              to="/services"
              onClick={() => setMobileOpen(false)}
              className="nav-link-nets"
              style={{ display: 'block', fontSize: '1.125rem', marginBottom: '0.5rem' }}
            >
              Services
            </NavLink>
            {SERVICES_DATA.map((service) => (
              <NavLink
                key={service.slug}
                to={service.route}
                onClick={() => setMobileOpen(false)}
                className="nav-link-nets"
                style={{ display: 'block', fontSize: '0.9375rem', padding: '0.4rem 0 0.4rem 0.75rem' }}
              >
                {service.title}
              </NavLink>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
            <a
              href="https://learn.skilluplearningacademy.com"
              target="_blank"
              rel="noreferrer"
              className="btn-nets btn-nets-outline-white"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <GraduationCap size={16} /> LMS Portal
            </a>
            <a
              href="https://kids.skilluplearningacademy.com"
              target="_blank"
              rel="noreferrer"
              className="btn-nets btn-nets-outline-white"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <LogIn size={16} /> Kid's Portal
            </a>
            <a
              href="https://learn.skilluplearningacademy.com/cohorts"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="btn-nets btn-nets-red"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Enroll Now <ArrowRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
