import { useState } from 'react';
import {
  Briefcase, CheckCircle, Clock, AlertTriangle, Calendar, Search,
  Mic, PlusCircle, Star, ChevronRight, MapPin, Shield, Eye,
  MessageSquare, FileText, Send, User, Phone, Mail, Award
} from 'lucide-react';
import { clientProfile, clientCases, recommendedAdvocates, chatMessages } from '../../data/mockData';

export default function ClientDashboard() {
  const [caseFilter, setCaseFilter] = useState('all');
  const [showCaseDetail, setShowCaseDetail] = useState(null);
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [msgs, setMsgs] = useState(chatMessages);
  const p = clientProfile;

  const filtered = caseFilter === 'all' ? clientCases : clientCases.filter(c => c.status === caseFilter);

  const handleSend = () => {
    if (!chatInput.trim()) return;
    setMsgs([...msgs, { sender: 'client', text: chatInput, time: 'Just now' }]);
    setChatInput('');
  };

  const stats = [
    { label: 'Total Cases', value: 3, icon: Briefcase, color: 'blue' },
    { label: 'Active Cases', value: 2, icon: CheckCircle, color: 'green' },
    { label: 'Completed', value: 1, icon: Shield, color: 'purple' },
    { label: 'Urgent', value: 1, icon: AlertTriangle, color: 'red' },
    { label: 'Next Hearing', value: 'Feb 14', icon: Calendar, color: 'gold' },
  ];

  return (
    <div>
      {/* Welcome */}
      <div className="page-header animate-in">
        <h1 className="page-title">Welcome back, {p.name.split(' ')[0]}</h1>
        <p className="page-subtitle">Manage your cases, connect with advocates, and track your legal matters — all in one place.</p>
      </div>

      {/* Smart Search */}
      <div className="search-bar animate-in" style={{ marginBottom: 32, maxWidth: 680 }}>
        <Search size={20} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
        <input type="text" placeholder="Search your cases or describe your legal problem..." />
        <button style={{ color: 'var(--text-tertiary)', padding: 4 }}><Mic size={18} /></button>
      </div>

      {/* Quick Action */}
      <div style={{ marginBottom: 32 }}>
        <button className="btn btn-gold btn-lg animate-in" style={{ borderRadius: 14 }}>
          <PlusCircle size={18} /> Start New Case
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16, marginBottom: 32 }}>
        {stats.map((s, i) => (
          <div key={i} className={`stat-card ${s.color} animate-in animate-in-delay-${Math.min(i + 1, 4)}`}>
            <div className="stat-card-header">
              <div className={`stat-card-icon ${s.color}`}><s.icon size={18} /></div>
            </div>
            <div className="stat-card-value" style={{ fontSize: typeof s.value === 'string' ? '1.5rem' : '2rem' }}>{s.value}</div>
            <div className="stat-card-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recommended Advocates */}
      <div className="section-header"><h3 className="section-title">Recommended Advocates</h3></div>
      <div className="grid-3" style={{ marginBottom: 32 }}>
        {recommendedAdvocates.map((a, i) => (
          <div key={i} className="advocate-card animate-in" style={{ animationDelay: `${i * 60}ms` }}>
            {a.bestMatch && <span className="best-match">✦ Best Match</span>}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg, var(--color-navy), var(--color-navy-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-gold)', fontWeight: 700, fontSize: '0.875rem', flexShrink: 0 }}>
                {a.initials}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9375rem' }}>{a.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{a.specialization}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 16, fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Award size={13} />{a.experience}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Star size={13} style={{ color: 'var(--color-gold)' }} />{a.rating}</span>
              <span>{a.successRate} success</span>
            </div>
            <button className="btn btn-outline btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
              Select Advocate
            </button>
          </div>
        ))}
      </div>

      {/* My Cases */}
      <div className="section-header">
        <h3 className="section-title">My Cases</h3>
        <div className="section-tabs">
          {['all', 'active', 'urgent', 'completed'].map(f => (
            <button key={f} className={`section-tab ${caseFilter === f ? 'active' : ''}`}
              onClick={() => setCaseFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
        {filtered.map(c => (
          <div key={c.id} className="case-card" style={{ cursor: 'pointer' }}
            onClick={() => setShowCaseDetail(c)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ flex: 1, minWidth: 240 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <span className="case-card-id">{c.id}</span>
                  <span className={`badge ${c.status === 'active' ? 'ongoing' : c.status}`}>
                    <span className="badge-dot-indicator" />{c.status}
                  </span>
                </div>
                <div className="case-card-title">{c.title}</div>
                <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><User size={12} />{c.advocate}</span>
                  {c.nextHearing && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={12} />Next: {c.nextHearing}</span>}
                  <span>Updated {c.lastUpdate}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-sm btn-outline" onClick={e => { e.stopPropagation(); setShowChat(true); }}>
                  <MessageSquare size={13} /> Message
                </button>
                <button className="btn btn-sm btn-gold"><Eye size={13} /> Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chat Panel */}
      {showChat && (
        <div style={{ marginBottom: 32 }}>
          <div className="section-header">
            <h3 className="section-title">Chat with Advocate</h3>
            <button className="btn btn-sm btn-ghost" onClick={() => setShowChat(false)}>Close</button>
          </div>
          <div className="chat-container">
            <div className="chat-messages">
              {msgs.map((m, i) => (
                <div key={i} className={`chat-message ${m.sender === 'client' ? 'sent' : 'received'}`}>
                  {m.text}
                  <div className="chat-message-time">{m.time}</div>
                </div>
              ))}
            </div>
            <div className="chat-input-area">
              <input className="chat-input" placeholder="Type a message..." value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()} />
              <button className="chat-send-btn" onClick={handleSend}><Send size={16} /></button>
            </div>
          </div>
        </div>
      )}

      {/* Case Detail Modal */}
      {showCaseDetail && (
        <div className="modal-overlay" onClick={() => setShowCaseDetail(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 640 }}>
            <div className="modal-header">
              <div>
                <div className="modal-title">{showCaseDetail.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: 4 }}>
                  {showCaseDetail.id} • {showCaseDetail.type} Law
                </div>
              </div>
              <button className="modal-close" onClick={() => setShowCaseDetail(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                <div>
                  <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>Status</div>
                  <span className={`badge ${showCaseDetail.status === 'active' ? 'ongoing' : showCaseDetail.status}`}>
                    <span className="badge-dot-indicator" />{showCaseDetail.status}
                  </span>
                </div>
                <div>
                  <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>Advocate</div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{showCaseDetail.advocate}</div>
                </div>
                {showCaseDetail.nextHearing && (
                  <div>
                    <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>Next Hearing</div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--color-gold)' }}>{showCaseDetail.nextHearing}</div>
                  </div>
                )}
                <div>
                  <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>Last Updated</div>
                  <div style={{ fontSize: '0.875rem' }}>{showCaseDetail.lastUpdate}</div>
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: 12 }}>Documents</h4>
                {['Sale_Deed_2018.pdf', 'Property_Survey_Report.pdf', 'Court_Notice.pdf'].map((d, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border-color-light)' }}>
                    <FileText size={16} style={{ color: 'var(--color-gold)' }} />
                    <span style={{ flex: 1, fontSize: '0.8125rem' }}>{d}</span>
                    <button className="btn btn-sm btn-ghost">View</button>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: 12 }}>Status Timeline</h4>
                <div className="timeline">
                  {[
                    { date: 'Feb 10, 2025', title: 'Hearing date confirmed', desc: 'Bombay High Court, Room 12' },
                    { date: 'Jan 28, 2025', title: 'Documents submitted to court', desc: 'All property papers and evidence filed.' },
                    { date: 'Dec 15, 2024', title: 'Advocate assigned', desc: 'Adv. Raghav Mehta accepted the case.' },
                    { date: 'Dec 02, 2024', title: 'Case submitted', desc: 'Property dispute case filed on LexSphere.' },
                  ].map((t, i) => (
                    <div key={i} className="timeline-item">
                      <div className="timeline-dot completed" />
                      <div className="timeline-date">{t.date}</div>
                      <div className="timeline-title">{t.title}</div>
                      <div className="timeline-desc">{t.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-gold" onClick={() => { setShowCaseDetail(null); setShowChat(true); }}>
                  <MessageSquare size={14} /> Message Advocate
                </button>
                <button className="btn btn-outline">Upload Documents</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
