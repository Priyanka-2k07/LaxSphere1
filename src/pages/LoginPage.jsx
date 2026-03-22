import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import {
  Scale, Briefcase, GraduationCap, User, Moon, Sun,
  Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle, Users, Globe
} from 'lucide-react';

const roles = [
  { key: 'advocate', label: 'Advocate', icon: Briefcase, color: '#10B981' },
  { key: 'student', label: 'Law Student', icon: GraduationCap, color: '#8B5CF6' },
  { key: 'client', label: 'Client', icon: User, color: '#C9A94E' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [activeRole, setActiveRole] = useState('advocate');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/${activeRole}`);
  };

  return (
    <div className="auth-wrapper">
      {/* ============ LEFT PANEL ============ */}
      <div className="auth-left">
        <div className="auth-left-content">
          <div className="auth-brand">
            <div className="auth-brand-icon">
              <Scale size={22} color="#0B1D3A" />
            </div>
            <div className="auth-brand-name">
              Lex<span>Sphere</span>
            </div>
          </div>

          <h2 className="auth-left-title">
            Welcome Back to<br />
            Your Legal Hub
          </h2>
          <p className="auth-left-desc">
            Access your personalized dashboard, manage cases, and collaborate
            with legal professionals — all in one secure platform.
          </p>

          <div className="auth-stats-row">
            <div className="auth-stat-chip">
              <CheckCircle size={16} color="#C9A94E" />
              <div>
                <div className="stat-val">2,400+</div>
                <div className="stat-lbl">Cases Resolved</div>
              </div>
            </div>
            <div className="auth-stat-chip">
              <Users size={16} color="#C9A94E" />
              <div>
                <div className="stat-val">850+</div>
                <div className="stat-lbl">Advocates</div>
              </div>
            </div>
            <div className="auth-stat-chip">
              <Globe size={16} color="#C9A94E" />
              <div>
                <div className="stat-val">15+</div>
                <div className="stat-lbl">States</div>
              </div>
            </div>
          </div>
        </div>

        {/* Theme toggle on left panel */}
        <button
          onClick={toggleTheme}
          style={{
            position: 'absolute', top: 24, right: 24,
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 10, padding: 8,
            color: 'rgba(255,255,255,0.7)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 250ms ease',
          }}
        >
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>
      </div>

      {/* ============ RIGHT PANEL ============ */}
      <div className="auth-right">
        <div className="auth-form-container">
          <h1 className="auth-heading">Sign In</h1>
          <p className="auth-subheading">Choose your role and sign in to continue</p>

          {/* Role Tabs */}
          <div className="role-tabs">
            {roles.map((r) => (
              <button
                key={r.key}
                className={`role-tab ${r.key} ${activeRole === r.key ? 'active' : ''}`}
                onClick={() => setActiveRole(r.key)}
              >
                <r.icon size={16} />
                {r.label}
              </button>
            ))}
          </div>

          {/* Login Form */}
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="form-input-wrap">
                <input
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Mail size={17} className="form-input-icon" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="form-input-wrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Lock size={17} className="form-input-icon" />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div className="form-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>
              <button type="button" className="form-link">Forgot Password?</button>
            </div>

            <button type="submit" className={`auth-submit ${activeRole}`}>
              Sign In as {roles.find(r => r.key === activeRole)?.label}
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="auth-divider">
            <span>New to LexSphere?</span>
          </div>

          <div className="auth-footer">
            Don't have an account?{' '}
            <Link to="/register" className="form-link">Create Account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
