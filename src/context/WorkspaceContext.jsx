import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'onehome-workspace-state'
const LEGACY_STORAGE_KEY = 'nexus-workspace-state'

const initialWorkspace = {
  projects: [
    { id: 1, name: 'Website Redesign', client: 'Acme Technologies', lead: 'Maya Lin', status: 'In Progress', description: 'Marketing site refresh with new pricing architecture and checkout flow.', tasks: [
      { id: 1, name: 'Audit existing pages & sitemap', assignee: 'Maya Lin', waiting: '', due: '10 Dec', status: 'Completed' },
      { id: 2, name: 'Design homepage wireframes', assignee: 'Rohan Das', waiting: '', due: '14 Dec', status: 'Completed' },
      { id: 3, name: 'Develop login page', assignee: 'Karan Bedi', waiting: '', due: '18 Dec', status: 'Completed' },
      { id: 4, name: 'Integrate payment gateway', assignee: 'Karan Bedi', waiting: '', due: '21 Dec', status: 'Completed' },
      { id: 5, name: 'Update hero section copy & screenshot', assignee: 'Maya Lin', waiting: 'Us', due: '24 Dec', status: 'Todo' },
      { id: 6, name: 'Final homepage design sign-off', assignee: 'Rahul Sharma', waiting: 'Client', due: '25 Dec', status: 'Review' },
      { id: 7, name: 'Complete cross-browser testing', assignee: 'Neha Kulkarni', waiting: '', due: '30 Dec', status: 'Todo' },
      { id: 8, name: 'Production launch & analytics check', assignee: 'Alex Morgan', waiting: '', due: '8 Jan', status: 'Todo' },
    ] },
    { id: 2, name: 'Mobile App v2', client: 'TechCorp', lead: 'Maya Lin', status: 'Review', description: 'Mobile application redesign and feature improvements.', tasks: [
      { id: 9, name: 'Research user requirements', assignee: 'Maya Lin', waiting: '', due: '12 Dec', status: 'Completed' },
      { id: 10, name: 'Create app wireframes', assignee: 'Rohan Das', waiting: '', due: '16 Dec', status: 'Completed' },
      { id: 11, name: 'Build dashboard screens', assignee: 'Karan Bedi', waiting: '', due: '20 Dec', status: 'Completed' },
      { id: 12, name: 'API integration testing', assignee: 'Neha Kulkarni', waiting: 'Us', due: '27 Dec', status: 'Todo' },
      { id: 13, name: 'Client app approval', assignee: 'Rahul Sharma', waiting: 'Client', due: '30 Dec', status: 'Review' },
    ] },
    { id: 3, name: 'Analytics Dashboard', client: 'Nova Solutions', lead: 'Alex Morgan', status: 'Completed', description: 'Business intelligence and analytics dashboard.', tasks: [
      { id: 14, name: 'Data research', assignee: 'Alex Morgan', waiting: '', due: '10 Dec', status: 'Completed' },
      { id: 15, name: 'Dashboard UI development', assignee: 'Maya Lin', waiting: '', due: '14 Dec', status: 'Completed' },
      { id: 16, name: 'Final QA and delivery', assignee: 'Neha Kulkarni', waiting: '', due: '20 Dec', status: 'Completed' },
    ] },
    { id: 4, name: 'Fleet Dispatch Portal', client: 'Vertex Logistics', lead: 'Maya Lin', status: 'In Progress', description: 'Fleet operations and dispatch management portal.', tasks: [
      { id: 17, name: 'Requirement gathering', assignee: 'Maya Lin', waiting: '', due: '18 Dec', status: 'Completed' },
      { id: 18, name: 'Create dispatch interface', assignee: 'Rohan Das', waiting: 'Us', due: '28 Dec', status: 'Todo' },
      { id: 19, name: 'Client review', assignee: 'Rahul Sharma', waiting: 'Client', due: '2 Jan', status: 'Todo' },
    ] },
    { id: 5, name: 'Patient Booking Portal', client: 'Lumen Health', lead: 'Alex Morgan', status: 'Review', description: 'Online patient appointment booking portal.', tasks: [
      { id: 20, name: 'Design booking flow', assignee: 'Alex Morgan', waiting: '', due: '18 Dec', status: 'Completed' },
      { id: 21, name: 'Develop booking interface', assignee: 'Karan Bedi', waiting: 'Us', due: '28 Dec', status: 'Todo' },
      { id: 22, name: 'Client feedback', assignee: 'Rahul Sharma', waiting: 'Client', due: '2 Jan', status: 'Todo' },
    ] },
  ],
  clients: [
    { id: 1, name: 'Acme Technologies', industry: 'Enterprise Software', contact: 'Rahul Sharma', email: 'rahul@acme.com', initials: 'AT', avatar: 'https://i.pravatar.cc/100?img=12', projects: 1, unpaid: 50000, message: 'Today · 11:30 AM', status: 'Active', lastMessage: 'We have reviewed the homepage design. Please make some changes to the hero section before final approval.', phone: '+91 98765 43210', location: 'Mumbai, India' },
    { id: 2, name: 'TechCorp', industry: 'B2B Cloud Infrastructure', contact: 'Amit Kapoor', email: 'amit@techcorp.io', initials: 'TC', avatar: 'https://i.pravatar.cc/100?img=13', projects: 1, unpaid: 85000, message: 'Today · 9:45 AM', status: 'Active', lastMessage: 'The latest project update looks good. Please share the revised delivery timeline.', phone: '+91 98765 12345', location: 'Bengaluru, India' },
    { id: 3, name: 'Nova Solutions', industry: 'Fintech Operations', contact: 'Priya Nair', email: 'priya@novasolutions.in', initials: 'NS', avatar: 'https://i.pravatar.cc/100?img=47', projects: 1, unpaid: 40000, message: '22 Dec · 6:05 PM', status: 'Onboarding', lastMessage: 'We have completed the onboarding documents. Looking forward to getting started.', phone: '+91 98765 67890', location: 'Pune, India' },
    { id: 4, name: 'Vertex Logistics', industry: 'Supply Chain & Fleet', contact: 'Vikram Mehta', email: 'v.mehta@vertexlog.in', initials: 'VM', avatar: null, projects: 1, unpaid: 0, message: '19 Dec · 1:30 PM', status: 'Active', lastMessage: 'Everything is on track. We will share the remaining requirements shortly.', phone: '+91 98765 11111', location: 'Delhi, India' },
    { id: 5, name: 'Lumen Health', industry: 'Digital Diagnostics', contact: 'Ananya Rao', email: 'ananya@lumenhealth.co', initials: 'AR', avatar: null, projects: 1, unpaid: 62000, message: 'Yesterday · 6:40 PM', status: 'At Risk', lastMessage: 'We have some concerns regarding the project timeline and pending deliverables.', phone: '+91 98765 22222', location: 'Hyderabad, India' },
  ],
  invoices: [
    { id: 'INV-101', client: 'Acme Technologies', description: 'Website Redesign — Milestone 2 (Development)', dueDate: '25 Dec', amount: 50000, status: 'Pending' },
    { id: 'INV-102', client: 'TechCorp', description: 'Mobile App v2 — Beta Delivery', dueDate: '27 Dec', amount: 85000, status: 'Pending' },
    { id: 'INV-103', client: 'Nova Solutions', description: 'Analytics Dashboard — Final Handover', dueDate: '18 Dec', amount: 40000, status: 'Overdue' },
    { id: 'INV-104', client: 'Acme Technologies', description: 'Website Redesign — Milestone 1 (Discovery & UI)', dueDate: '26 Nov', amount: 75000, status: 'Paid' },
    { id: 'INV-105', client: 'Vertex Logistics', description: 'Fleet Dispatch Portal — Q4 Pilot', dueDate: '15 Dec', amount: 120000, status: 'Paid' },
    { id: 'INV-106', client: 'Lumen Health', description: 'Patient Booking Portal — Monthly Retainer', dueDate: '16 Dec', amount: 62000, status: 'Overdue' },
  ],
  candidates: [
    { id: 1, name: 'Aman Verma', source: 'LinkedIn', position: 'React Developer', client: 'Acme Technologies', interview: '26 Dec', evaluation: 'Strong TypeScript & design systems portfolio. Technical round pending.', stage: 'Interview' },
    { id: 2, name: 'Divya Menon', source: 'Referral', position: 'React Developer', client: 'Acme Technologies', interview: '—', evaluation: '4.5 yrs React + Vite experience; resume shortlisted for call.', stage: 'Screening' },
    { id: 3, name: 'Siddharth Joshi', source: 'Wellfound', position: 'Backend Developer (Node.js)', client: 'TechCorp', interview: '19 Dec', evaluation: 'Cleared system design round. Waiting on signed offer letter.', stage: 'Selected' },
    { id: 4, name: 'Priya Deshmukh', source: 'Portfolio', position: 'Senior Product Designer', client: 'Internal', interview: '—', evaluation: 'Clean enterprise SaaS case studies; ready for initial review.', stage: 'Applied' },
    { id: 5, name: 'Raghav Khanna', source: 'LinkedIn', position: 'QA Automation Engineer', client: 'Lumen Health', interview: '25 Dec', evaluation: 'Playwright & accessibility testing background; panel scheduled.', stage: 'Interview' },
    { id: 6, name: 'Tanvi Kapoor', source: 'Referral', position: 'React Developer', client: 'Acme Technologies', interview: '—', evaluation: 'Offer accepted; onboarding on 4 Jan 2027.', stage: 'Hired' },
  ],
  deals: [
    { id: 1, name: 'Mobile App Expansion', account: 'Acme Technologies', source: 'Existing Account', followUp: '24 Dec', value: 200000, stage: 'Negotiation', waiting: 'Waiting on client' },
    { id: 2, name: 'Annual Support Retainer', account: 'TechCorp', source: 'Existing Account', followUp: '27 Dec', value: 150000, stage: 'Proposal', waiting: 'Waiting on client' },
    { id: 3, name: 'Phase 2 Automated Billing', account: 'Nova Solutions', source: 'Existing Account', followUp: '18 Dec', value: 80000, stage: 'Won', waiting: '' },
    { id: 4, name: 'Inventory Analytics Suite', account: 'Kestrel Retail (Prospect)', source: 'Inbound Website', followUp: '26 Dec', value: 180000, stage: 'Qualified', waiting: 'Waiting on us' },
    { id: 5, name: 'Field Operations App', account: 'Orbit Energy (Prospect)', source: 'Partner Referral', followUp: '29 Dec', value: 240000, stage: 'Lead', waiting: 'Waiting on us' },
  ],
  actions: [
    { id: 1, module: 'Projects', client: 'Acme Technologies', title: 'Update hero section copy & screenshot', description: 'Rahul asked to tighten hero copy and swap screenshot before final approval.', owner: 'Maya Lin', waitingFor: 'us', due: 'Due today', overdue: false, done: false },
    { id: 2, module: 'Projects', client: 'Lumen Health', title: 'Send patient portal QA checklist', description: 'Lumen Health paused retainer release until updated QA plan is shared.', owner: 'Neha Kulkarni', waitingFor: 'us', due: '1d overdue', overdue: true, done: false },
    { id: 3, module: 'Hiring', client: 'Acme Technologies', title: 'Schedule React Developer technical interview', description: 'Aman Verma cleared screening for Acme Technologies staffing request.', owner: 'Jordan Patel', waitingFor: 'us', due: 'Due today', overdue: false, done: false },
    { id: 4, module: 'Sales', client: 'Kestrel Retail', title: 'Prepare discovery deck for Kestrel Retail', description: 'Send tailored scope estimate ahead of Friday qualification call.', owner: 'Alex Morgan', waitingFor: 'us', due: '2d', overdue: false, done: false },
    { id: 5, module: 'Projects', client: 'Acme Technologies', title: 'Final homepage design approval', description: 'Waiting on Rahul Sharma to confirm final direction on Website Redesign.', owner: 'Rahul Sharma', waitingFor: 'client', due: '1d overdue', overdue: true, done: false },
    { id: 6, module: 'Finance', client: 'Nova Solutions', title: 'Invoice INV-103 payment overdue (₹40,000)', description: 'Nova Solutions finance team promised settlement by Friday morning.', owner: 'Priya Nair', waitingFor: 'client', due: '1d overdue', overdue: true, done: false },
    { id: 7, module: 'Sales', client: 'Acme Technologies', title: 'Mobile App Expansion proposal feedback', description: 'Acme Technologies reviewing ₹2,00,000 expansion proposal before signing.', owner: 'Rahul Sharma', waitingFor: 'client', due: 'Due today', overdue: false, done: false },
    { id: 8, module: 'Clients', client: 'TechCorp', title: 'SSO security review sign-off', description: 'TechCorp security lead reviewing error states before App Store submission.', owner: 'Amit Kapoor', waitingFor: 'client', due: 'Due today', overdue: false, done: false },
    { id: 9, module: 'Finance', client: 'Lumen Health', title: 'Invoice INV-106 overdue (₹62,000)', description: 'Lumen Health holding payment pending QA timeline alignment.', owner: 'Ananya Rao', waitingFor: 'client', due: '1d overdue', overdue: true, done: false },
  ],
  messages: {},
}

const WorkspaceContext = createContext(null)

function cloneInitialState() {
  return JSON.parse(JSON.stringify(initialWorkspace))
}

export function WorkspaceProvider({ children }) {
  const [workspace, setWorkspace] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY)
      return saved ? { ...cloneInitialState(), ...JSON.parse(saved) } : cloneInitialState()
    } catch {
      return cloneInitialState()
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace))
  }, [workspace])

  const value = useMemo(() => ({
    ...workspace,
    setProjects: (update) => setWorkspace((previous) => ({ ...previous, projects: typeof update === 'function' ? update(previous.projects) : update })),
    setClients: (update) => setWorkspace((previous) => ({ ...previous, clients: typeof update === 'function' ? update(previous.clients) : update })),
    setInvoices: (update) => setWorkspace((previous) => ({ ...previous, invoices: typeof update === 'function' ? update(previous.invoices) : update })),
    setCandidates: (update) => setWorkspace((previous) => ({ ...previous, candidates: typeof update === 'function' ? update(previous.candidates) : update })),
    setDeals: (update) => setWorkspace((previous) => ({ ...previous, deals: typeof update === 'function' ? update(previous.deals) : update })),
    setActions: (update) => setWorkspace((previous) => ({ ...previous, actions: typeof update === 'function' ? update(previous.actions) : update })),
    setMessages: (update) => setWorkspace((previous) => ({ ...previous, messages: typeof update === 'function' ? update(previous.messages) : update })),
  }), [workspace])

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext)
  if (!context) throw new Error('useWorkspace must be used inside WorkspaceProvider')
  return context
}
