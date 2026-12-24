import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui.jsx'
import './Home.css'

const initialActions = [
  {
    id: 1,
    module: 'Projects',
    client: 'Acme Technologies',
    title: 'Update hero section copy & screenshot',
    description: 'Rahul asked to tighten hero copy and swap screenshot before final approval.',
    owner: 'Maya Lin',
    waitingFor: 'us',
    due: 'Due today',
    overdue: false,
    done: false,
  },
  {
    id: 2,
    module: 'Projects',
    client: 'Lumen Health',
    title: 'Send patient portal QA checklist',
    description: 'Lumen Health paused retainer release until updated QA plan is shared.',
    owner: 'Neha Kulkarni',
    waitingFor: 'us',
    due: '1d overdue',
    overdue: true,
    done: false,
  },
  {
    id: 3,
    module: 'Hiring',
    client: 'Acme Technologies',
    title: 'Schedule React Developer technical interview',
    description: 'Aman Verma cleared screening for Acme Technologies staffing request.',
    owner: 'Jordan Patel',
    waitingFor: 'us',
    due: 'Due today',
    overdue: false,
    done: false,
  },
  {
    id: 4,
    module: 'Sales',
    client: 'Kestrel Retail',
    title: 'Prepare discovery deck for Kestrel Retail',
    description: 'Send tailored scope estimate ahead of Friday qualification call.',
    owner: 'Alex Morgan',
    waitingFor: 'us',
    due: '2d',
    overdue: false,
    done: false,
  },
  {
    id: 5,
    module: 'Projects',
    client: 'Acme Technologies',
    title: 'Final homepage design approval',
    description: 'Waiting on Rahul Sharma to confirm final direction on Website Redesign.',
    owner: 'Rahul Sharma',
    waitingFor: 'client',
    due: '1d overdue',
    overdue: true,
    done: false,
  },
  {
    id: 6,
    module: 'Finance',
    client: 'Nova Solutions',
    title: 'Invoice INV-103 payment overdue (₹40,000)',
    description: 'Nova Solutions finance team promised settlement by Friday morning.',
    owner: 'Priya Nair',
    waitingFor: 'client',
    due: '1d overdue',
    overdue: true,
    done: false,
  },
  {
    id: 7,
    module: 'Sales',
    client: 'Acme Technologies',
    title: 'Mobile App Expansion proposal feedback',
    description: 'Acme Technologies reviewing ₹2,00,000 expansion proposal before signing.',
    owner: 'Rahul Sharma',
    waitingFor: 'client',
    due: 'Due today',
    overdue: false,
    done: false,
  },
  {
    id: 8,
    module: 'Clients',
    client: 'TechCorp',
    title: 'SSO security review sign-off',
    description: 'TechCorp security lead reviewing error states before App Store submission.',
    owner: 'Amit Kapoor',
    waitingFor: 'client',
    due: 'Due today',
    overdue: false,
    done: false,
  },
  {
    id: 9,
    module: 'Finance',
    client: 'Lumen Health',
    title: 'Invoice INV-106 overdue (₹62,000)',
    description: 'Lumen Health holding payment pending QA timeline alignment.',
    owner: 'Ananya Rao',
    waitingFor: 'client',
    due: '1d overdue',
    overdue: true,
    done: false,
  },
]

const initialCalls = [
  { id: 1, client: 'Acme Technologies', contact: 'Rahul Sharma', time: '12:00 PM', minutes: 10 },
  { id: 2, client: 'Lumen Health', contact: 'Ananya Rao', time: '02:30 PM', minutes: 160 },
]

const modules = ['All modules', 'Projects', 'Clients', 'Finance', 'Hiring', 'Sales']

function formatCount(value) {
  return String(value).padStart(2, '0')
}

function ActionCard({ item, onDone, onNudge, onBrief, nudged }) {
  return (
    <article className="action-card">
      <div className="action-card-top">
        <div className="action-meta">
          <span>{item.module}</span>
          <span className="meta-dot">·</span>
          <span className="client-name">{item.client}</span>
          <span className="meta-dot">·</span>
          <span className={item.overdue ? 'overdue-text' : ''}>{item.due}</span>
        </div>
        <span className={`waiting-tag ${item.waitingFor === 'us' ? 'waiting-us' : 'waiting-client'}`}>
          {item.waitingFor === 'us' ? '↗ Waiting on us' : '◷ Waiting on client'}
        </span>
      </div>

      <h3>{item.title}</h3>
      <p className="action-description">{item.description}</p>

      <div className="action-footer">
        <span className="owner-name">
          {item.waitingFor === 'us' ? 'Owner:' : 'Awaiting:'} {item.owner}
        </span>
        <div className="action-buttons">
          <button className="brief-button" type="button" onClick={() => onBrief(item)}>
            Brief
          </button>
          {item.waitingFor === 'client' && (
            <button className="nudge-button" type="button" onClick={() => onNudge(item)}>
              {nudged ? '✓ Nudged' : '↗ Nudge'}
            </button>
          )}
          <button className="done-button" type="button" onClick={() => onDone(item.id)}>
            ✓ Done
          </button>
        </div>
      </div>
    </article>
  )
}

function AddActionModal({ onClose, onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [client, setClient] = useState('')
  const [module, setModule] = useState('Projects')
  const [waitingFor, setWaitingFor] = useState('us')
  const [owner, setOwner] = useState('Alex Morgan')

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim() || !client.trim()) return

    onAdd({
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      client: client.trim(),
      module,
      waitingFor,
      owner: owner.trim() || 'Alex Morgan',
      due: 'Due today',
      overdue: false,
      done: false,
    })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="action-modal" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Add action item</h2>
            <p>Create a new task for your workspace.</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="action-title">Action title</label>
            <input id="action-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to be done?" required />
          </div>
          <div className="form-group">
            <label htmlFor="action-description">Description</label>
            <textarea id="action-description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Add some details..." rows="3" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="action-client">Client</label>
              <input id="action-client" value={client} onChange={(event) => setClient(event.target.value)} placeholder="Client name" required />
            </div>
            <div className="form-group">
              <label htmlFor="action-module">Module</label>
              <select id="action-module" value={module} onChange={(event) => setModule(event.target.value)}>
                {modules.slice(1).map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="action-waiting">Waiting for</label>
              <select id="action-waiting" value={waitingFor} onChange={(event) => setWaitingFor(event.target.value)}>
                <option value="us">Our team</option>
                <option value="client">Client</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="action-owner">Owner / Contact</label>
              <input id="action-owner" value={owner} onChange={(event) => setOwner(event.target.value)} placeholder="Person name" />
            </div>
          </div>
          <div className="modal-actions">
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit">Add action item</Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const [actions, setActions] = useState(initialActions)
  const [nudgedIds, setNudgedIds] = useState([])
  const [calls] = useState(initialCalls)
  const [activeTab, setActiveTab] = useState('All open')
  const [search, setSearch] = useState('')
  const [selectedModule, setSelectedModule] = useState('All modules')
  const [showModal, setShowModal] = useState(false)

  const openActions = actions.filter((item) => !item.done)
  const completedActions = actions.filter((item) => item.done)
  const waitingOnUs = openActions.filter((item) => item.waitingFor === 'us')
  const waitingOnClient = openActions.filter((item) => item.waitingFor === 'client')
  const overdueActions = openActions.filter((item) => item.overdue)

  const filteredActions = useMemo(() => {
    let result = actions
    if (activeTab === 'All open') result = result.filter((item) => !item.done)
    if (activeTab === 'Waiting on us') result = result.filter((item) => !item.done && item.waitingFor === 'us')
    if (activeTab === 'Waiting on client') result = result.filter((item) => !item.done && item.waitingFor === 'client')
    if (activeTab === 'Completed') result = result.filter((item) => item.done)
    if (selectedModule !== 'All modules') result = result.filter((item) => item.module === selectedModule)
    if (search.trim()) {
      const query = search.toLowerCase()
      result = result.filter((item) =>
        `${item.title} ${item.description} ${item.client} ${item.owner} ${item.module}`.toLowerCase().includes(query),
      )
    }
    return result
  }, [actions, activeTab, selectedModule, search])

  function handleDone(id) {
    setActions((previous) => previous.map((item) => item.id === id ? { ...item, done: true } : item))
  }

  function handleAddAction(newAction) {
    setActions((previous) => [newAction, ...previous])
    setActiveTab('All open')
    setSelectedModule('All modules')
    setSearch('')
  }

  function handleNudge(item) {
    setNudgedIds((previous) => previous.includes(item.id) ? previous : [...previous, item.id])
  }

  function handleBrief(item) {
    const clientId = item.client === 'Acme Technologies'
      ? 1
      : item.client === 'TechCorp'
        ? 2
        : item.client === 'Nova Solutions'
          ? 3
          : item.client === 'Vertex Logistics'
            ? 4
            : 5
    navigate(`/clients/${clientId}`)
  }

  const tabs = [
    { label: 'All open', count: openActions.length },
    { label: 'Waiting on us', count: waitingOnUs.length },
    { label: 'Waiting on client', count: waitingOnClient.length },
    { label: 'Completed', count: completedActions.length },
  ]
  const showUsColumn = activeTab === 'All open' || activeTab === 'Waiting on us'
  const showClientColumn = activeTab === 'All open' || activeTab === 'Waiting on client'

  return (
    <main className="home-page">
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div>
            <h1>Good morning, Alex</h1>
            <p>Thursday, December 24 · Daily attention across 5 modules</p>
          </div>
          <Button className="add-action-button" onClick={() => setShowModal(true)}>
            + Add action item
          </Button>
        </header>

        <section className="call-banner">
          <div className="call-banner-content">
            <span className="info-icon">ⓘ</span>
            <div>
              <h3>Client call in 10 minutes · Acme Technologies</h3>
              <p>With Rahul Sharma (VP Product) at Today, 12:00 PM. Review the latest message and all module updates before joining.</p>
            </div>
          </div>
          <button className="prepare-button" type="button" onClick={() => navigate('/clients/1')}>
            ◉ Prepare for call →
          </button>
        </section>

        <section className="summary-grid">
          <div className="summary-card">
            <span>Needs attention</span><strong>{formatCount(openActions.length)}</strong><small>Across 5 active modules</small>
          </div>
          <div className="summary-card">
            <span className="summary-us">↗ Waiting on us</span><strong>{formatCount(waitingOnUs.length)}</strong><small>Our team owns the next move</small>
          </div>
          <div className="summary-card">
            <span className="summary-client">◷ Waiting on client</span><strong>{formatCount(waitingOnClient.length)}</strong><small>Approvals, replies & payments</small>
          </div>
          <div className="summary-card">
            <span className="summary-overdue">Overdue</span><strong>{formatCount(overdueActions.length)}</strong><small>Past target due date</small>
          </div>
        </section>

        <section className="action-toolbar">
          <div className="dashboard-tabs">
            {tabs.map((tab) => (
              <button key={tab.label} type="button" className={`tab-button ${activeTab === tab.label ? 'active' : ''}`} onClick={() => setActiveTab(tab.label)}>
                {tab.label}<span>{tab.count}</span>
              </button>
            ))}
          </div>
          <div className="toolbar-filters">
            <div className="search-box">
              <span>⌕</span>
              <input type="search" placeholder="Search items..." value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>
            <select className="module-select" value={selectedModule} onChange={(event) => setSelectedModule(event.target.value)}>
              {modules.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
        </section>

        <section className="action-columns">
          {showUsColumn && (
            <div className="action-column">
              <div className="column-heading">
                <div><span className="column-status us-status">↗ Waiting on us</span><span className="column-subtitle">Our team next</span></div>
                <strong>{filteredActions.filter((item) => !item.done && item.waitingFor === 'us').length}</strong>
              </div>
              {filteredActions.filter((item) => !item.done && item.waitingFor === 'us').length === 0 ? (
                <div className="column-empty">No tasks waiting on your team.</div>
              ) : filteredActions.filter((item) => !item.done && item.waitingFor === 'us').map((item) => (
                <ActionCard key={item.id} item={item} onDone={handleDone} onNudge={handleNudge} onBrief={handleBrief} nudged={nudgedIds.includes(item.id)} />
              ))}
            </div>
          )}

          {showClientColumn && (
            <div className="action-column">
              <div className="column-heading">
                <div><span className="column-status client-status">◷ Waiting on client</span><span className="column-subtitle">Client response needed</span></div>
                <strong>{filteredActions.filter((item) => !item.done && item.waitingFor === 'client').length}</strong>
              </div>
              {filteredActions.filter((item) => !item.done && item.waitingFor === 'client').length === 0 ? (
                <div className="column-empty">No pending client responses.</div>
              ) : filteredActions.filter((item) => !item.done && item.waitingFor === 'client').map((item) => (
                <ActionCard key={item.id} item={item} onDone={handleDone} onNudge={handleNudge} onBrief={handleBrief} nudged={nudgedIds.includes(item.id)} />
              ))}
            </div>
          )}

          {activeTab === 'Completed' && (
            <div className="action-column completed-column">
              <div className="column-heading">
                <div><span className="column-status completed-status">✓ Completed</span><span className="column-subtitle">Finished action items</span></div>
                <strong>{filteredActions.length}</strong>
              </div>
              {filteredActions.length === 0 ? (
                <div className="column-empty">No completed items found.</div>
              ) : filteredActions.map((item) => (
                <article className="action-card completed-card" key={item.id}>
                  <div className="action-meta">{item.module} · {item.client}</div>
                  <h3>{item.title}</h3>
                  <p className="action-description">{item.description}</p>
                  <span className="completed-label">✓ Completed</span>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="upcoming-section">
          <div className="upcoming-heading">
            <h2>Upcoming client calls</h2>
            <span>Click any client to open their full 360° call brief</span>
          </div>
          <div className="upcoming-list">
            {calls.map((call) => (
              <button className="upcoming-card" type="button" key={call.id} onClick={() => navigate(`/clients/${call.id}`)}>
                <div><strong>{call.client}</strong><p>{call.contact} · {call.time}</p></div>
                <span>{call.minutes <= 30 ? `In ${call.minutes} min` : call.time} →</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {showModal && <AddActionModal onClose={() => setShowModal(false)} onAdd={handleAddAction} />}
    </main>
  )
}
