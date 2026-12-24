import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button, StatusTag } from '../components/ui.jsx'
import './ClientDetails.css'

const techCorpClient = {
  name: 'TechCorp',
  contact: 'Amit Kapoor',
  role: 'Director of Engineering',
  email: 'amit@techcorp.io',
  phone: '+91 98112 77041',
}

const acmeClient = {
  name: 'Acme Technologies',
  contact: 'Rahul Sharma',
  role: 'VP Product',
  email: 'rahul@acme.com',
  phone: '+91 98765 43210',
}

const novaClient = {
  name: 'Nova Solutions',
  contact: 'Priya Nair',
  role: 'Operations Director',
  email: 'priya@novasolutions.in',
  phone: '+91 98765 67890',
}

const vertexClient = {
  name: 'Vertex Logistics',
  contact: 'Vikram Mehta',
  role: 'COO',
  email: 'v.mehta@vertexlog.in',
  phone: '+91 98765 11111',
}

const lumenClient = {
  name: 'Lumen Health',
  contact: 'Ananya Rao',
  role: 'Program Director',
  email: 'ananya@lumenhealth.co',
  phone: '+91 98765 22222',
}

const clientProfiles = {
  1: acmeClient,
  2: techCorpClient,
  3: novaClient,
  4: vertexClient,
  5: lumenClient,
}

const projects = [
  {
    name: 'Mobile App v2',
    progress: 60,
    completed: '3 of 5 tasks completed',
    status: 'Review',
    waiting: [
      { text: 'Client SSO security review', type: 'client' },
      { text: 'Write App Store release notes', type: 'us' },
    ],
  },
]

const invoices = [
  { id: 'INV-102', description: 'Mobile App v2 — Beta Delivery', amount: '₹85,000', due: '27 Dec', status: 'Pending' },
]

const candidates = [
  { name: 'Siddharth Joshi', position: 'Backend Developer (Node.js)', date: '19 Dec', status: 'Selected' },
]

const deals = [
  { name: 'Annual Support Retainer', amount: '₹1,50,000', status: 'Proposal', waiting: 'Waiting on client' },
]

const initialMessages = [
  {
    sender: 'Amit Kapoor',
    source: 'Slack',
    date: 'Today · 9:45 AM',
    project: 'Mobile App v2',
    message: 'The mobile build runs smoothly on iOS 18. Our security lead is reviewing the SSO error states today and should send final sign-off before our 3:30 PM sync.',
  },
  {
    sender: 'Alex Morgan',
    source: 'Email',
    date: 'Yesterday · 4:20 PM',
    project: 'Mobile App v2',
    message: 'We have completed the latest beta build. Please review the release notes and share your feedback.',
  },
]

const checklist = [
  { id: 1, text: 'Share iOS test flight build link and release notes', type: 'us' },
  { id: 2, text: 'Request sign-off on SSO authentication screens', type: 'client' },
  { id: 3, text: 'Check status of Invoice INV-102 (₹85,000)', type: 'client' },
]

const tabs = ['Overview', 'Projects', 'Finance', 'Hiring', 'Sales', 'Messages']

function SectionCard({ title, count, children, onView }) {
  return (
    <section className="client-detail-card">
      <div className="client-card-header">
        <h3>{title}</h3>
        {onView && <button type="button" className="view-link" onClick={onView}>View all ({count}) <span>›</span></button>}
      </div>
      <div className="client-card-body">{children}</div>
    </section>
  )
}

export default function ClientDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const client = clientProfiles[id] ?? techCorpClient
  const [activeTab, setActiveTab] = useState('Overview')
  const [completed, setCompleted] = useState([1])
  const [showMessage, setShowMessage] = useState(false)
  const [messageMode, setMessageMode] = useState('log')
  const [messageText, setMessageText] = useState('')
  const [callStarted, setCallStarted] = useState(false)
  const [messageList, setMessageList] = useState(initialMessages)
  const [lastClientMessage] = useState(initialMessages[0])
  const [search, setSearch] = useState('')

  const waitingUs = useMemo(
    () => checklist.filter((item) => item.type === 'us' && !completed.includes(item.id)).length,
    [completed],
  )
  const waitingClient = useMemo(
    () => checklist.filter((item) => item.type === 'client' && !completed.includes(item.id)).length,
    [completed],
  )

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') setShowMessage(false)
    }
    if (showMessage) window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [showMessage])

  function openLogMessage() {
    setMessageMode('log')
    setMessageText('')
    setShowMessage(true)
  }

  function openReply() {
    setMessageMode('reply')
    setMessageText(`Hi ${client.contact}, `)
    setShowMessage(true)
  }

  function toggleTask(taskId) {
    setCompleted((previous) => previous.includes(taskId)
      ? previous.filter((item) => item !== taskId)
      : [...previous, taskId])
  }

  function sendMessage(event) {
    event.preventDefault()
    if (!messageText.trim()) return
    setMessageList((previous) => [{
      sender: 'You',
      source: 'Workspace',
      date: 'Just now',
      project: 'General',
      message: messageText,
    }, ...previous])
    setMessageText('')
    setShowMessage(false)
    setActiveTab('Messages')
  }

  function renderProject() {
    return projects.map((project) => (
      <div className="detail-item" key={project.name}>
        <div className="detail-item-top">
          <div><h4>{project.name}</h4><p>{project.completed}</p></div>
          <StatusTag tone="secondary">{project.status}</StatusTag>
        </div>
        <div className="detail-progress"><div style={{ width: `${project.progress}%` }} /></div>
        {project.waiting.map((item) => (
          <p className={`waiting-line ${item.type}`} key={item.text}>
            <span>●</span> {item.type === 'client' ? 'Waiting on client' : 'Waiting on us'} · {item.text}
          </p>
        ))}
      </div>
    ))
  }

  function renderFinance() {
    return invoices.map((invoice) => (
      <div className="detail-item" key={invoice.id}>
        <div className="detail-item-top">
          <div><h4>{invoice.id} <span className="muted">·</span> {invoice.amount}</h4><p>{invoice.description}</p><p className="muted">Due {invoice.due} · Waiting on client</p></div>
          <StatusTag tone="warning">{invoice.status}</StatusTag>
        </div>
      </div>
    ))
  }

  function renderHiring() {
    return candidates.map((candidate) => (
      <div className="detail-item" key={candidate.name}>
        <div className="detail-item-top">
          <div><h4>{candidate.name}</h4><p>{candidate.position} · {candidate.date}</p></div>
          <StatusTag tone="success">{candidate.status}</StatusTag>
        </div>
      </div>
    ))
  }

  function renderSales() {
    return deals.map((deal) => (
      <div className="detail-item" key={deal.name}>
        <div className="detail-item-top">
          <div><h4>{deal.name}</h4><p>{deal.amount}</p><p className="muted">{deal.waiting}</p></div>
          <StatusTag tone="secondary">{deal.status}</StatusTag>
        </div>
      </div>
    ))
  }

  function renderMessages() {
    const filteredMessages = messageList.filter((message) =>
      `${message.sender} ${message.message} ${message.project}`.toLowerCase().includes(search.toLowerCase()),
    )
    if (filteredMessages.length === 0) {
      return (
        <div className="messages-empty">
          <span>⌕</span>
          <strong>No messages found</strong>
          <p>Try another search term.</p>
        </div>
      )
    }
    return (
      <div className="messages-list">
        {filteredMessages.map((message, index) => (
          <div className="message-entry" key={`${message.sender}-${index}`}>
            <div className="message-avatar">{message.sender.charAt(0)}</div>
            <div className="message-content">
              <div className="message-meta"><strong>{message.sender}</strong><span>{message.source} · {message.date}</span></div>
              <p>{message.message}</p>
              <span className="muted">Related to {message.project}</span>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <main className="client-detail-page">
      <div className="client-detail-main">
        <header className="client-detail-header">
          <div className="client-identity">
            <div className="client-detail-avatar">{client.name.charAt(0)}</div>
            <div>
              <div className="client-name-row"><h1>{client.name}</h1><StatusTag tone="success">Active</StatusTag></div>
              <div className="client-subtitle">
                <span>{client.contact}</span><span>·</span><span>{client.role}</span><span>·</span>
                <a href={`mailto:${client.email}`}>{client.email}</a><span>·</span><a href={`tel:${client.phone}`}>{client.phone}</a>
              </div>
              {id && <small className="client-id">Client ID: {id}</small>}
            </div>
          </div>
          <div className="client-header-actions">
            <Button variant="secondary" onClick={() => navigate('/clients')}>‹ All clients</Button>
            <Button onClick={openLogMessage}>＋ Log message</Button>
          </div>
        </header>

        <section className="last-message">
          <div className="last-message-top">
            <div><span className="last-message-label">Last message from client</span><span className="message-source">{lastClientMessage.source} · {lastClientMessage.date} · {lastClientMessage.project}</span></div>
            <Button variant="secondary" onClick={openReply}>Reply</Button>
          </div>
          <blockquote>“{lastClientMessage.message}”</blockquote>
          <p className="message-author">— {lastClientMessage.sender}, {client.role}</p>
        </section>

        <div className="client-detail-stats">
          <div><span>Waiting on us</span><strong>{waitingUs} items</strong></div>
          <div><span>Waiting on client</span><strong>{waitingClient} items</strong></div>
          <div><span>Unpaid invoices</span><strong>₹85,000</strong></div>
          <div><span>Open deal pipeline</span><strong>₹1,50,000</strong></div>
        </div>

        <section className="call-prep-banner">
          <div>
            <span>Next call · Today, 3:30 PM</span>
            <strong>{callStarted ? 'Call started' : `${completed.length}/${checklist.length} checklist items ready`}</strong>
          </div>
          <Button onClick={() => setCallStarted((started) => !started)}>
            {callStarted ? 'End call' : 'Start call'}
          </Button>
        </section>

        <nav className="client-detail-tabs">
          {tabs.map((tab) => (
            <button type="button" key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>
              {tab}
              {tab === 'Projects' && <span>1</span>}
              {tab === 'Finance' && <span>1</span>}
              {tab === 'Hiring' && <span>1</span>}
              {tab === 'Sales' && <span>1</span>}
              {tab === 'Messages' && <span>{messageList.length}</span>}
            </button>
          ))}
        </nav>

        {activeTab === 'Overview' && (
          <div className="overview-grid">
            <div className="overview-column">
              <SectionCard title="Projects" count={projects.length} onView={() => setActiveTab('Projects')}>{renderProject()}</SectionCard>
              <SectionCard title="Hiring" count={candidates.length} onView={() => setActiveTab('Hiring')}>{renderHiring()}</SectionCard>
            </div>
            <div className="overview-column">
              <SectionCard title="Finance" count={invoices.length} onView={() => setActiveTab('Finance')}>{renderFinance()}</SectionCard>
              <SectionCard title="Sales" count={deals.length} onView={() => setActiveTab('Sales')}>{renderSales()}</SectionCard>
            </div>
            <SectionCard title="Before the call" count={checklist.length}>
              <div className="checklist-progress"><span>{completed.length}/{checklist.length} completed</span><div className="checklist-track"><div style={{ width: `${completed.length / checklist.length * 100}%` }} /></div></div>
              <div className="checklist">
                {checklist.map((task) => (
                  <label className="checklist-item" key={task.id}>
                    <input type="checkbox" checked={completed.includes(task.id)} onChange={() => toggleTask(task.id)} />
                    <div><p className={completed.includes(task.id) ? 'task-done' : ''}>{task.text}</p><span className={task.type}>{task.type === 'us' ? 'Our action' : 'Ask client'}</span></div>
                  </label>
                ))}
              </div>
            </SectionCard>
          </div>
        )}

        {activeTab === 'Projects' && <SectionCard title="Projects" count={projects.length}>{renderProject()}</SectionCard>}
        {activeTab === 'Finance' && <SectionCard title="Invoices & Payments" count={invoices.length}>{renderFinance()}</SectionCard>}
        {activeTab === 'Hiring' && <SectionCard title="Related Candidates" count={candidates.length}>{renderHiring()}</SectionCard>}
        {activeTab === 'Sales' && <SectionCard title="Sales Opportunities" count={deals.length}>{renderSales()}</SectionCard>}
        {activeTab === 'Messages' && (
          <SectionCard title="Communication History" count={messageList.length}>
            <div className="message-search"><input type="search" placeholder="Search messages..." value={search} onChange={(event) => setSearch(event.target.value)} /></div>
            {renderMessages()}
          </SectionCard>
        )}
      </div>

      {showMessage && (
        <div className="client-message-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowMessage(false)
        }}>
          <div className="client-message-modal">
            <div className="client-message-modal-header"><div><h2>{messageMode === 'reply' ? 'Reply to client' : 'Log a message'}</h2><p>Record a communication with {client.name}</p></div><button type="button" onClick={() => setShowMessage(false)}>×</button></div>
            <form onSubmit={sendMessage}>
              <label htmlFor="logged-client">Client</label>
              <input id="logged-client" value={client.name} disabled />
              <label htmlFor="logged-message">Message / Notes</label>
              <textarea id="logged-message" rows="5" placeholder="Write your message or call notes..." value={messageText} onChange={(event) => setMessageText(event.target.value)} required />
              <div className="client-message-actions">
                <Button variant="secondary" onClick={() => setShowMessage(false)}>Cancel</Button>
                <Button type="submit">Save message</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}
