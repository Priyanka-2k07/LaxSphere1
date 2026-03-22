import { useState } from 'react';
import {
  Briefcase, CheckCircle, Clock, Award, MapPin, Scale, Calendar,
  User, Eye, X, FileText, MessageSquare, ChevronRight, TrendingUp
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { advocateProfile, advocateCases, advocateClients, advocateTeam, caseTimeline, chartData } from '../../data/mockData';

export default function AdvocateDashboard() {
  const [selectedCase, setSelectedCase] = useState(null);
  const [caseFilter, setCaseFilter] = useState('all');
  const p = advocateProfile;

  const filteredCases = caseFilter === 'all' ? advocateCases
    : advocateCases.filter(c => c.status === caseFilter);

  const stats = [
    { label: 'Active Cases', value: advocateCases.filter(c => c.status !== 'completed').length, icon: Briefcase, color: 'green', trend: '+2 this month', trendType: 'up' },
    { label: 'Completed Cases', value: p.casesWon, icon: CheckCircle, color: 'blue', trend: '88% win rate', trendType: 'up' },
    { label: 'Pending Requests', value: 3, icon: Clock, color: 'orange', trend: '2 urgent', trendType: 'down' },
    { label: 'Years of Experience', value: p.experience, icon: Award, color: 'gold', trend: 'Since 2012', trendType: 'up' },
  ];

  return (
    <div>
      {/* Profile Card */}
      <div className="profile-card animate-in">
        <div className="profile-avatar-lg">{p.initials}</div>
        <div className="profile-info">
          <h2>{p.name}</h2>
          <div className="profile-meta">
            <span className="profile-meta-item"><Scale size={15} />{p.specialization}</span>
            <span className="profile-meta-item"><MapPin size={15} />{p.location}</span>
            <span className="profile-meta-item"><Award size={15} />{p.experience} Years Experience</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className={`stat-card ${s.color} animate-in animate-in-delay-${i + 1}`}>
            <div className="stat-card-header">
              <div className={`stat-card-icon ${s.color}`}><s.icon size={20} /></div>
              <span className={`stat-card-trend ${s.trendType}`}>{s.trend}</span>
            </div>
            <div className="stat-card-value">{s.value}</div>
            <div className="stat-card-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Cases Chart */}
      <div className="chart-container animate-in">
        <div className="section-header" style={{ marginBottom: 16 }}>
          <h3 className="section-title">Case Activity</h3>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Last 6 months</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 10, fontSize: 13 }} />
            <Line type="monotone" dataKey="completed" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4, fill: '#10B981' }} name="Completed" />
            <Line type="monotone" dataKey="new" stroke="#C9A94E" strokeWidth={2.5} dot={{ r: 4, fill: '#C9A94E' }} name="New Cases" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Active Cases */}
      <div className="section-header">
        <h3 className="section-title">Cases</h3>
        <div className="section-tabs">
          {['all', 'ongoing', 'urgent', 'completed'].map(f => (
            <button key={f} className={`section-tab ${caseFilter === f ? 'active' : ''}`}
              onClick={() => setCaseFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="cases-grid">
        {filteredCases.map(c => (
          <div key={c.id} className="case-card" onClick={() => setSelectedCase(c)}>
            <div className="case-card-header">
              <span className="case-card-id">{c.id}</span>
              <span className={`badge ${c.status}`}>
                <span className="badge-dot-indicator" />{c.status === 'ongoing' ? 'Active' : c.status.charAt(0).toUpperCase() + c.status.slice(1)}
              </span>
            </div>
            <div className="case-card-title">{c.title}</div>
            <div className="case-card-meta">
              <span className="case-card-meta-item"><User size={12} />{c.client}</span>
              <span className="case-card-meta-item"><Scale size={12} />{c.type}</span>
              <span className="case-card-meta-item"><Calendar size={12} />{c.startDate}</span>
            </div>
            <div className="case-card-footer">
              <span className={`badge ${c.urgency === 'high' ? 'high' : c.urgency === 'medium' ? 'medium' : 'low'}`}>
                {c.urgency} priority
              </span>
              <button className="btn btn-sm btn-outline"><Eye size={13} /> View Details</button>
            </div>
          </div>
        ))}
      </div>

      {/* Clients Table */}
      <div className="section-header"><h3 className="section-title">Clients</h3></div>
      <div className="table-wrapper">
        <table className="table">
          <thead><tr><th>Client</th><th>Phone</th><th>Email</th><th>Case ID</th><th>Status</th></tr></thead>
          <tbody>
            {advocateClients.map((cl, i) => (
              <tr key={i}>
                <td>
                  <div className="table-user">
                    <div className="table-avatar" style={{ background: cl.color + '20', color: cl.color }}>{cl.avatar}</div>
                    <span className="table-user-name">{cl.name}</span>
                  </div>
                </td>
                <td>{cl.phone}</td>
                <td style={{ color: 'var(--text-link)' }}>{cl.email}</td>
                <td><span style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>{cl.case}</span></td>
                <td><span className={`badge ${cl.status === 'active' ? 'ongoing' : 'completed'}`}>
                  <span className="badge-dot-indicator" />{cl.status}
                </span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Team Section */}
      <div className="section-header"><h3 className="section-title">Team Members</h3></div>
      <div className="table-wrapper">
        <table className="table">
          <thead><tr><th>Member</th><th>Role</th><th>Assigned Cases</th><th>Performance</th></tr></thead>
          <tbody>
            {advocateTeam.map((t, i) => (
              <tr key={i}>
                <td>
                  <div className="table-user">
                    <div className="table-avatar" style={{ background: t.color + '20', color: t.color }}>{t.avatar}</div>
                    <span className="table-user-name">{t.name}</span>
                  </div>
                </td>
                <td>{t.role}</td>
                <td>{t.cases.join(', ')}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ flex: 1, height: 6, background: 'var(--bg-tertiary)', borderRadius: 99, overflow: 'hidden', maxWidth: 100 }}>
                      <div style={{ width: `${t.performance}%`, height: '100%', background: t.performance >= 90 ? 'var(--color-success)' : 'var(--color-gold)', borderRadius: 99 }} />
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{t.performance}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Case Detail Modal */}
      {selectedCase && (
        <div className="modal-overlay" onClick={() => setSelectedCase(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">{selectedCase.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: 4 }}>{selectedCase.id}</div>
              </div>
              <button className="modal-close" onClick={() => setSelectedCase(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                <div><span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>CLIENT</span><div style={{ fontWeight: 600, marginTop: 4 }}>{selectedCase.client}</div></div>
                <div><span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>TYPE</span><div style={{ fontWeight: 600, marginTop: 4 }}>{selectedCase.type} Law</div></div>
                <div><span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>STATUS</span><div style={{ marginTop: 4 }}><span className={`badge ${selectedCase.status}`}><span className="badge-dot-indicator" />{selectedCase.status}</span></div></div>
                <div><span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>STARTED</span><div style={{ fontWeight: 600, marginTop: 4 }}>{selectedCase.startDate}</div></div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: 8 }}>Case Description</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{selectedCase.description}</p>
              </div>

              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: 12 }}>Documents</h4>
                {['FIR_Copy.pdf', 'Charge_Sheet.pdf', 'Evidence_Bundle.zip'].map((d, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border-color-light)' }}>
                    <FileText size={16} style={{ color: 'var(--color-gold)' }} />
                    <span style={{ fontSize: '0.8125rem', flex: 1 }}>{d}</span>
                    <button className="btn btn-sm btn-ghost">Download</button>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: 12 }}>Timeline</h4>
                <div className="timeline">
                  {caseTimeline.map((t, i) => (
                    <div key={i} className="timeline-item">
                      <div className={`timeline-dot ${t.completed ? 'completed' : ''}`} />
                      <div className="timeline-date">{t.date}</div>
                      <div className="timeline-title">{t.title}</div>
                      <div className="timeline-desc">{t.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: 8 }}>Notes</h4>
                <textarea className="input-field textarea-field" placeholder="Add case notes..." style={{ width: '100%' }} />
                <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                  <button className="btn btn-gold">Save Notes</button>
                  <button className="btn btn-outline">Update Status</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
