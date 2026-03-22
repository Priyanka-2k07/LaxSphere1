import { useState } from 'react';
import {
  Briefcase, CheckCircle, Clock, Target, BookOpen, Award,
  AlertCircle, ChevronRight, Mic, Send, Check, Upload,
  Zap, Search as SearchIcon, Star, Trophy, TrendingUp
} from 'lucide-react';
import { studentProfile, studentCases, studentAchievements, studentNotifications } from '../../data/mockData';

export default function StudentDashboard() {
  const [checklist, setChecklist] = useState({ fir: true, identity: true, docs: false, issue: false, duplicates: false });
  const [aiInput, setAiInput] = useState('');
  const [showAiResult, setShowAiResult] = useState(false);
  const p = studentProfile;

  const stats = [
    { label: 'Assigned Cases', value: 12, icon: Briefcase, color: 'blue' },
    { label: 'Pending Reviews', value: 5, icon: Clock, color: 'orange' },
    { label: 'Completed Cases', value: 20, icon: CheckCircle, color: 'green' },
    { label: 'Performance Score', value: '85%', icon: Target, color: 'purple' },
  ];

  const toggleCheck = (key) => setChecklist(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div>
      {/* Welcome Header */}
      <div className="page-header animate-in">
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Welcome Back, Future Advocate</h1>
            <p className="page-subtitle">Analyze cases, verify facts, and assist in delivering justice. Keep up the great work, {p.name}!</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>{p.institution}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{p.semester} • {p.level}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className={`stat-card ${s.color} animate-in animate-in-delay-${i + 1}`}>
            <div className="stat-card-header">
              <div className={`stat-card-icon ${s.color}`}><s.icon size={20} /></div>
            </div>
            <div className="stat-card-value">{s.value}</div>
            <div className="stat-card-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 32 }}>
        {/* Assigned Cases */}
        <div className="card animate-in">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 className="section-title">Assigned Cases</h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead><tr><th>Case ID</th><th>Issue</th><th>Priority</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {studentCases.map((c, i) => (
                  <tr key={i}>
                    <td><span style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>{c.id}</span></td>
                    <td style={{ maxWidth: 200 }}>
                      <div style={{ fontSize: '0.8125rem', fontWeight: 500 }}>{c.issue}</div>
                      <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', marginTop: 2 }}>{c.category} Law</div>
                    </td>
                    <td><span className={`badge ${c.priority}`}>{c.priority}</span></td>
                    <td><span className={`badge ${c.status}`}><span className="badge-dot-indicator" />{c.status}</span></td>
                    <td><button className="btn btn-sm btn-outline"><SearchIcon size={12} /> Analyze</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Analysis Assistant */}
        <div className="card animate-in animate-in-delay-1">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Zap size={18} style={{ color: 'var(--color-gold)' }} /> AI Analysis Assistant
            </h3>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <input className="input-field" placeholder="Describe the legal issue or paste case text..."
                value={aiInput} onChange={e => setAiInput(e.target.value)}
                style={{ flex: 1 }} />
              <button className="btn btn-outline" style={{ borderRadius: 10, padding: '8px 12px' }}><Mic size={16} /></button>
              <button className="btn btn-gold" onClick={() => setShowAiResult(true)} style={{ borderRadius: 10 }}><Send size={14} /></button>
            </div>
            {showAiResult && (
              <div style={{ background: 'var(--bg-tertiary)', borderRadius: 12, padding: 16, fontSize: '0.8125rem', animation: 'slideUp 300ms ease' }}>
                <div style={{ fontWeight: 700, marginBottom: 8, color: 'var(--color-gold)' }}>Analysis Result</div>
                <div style={{ marginBottom: 6 }}><strong>Category:</strong> Criminal Law — Domestic Violence</div>
                <div style={{ marginBottom: 6 }}><strong>Key Points:</strong> Section 498A IPC applies; FIR already filed; evidence of physical and emotional harm documented.</div>
                <div style={{ marginBottom: 6 }}><strong>Suggested Actions:</strong> Verify medical reports, confirm witness statements, check for prior complaints.</div>
                <div style={{ color: 'var(--color-warning)' }}><AlertCircle size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} /><strong>Missing:</strong> Medical examination report not yet uploaded.</div>
              </div>
            )}
            {!showAiResult && (
              <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-tertiary)', fontSize: '0.8125rem' }}>
                Enter a legal issue above and the AI will analyze the case category, key points, and recommended actions.
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 32 }}>
        {/* Verification Checklist */}
        <div className="card animate-in">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 className="section-title">Case Verification Checklist</h3>
          </div>
          <div className="card-body">
            {[
              { key: 'fir', label: 'FIR copy verified and cross-referenced' },
              { key: 'identity', label: 'Client identity confirmed via Aadhaar/PAN' },
              { key: 'docs', label: 'All supporting documents uploaded' },
              { key: 'issue', label: 'Legal issue clearly identified and categorized' },
              { key: 'duplicates', label: 'No duplicate entries in database' },
            ].map(item => (
              <div key={item.key} className="checklist-item" onClick={() => toggleCheck(item.key)} style={{ cursor: 'pointer' }}>
                <div className={`checkbox ${checklist[item.key] ? 'checked' : ''}`}>
                  {checklist[item.key] && <Check size={13} />}
                </div>
                <span style={{ fontSize: '0.875rem', color: checklist[item.key] ? 'var(--text-tertiary)' : 'var(--text-primary)', textDecoration: checklist[item.key] ? 'line-through' : 'none' }}>
                  {item.label}
                </span>
              </div>
            ))}
            <button className="btn btn-gold" style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}>
              <CheckCircle size={15} /> Mark as Verified
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="card animate-in animate-in-delay-1">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 className="section-title">Notifications</h3>
          </div>
          {studentNotifications.map((n, i) => (
            <div key={i} className="notification-item">
              <div className="notification-icon" style={{
                background: n.type === 'success' ? 'var(--color-success-bg)' : n.type === 'warning' ? 'var(--color-warning-bg)' : 'var(--color-info-bg)',
                color: n.type === 'success' ? 'var(--color-success)' : n.type === 'warning' ? 'var(--color-warning)' : 'var(--color-info)'
              }}>
                {n.type === 'success' ? <CheckCircle size={16} /> : n.type === 'warning' ? <AlertCircle size={16} /> : <Briefcase size={16} />}
              </div>
              <div className="notification-content">
                <div className="notification-text">{n.text}</div>
                <div className="notification-time">{n.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Tracker & Achievements */}
      <div className="grid-2" style={{ marginBottom: 32 }}>
        <div className="card animate-in">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <TrendingUp size={18} style={{ color: 'var(--color-gold)' }} /> Progress Tracker
            </h3>
          </div>
          <div className="card-body">
            <div className="progress-bar-container">
              <div className="progress-bar-label"><span>Accuracy Rate</span><span style={{ fontWeight: 700 }}>{p.accuracy}%</span></div>
              <div className="progress-bar-track"><div className="progress-bar-fill" style={{ width: `${p.accuracy}%` }} /></div>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar-label"><span>Verification Success</span><span style={{ fontWeight: 700 }}>{p.verificationRate}%</span></div>
              <div className="progress-bar-track"><div className="progress-bar-fill green" style={{ width: `${p.verificationRate}%` }} /></div>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar-label"><span>Cases Completed</span><span style={{ fontWeight: 700 }}>20 / 32</span></div>
              <div className="progress-bar-track"><div className="progress-bar-fill blue" style={{ width: '62.5%' }} /></div>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar-label"><span>Badge Progress</span><span style={{ fontWeight: 700 }}>4 / 6</span></div>
              <div className="progress-bar-track"><div className="progress-bar-fill" style={{ width: '66.7%' }} /></div>
            </div>
          </div>
        </div>

        {/* Learning Panel */}
        <div className="card animate-in animate-in-delay-1">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <BookOpen size={18} style={{ color: 'var(--color-gold)' }} /> Learning Resources
            </h3>
          </div>
          <div className="card-body">
            {[
              { title: 'Understanding Section 498A IPC', tag: 'Criminal Law', desc: 'Key elements of domestic violence cases and burden of proof analysis.' },
              { title: 'FIR vs. Complaint: Know the Difference', tag: 'Procedure', desc: 'When to file an FIR and when a formal complaint is sufficient.' },
              { title: 'Bail Application Essentials', tag: 'Practice Tips', desc: 'Drafting effective bail applications — grounds, format, and case law.' },
              { title: 'Consumer Protection Act 2019', tag: 'Consumer Law', desc: 'Overview of recent amendments and e-commerce dispute resolution.' },
            ].map((l, i) => (
              <div key={i} style={{ padding: '12px 0', borderBottom: i < 3 ? '1px solid var(--border-color-light)' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{l.title}</div>
                  <span className="badge ongoing">{l.tag}</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: 4 }}>{l.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="section-header"><h3 className="section-title">Achievements</h3></div>
      <div className="achievements-grid" style={{ marginBottom: 32 }}>
        {studentAchievements.map((a, i) => (
          <div key={i} className={`achievement-card ${a.earned ? 'earned' : ''} animate-in`} style={{ animationDelay: `${i * 50}ms` }}>
            <div className="achievement-icon">{a.icon}</div>
            <div className="achievement-name">{a.name}</div>
            <div className="achievement-desc">{a.desc}</div>
            {!a.earned && <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', marginTop: 6 }}>🔒 Locked</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
