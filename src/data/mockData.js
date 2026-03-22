export const advocateProfile = {
  name: 'Adv. Raghav Mehta', initials: 'RM', specialization: 'Criminal & Constitutional Law',
  location: 'Mumbai, Maharashtra', experience: 14, barCouncilId: 'MH/2012/04821',
  email: 'raghav.mehta@lexsphere.in', phone: '+91 98765 43210',
  casesWon: 189, totalCases: 214, rating: 4.8
};

export const advocateCases = [
  { id: 'LX-2024-0847', title: 'State vs. Arun Kapoor — Fraud & Embezzlement', client: 'Arun Kapoor', type: 'Criminal', status: 'ongoing', startDate: '2024-11-15', urgency: 'medium', description: 'Client accused of corporate embezzlement involving misappropriation of ₹2.3 crore from Zenith Enterprises. Defense strategy focuses on lack of mens rea and procedural irregularities in the investigation.' },
  { id: 'LX-2024-0912', title: 'Meera Joshi vs. Pinnacle Realty — Property Dispute', client: 'Meera Joshi', type: 'Civil', status: 'ongoing', startDate: '2024-12-02', urgency: 'low', description: 'Dispute over ownership of commercial property in Andheri West. Client holds original sale deed; opposing party claims adverse possession.' },
  { id: 'LX-2025-0031', title: 'Rescue Foundation vs. Municipal Corp — Animal Cruelty', client: 'Rescue Foundation NGO', type: 'Criminal', status: 'urgent', startDate: '2025-01-08', urgency: 'high', description: 'PIL filed against municipal corporation for systemic neglect of stray animal welfare. Urgent interim relief sought due to ongoing harm.' },
  { id: 'LX-2025-0056', title: 'Sunil Deshmukh — Bail Application', client: 'Sunil Deshmukh', type: 'Criminal', status: 'urgent', startDate: '2025-01-20', urgency: 'high', description: 'Bail application for client detained under PMLA. Arguing disproportionate detention period and lack of direct evidence linking client to proceeds of crime.' },
  { id: 'LX-2024-0723', title: 'Priya Nair vs. TechVista Solutions — Wrongful Termination', client: 'Priya Nair', type: 'Labour', status: 'ongoing', startDate: '2024-09-10', urgency: 'medium', description: 'Employee terminated without due process after whistleblowing on unsafe working conditions. Seeking reinstatement and back wages.' },
  { id: 'LX-2024-0651', title: 'Gupta Family — Succession & Will Contest', client: 'Vikram Gupta', type: 'Civil', status: 'completed', startDate: '2024-07-25', urgency: 'low', description: 'Successfully resolved inter-family dispute over ancestral property distribution. Probate granted in favor of client.' },
];

export const advocateClients = [
  { name: 'Arun Kapoor', phone: '+91 87654 32109', email: 'arun.k@email.com', case: 'LX-2024-0847', status: 'active', avatar: 'AK', color: '#3B82F6' },
  { name: 'Meera Joshi', phone: '+91 99876 54321', email: 'meera.j@email.com', case: 'LX-2024-0912', status: 'active', avatar: 'MJ', color: '#8B5CF6' },
  { name: 'Rescue Foundation', phone: '+91 22 2876 5432', email: 'legal@rescuefoundation.org', case: 'LX-2025-0031', status: 'active', avatar: 'RF', color: '#10B981' },
  { name: 'Sunil Deshmukh', phone: '+91 76543 21098', email: 'sunil.d@email.com', case: 'LX-2025-0056', status: 'active', avatar: 'SD', color: '#F59E0B' },
  { name: 'Priya Nair', phone: '+91 93456 78901', email: 'priya.nair@email.com', case: 'LX-2024-0723', status: 'active', avatar: 'PN', color: '#EF4444' },
  { name: 'Vikram Gupta', phone: '+91 88765 43210', email: 'vikram.g@email.com', case: 'LX-2024-0651', status: 'completed', avatar: 'VG', color: '#64748B' },
];

export const advocateTeam = [
  { name: 'Ananya Sharma', role: 'Junior Lawyer', cases: ['LX-2024-0847', 'LX-2025-0031'], performance: 92, avatar: 'AS', color: '#8B5CF6' },
  { name: 'Rohan Patel', role: 'Law Intern', cases: ['LX-2024-0912'], performance: 78, avatar: 'RP', color: '#3B82F6' },
  { name: 'Kavitha Iyer', role: 'Junior Lawyer', cases: ['LX-2025-0056', 'LX-2024-0723'], performance: 88, avatar: 'KI', color: '#10B981' },
  { name: 'Deepak Verma', role: 'Paralegal', cases: ['LX-2024-0651'], performance: 95, avatar: 'DV', color: '#F59E0B' },
];

export const caseTimeline = [
  { date: 'Jan 20, 2025', title: 'Bail application filed', desc: 'Application submitted before Sessions Court under Section 439 CrPC.', completed: true },
  { date: 'Jan 18, 2025', title: 'Client meeting — defense strategy', desc: 'Discussed grounds for bail including disproportionate detention and lack of direct evidence.', completed: true },
  { date: 'Jan 15, 2025', title: 'PMLA documents reviewed', desc: 'Analyzed ED charge sheet — identified procedural gaps in attachment proceedings.', completed: true },
  { date: 'Jan 10, 2025', title: 'Case assigned', desc: 'New case assigned. Initial review of FIR and supplementary statements completed.', completed: true },
];

export const chartData = [
  { month: 'Aug', completed: 3, new: 2 },{ month: 'Sep', completed: 2, new: 4 },
  { month: 'Oct', completed: 5, new: 1 },{ month: 'Nov', completed: 3, new: 3 },
  { month: 'Dec', completed: 4, new: 2 },{ month: 'Jan', completed: 2, new: 3 },
];

export const studentProfile = {
  name: 'Ishaan Reddy', initials: 'IR', institution: 'National Law University, Delhi',
  semester: '6th Semester', skills: ['Legal Research', 'Case Analysis', 'Constitutional Law', 'Drafting'],
  level: 'Intermediate', totalCases: 32, accuracy: 85, verificationRate: 91
};

export const studentCases = [
  { id: 'SC-2025-0301', issue: 'FIR filed for domestic violence under Section 498A', category: 'Criminal', priority: 'high', status: 'pending', client: 'Neha Sharma' },
  { id: 'SC-2025-0288', issue: 'Tenant eviction dispute — commercial lease breach', category: 'Civil', priority: 'medium', status: 'in-progress', client: 'Ramesh Construction Ltd.' },
  { id: 'SC-2025-0276', issue: 'Insurance claim rejected after road accident', category: 'Consumer', priority: 'medium', status: 'verified', client: 'Ajay Malhotra' },
  { id: 'SC-2025-0312', issue: 'Workplace harassment complaint under POSH Act', category: 'Labour', priority: 'high', status: 'pending', client: 'Sanya Gill' },
  { id: 'SC-2025-0265', issue: 'Land acquisition compensation dispute with Govt.', category: 'Civil', priority: 'low', status: 'submitted', client: 'Farmer Cooperative, Nashik' },
];

export const studentAchievements = [
  { name: 'Beginner Analyst', desc: 'Completed first 5 case analyses', icon: '🔍', earned: true },
  { name: 'Case Verifier', desc: 'Verified 10 cases with 90%+ accuracy', icon: '✓', earned: true },
  { name: 'Research Expert', desc: 'Cited 50+ legal precedents accurately', icon: '📚', earned: true },
  { name: 'Accuracy Star', desc: 'Maintained 85%+ accuracy for 3 months', icon: '⭐', earned: true },
  { name: 'Fast Resolver', desc: 'Resolved 5 urgent cases within 48hrs', icon: '⚡', earned: false },
  { name: 'Top Performer', desc: 'Ranked in top 10% of all students', icon: '🏆', earned: false },
];

export const studentNotifications = [
  { text: 'New case SC-2025-0312 assigned to you', time: '2 hours ago', type: 'info' },
  { text: 'Adv. Mehta approved your analysis for SC-2025-0276', time: '5 hours ago', type: 'success' },
  { text: 'Verification deadline approaching for SC-2025-0301', time: '1 day ago', type: 'warning' },
  { text: 'You earned the "Accuracy Star" badge!', time: '2 days ago', type: 'success' },
];

export const clientProfile = {
  name: 'Anita Desai', initials: 'AD', email: 'anita.desai@email.com',
  phone: '+91 98234 56789', city: 'Pune, Maharashtra'
};

export const clientCases = [
  { id: 'LX-2024-0912', title: 'Property Dispute — Andheri West Commercial Plot', status: 'active', advocate: 'Adv. Raghav Mehta', nextHearing: 'Feb 14, 2025', lastUpdate: '3 hours ago', type: 'Civil' },
  { id: 'LX-2024-0789', title: 'Consumer Complaint — Defective Home Appliance', status: 'completed', advocate: 'Adv. Sunita Rao', nextHearing: null, lastUpdate: '2 weeks ago', type: 'Consumer' },
  { id: 'LX-2025-0045', title: 'Insurance Claim Dispute — Health Policy Rejection', status: 'urgent', advocate: 'Adv. Raghav Mehta', nextHearing: 'Jan 30, 2025', lastUpdate: '1 hour ago', type: 'Insurance' },
];

export const recommendedAdvocates = [
  { name: 'Adv. Raghav Mehta', specialization: 'Criminal & Constitutional Law', experience: '14 years', rating: 4.8, successRate: '88%', bestMatch: true, initials: 'RM' },
  { name: 'Adv. Sunita Rao', specialization: 'Civil & Property Law', experience: '11 years', rating: 4.6, successRate: '85%', bestMatch: false, initials: 'SR' },
  { name: 'Adv. Karthik Nair', specialization: 'Consumer & Insurance Law', experience: '9 years', rating: 4.5, successRate: '82%', bestMatch: false, initials: 'KN' },
];

export const chatMessages = [
  { sender: 'advocate', text: 'Good morning Anita. I reviewed the latest property documents you uploaded. The sale deed from 2018 strengthens our position considerably.', time: '10:15 AM' },
  { sender: 'client', text: 'That is great news! What about the opposing party claim of adverse possession?', time: '10:22 AM' },
  { sender: 'advocate', text: 'Their claim is weak — they cannot demonstrate continuous uninterrupted possession for the statutory period. I have prepared our counter-arguments. Shall I share the draft?', time: '10:24 AM' },
  { sender: 'client', text: 'Yes please, I would like to review it before the next hearing.', time: '10:26 AM' },
  { sender: 'advocate', text: 'Shared via secure documents. Please check your case files. Also, remember our hearing is scheduled for February 14th at Bombay High Court, Room 12.', time: '10:30 AM' },
];
