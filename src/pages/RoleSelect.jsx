import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import {
  Scale, Briefcase, GraduationCap, User, Moon, Sun, ArrowRight,
  Shield, Zap, Globe, CheckCircle, Users, BookOpen, TrendingUp, LogIn, UserPlus
} from 'lucide-react';

export default function RoleSelect() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const roles = [
    {
      key: 'advocate', label: 'Advocate', icon: Briefcase,
      desc: 'Manage cases, clients, and your legal team from a powerful command center.',
      color: '#10B981', gradient: 'linear-gradient(135deg, #0B1D3A 0%, #1E3A6E 100%)',
      features: ['Case Management', 'Client Tracking', 'Team Oversight'],
    },
    {
      key: 'student', label: 'Law Student', icon: GraduationCap,
      desc: 'Analyze cases, verify facts, and build your legal expertise with AI assistance.',
      color: '#8B5CF6', gradient: 'linear-gradient(135deg, #1E1045 0%, #3B2080 100%)',
      features: ['AI Analysis', 'Case Verification', 'Learning Paths'],
    },
    {
      key: 'client', label: 'Client', icon: User,
      desc: 'Submit cases, track hearings, communicate with advocates, and get legal guidance.',
      color: '#C9A94E', gradient: 'linear-gradient(135deg, #2D1F00 0%, #5C4200 100%)',
      features: ['Case Tracking', 'Advocate Chat', 'Hearing Alerts'],
    },
  ];

  const trustStats = [
    { value: '2,400+', label: 'Cases Resolved', icon: CheckCircle },
    { value: '850+', label: 'Advocates', icon: Users },
    { value: '15+', label: 'States Covered', icon: Globe },
    { value: '98%', label: 'Satisfaction', icon: TrendingUp },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', position: 'relative', overflowX: 'hidden' }}>
      {/* Nav Strip */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 40px', position: 'relative', zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38, height: 38,
            background: 'linear-gradient(135deg, #C9A94E, #E2C76B)',
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Scale size={18} color="#0B1D3A" />
          </div>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.375rem', fontWeight: 700 }}>
            Lex<span style={{ color: 'var(--color-gold)' }}>Sphere</span>
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button className="btn btn-ghost" style={{ fontSize: '0.8125rem' }}>About</button>
          <button className="btn btn-ghost" style={{ fontSize: '0.8125rem' }}>Features</button>
          <button className="btn btn-ghost" style={{ fontSize: '0.8125rem' }}>Contact</button>
          <button className="btn btn-outline" onClick={() => navigate('/login')}
            style={{ fontSize: '0.8125rem', borderRadius: 10, padding: '8px 18px', marginLeft: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
            <LogIn size={15} /> Login
          </button>
          <button className="btn btn-gold" onClick={() => navigate('/register')}
            style={{ fontSize: '0.8125rem', borderRadius: 10, padding: '8px 18px', display: 'flex', alignItems: 'center', gap: 6 }}>
            <UserPlus size={15} /> Register
          </button>
          <button className="theme-toggle" onClick={toggleTheme} style={{ marginLeft: 4 }}>
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>
      </nav>

      {/* ====== HERO SECTION ====== */}
      <section style={{
        position: 'relative',
        padding: '60px 40px 80px',
        textAlign: 'center',
        overflow: 'hidden',
      }}>
        {/* Background glow orbs */}
        <div style={{
          position: 'absolute', top: -120, left: '25%', width: 420, height: 420,
          background: 'radial-gradient(circle, rgba(201,169,78,0.10) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none', filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', top: -60, right: '15%', width: 320, height: 320,
          background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none', filter: 'blur(40px)',
        }} />

        {/* Badge */}
        <div className="animate-in" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 18px', borderRadius: 999,
          background: 'var(--color-gold-dim)', color: 'var(--color-gold)',
          fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.5px',
          marginBottom: 28, border: '1px solid rgba(201,169,78,0.2)',
        }}>
          <Zap size={13} /> Trusted by 2,400+ legal professionals across India
        </div>

        {/* Main headline */}
        <h1 className="animate-in animate-in-delay-1" style={{
          fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
          fontWeight: 700, lineHeight: 1.15, letterSpacing: '-1.5px',
          maxWidth: 780, margin: '0 auto 20px',
        }}>
          Justice Made{' '}
          <span style={{
            background: 'linear-gradient(135deg, #C9A94E, #E2C76B)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Accessible
          </span>
          ,<br />
          Intelligence Made{' '}
          <span style={{
            background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Practical
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="animate-in animate-in-delay-2" style={{
          fontSize: 'clamp(1rem, 1.8vw, 1.1875rem)',
          color: 'var(--text-secondary)', maxWidth: 580,
          margin: '0 auto 36px', lineHeight: 1.7,
        }}>
          The all-in-one legal platform connecting advocates, law students, and clients
          with AI-powered case analysis, real-time tracking, and seamless communication.
        </p>

        {/* CTA Buttons */}
        <div className="animate-in animate-in-delay-3" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
          marginBottom: 56, flexWrap: 'wrap',
        }}>
          <button className="btn btn-gold btn-lg" onClick={() => document.getElementById('roles')?.scrollIntoView({ behavior: 'smooth' })}
            style={{ borderRadius: 14, fontSize: '0.9375rem', padding: '14px 32px' }}>
            Get Started Free <ArrowRight size={16} />
          </button>
          <button className="btn btn-outline btn-lg"
            style={{ borderRadius: 14, fontSize: '0.9375rem', padding: '14px 32px' }}>
            <BookOpen size={16} /> Watch Demo
          </button>
        </div>

        {/* Trust stats strip */}
        <div className="animate-in animate-in-delay-4" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0,
          maxWidth: 700, margin: '0 auto',
          background: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
          borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-sm)',
        }}>
          {trustStats.map((s, i) => (
            <div key={i} style={{
              flex: 1, padding: '18px 12px', textAlign: 'center',
              borderRight: i < trustStats.length - 1 ? '1px solid var(--border-color)' : 'none',
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                marginBottom: 4,
              }}>
                <s.icon size={14} style={{ color: 'var(--color-gold)' }} />
                <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px' }}>
                  {s.value}
                </span>
              </div>
              <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====== FEATURE HIGHLIGHTS ====== */}
      <section style={{
        padding: '0 40px 48px', maxWidth: 960, margin: '0 auto',
      }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20,
        }}>
          {[
            { icon: Zap, title: 'AI-Powered Analysis', desc: 'Instant case categorization, severity assessment, and recommended legal actions.', color: '#C9A94E' },
            { icon: Shield, title: 'Secure & Encrypted', desc: 'Bank-grade encryption for all documents, communications, and case data.', color: '#3B82F6' },
            { icon: Globe, title: 'Multi-Language Support', desc: 'Full platform support in 12+ Indian languages with voice input accessibility.', color: '#8B5CF6' },
          ].map((f, i) => (
            <div key={i} className="animate-in" style={{
              animationDelay: `${i * 70}ms`,
              padding: '28px 24px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: 16,
              transition: 'all 250ms ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = f.color + '30'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{
                width: 42, height: 42, borderRadius: 11,
                background: f.color + '15', color: f.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 16,
              }}>
                <f.icon size={20} />
              </div>
              <h4 style={{ fontWeight: 700, fontSize: '0.9375rem', marginBottom: 6 }}>{f.title}</h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ====== ROLE SELECTION ====== */}
      <section id="roles" style={{
        padding: '48px 40px 40px', maxWidth: 960, margin: '0 auto',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <h2 className="animate-in" style={{
            fontFamily: 'var(--font-serif)', fontSize: '1.875rem',
            fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 10,
          }}>
            Choose Your Dashboard
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
            Each role gets a purpose-built experience tailored to their workflow.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {roles.map((r, i) => (
            <div key={r.key} onClick={() => navigate(`/${r.key}`)}
              className="animate-in"
              style={{
                animationDelay: `${i * 80}ms`,
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 20,
                padding: '32px 28px',
                cursor: 'pointer',
                transition: 'all 250ms cubic-bezier(0.4,0,0.2,1)',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(11,29,58,0.12)'; e.currentTarget.style.borderColor = r.color + '40'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--border-color)'; }}
            >
              <div style={{
                width: 56, height: 56, borderRadius: 15, background: r.gradient,
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
              }}>
                <r.icon size={24} color={r.color} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 8, fontFamily: 'var(--font-serif)' }}>
                {r.label}
              </h3>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 18 }}>
                {r.desc}
              </p>

              {/* Feature chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                {r.features.map((f, fi) => (
                  <span key={fi} style={{
                    fontSize: '0.6875rem', fontWeight: 600,
                    padding: '3px 10px', borderRadius: 99,
                    background: r.color + '12', color: r.color,
                    border: `1px solid ${r.color}20`,
                  }}>{f}</span>
                ))}
              </div>

              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: '0.8125rem', fontWeight: 600, color: r.color,
              }}>
                Enter Dashboard <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        textAlign: 'center', padding: '32px 40px 28px',
        borderTop: '1px solid var(--border-color)', marginTop: 32,
      }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
          © 2025 LexSphere. Built for accessible justice. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
