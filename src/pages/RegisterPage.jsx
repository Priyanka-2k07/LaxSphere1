import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import {
  Scale, Briefcase, GraduationCap, User, Moon, Sun,
  Mail, Lock, Eye, EyeOff, UserCircle, ArrowRight,
  Shield, Zap, BookOpen
} from 'lucide-react';

const roles = [
  { key: 'advocate', label: 'Advocate', icon: Briefcase, color: '#10B981',
    desc: 'Manage cases & clients' },
  { key: 'student', label: 'Law Student', icon: GraduationCap, color: '#8B5CF6',
    desc: 'Learn & analyze cases' },
  { key: 'client', label: 'Client', icon: User, color: '#C9A94E',
    desc: 'Track your legal matters' },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [selectedRole, setSelectedRole] = useState('advocate');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (!agreeTerms) {
      alert('Please agree to the Terms & Conditions.');
      return;
    }
    navigate('/login');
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
            Join India's Leading<br />
            Legal Platform
          </h2>
          <p className="auth-left-desc">
            Create your account and get instant access to AI-powered case analysis,
            secure communication, and a powerful legal toolkit.
          </p>

          <div className="auth-stats-row">
            <div className="auth-stat-chip">
              <Shield size={16} color="#C9A94E" />
              <div>
                <div className="stat-val">Secure</div>
                <div className="stat-lbl">Bank-grade encryption</div>
              </div>
            </div>
            <div className="auth-stat-chip">
              <Zap size={16} color="#C9A94E" />
              <div>
                <div className="stat-val">AI Tools</div>
                <div className="stat-lbl">Smart analysis</div>
              </div>
            </div>
            <div className="auth-stat-chip">
              <BookOpen size={16} color="#C9A94E" />
              <div>
                <div className="stat-val">Free</div>
                <div className="stat-lbl">Get started free</div>
              </div>
            </div>
          </div>
        </div>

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
          <h1 className="auth-heading">Create Account</h1>
          <p className="auth-subheading">Select your role and fill in your details</p>

          {/* Role Cards */}
          <div className="role-cards-row">
            {roles.map((r) => (
              <div
                key={r.key}
                className={`role-card-option ${r.key} ${selectedRole === r.key ? 'selected' : ''}`}
                onClick={() => setSelectedRole(r.key)}
              >
                <div className={`role-card-icon ${r.key}`}>
                  <r.icon size={20} />
                </div>
                <div className="role-card-label">{r.label}</div>
              </div>
            ))}
          </div>

          {/* Register Form */}
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="form-input-wrap">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
                <UserCircle size={17} className="form-input-icon" />
              </div>
            </div>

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
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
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

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div className="form-input-wrap">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                />
                <Lock size={17} className="form-input-icon" />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirm(!showConfirm)}
                  tabIndex={-1}
                >
                  {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <label className="terms-label">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />
              I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
            </label>

            <button type="submit" className={`auth-submit ${selectedRole}`}>
              Create {roles.find(r => r.key === selectedRole)?.label} Account
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="auth-divider">
            <span>Already registered?</span>
          </div>

          <div className="auth-footer">
            Have an account?{' '}
            <Link to="/login" className="form-link">Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
