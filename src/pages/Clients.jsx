import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, StatusTag } from '../components/ui.jsx'
import './Clients.css'

const initialClients = [
  {
    id: 1,
    name: 'Acme Technologies',
    industry: 'Enterprise Software',
    contact: 'Rahul Sharma',
    email: 'rahul@acme.com',
    initials: 'AT',
    avatar: 'https://i.pravatar.cc/100?img=12',
    projects: 1,
    unpaid: 50000,
    message: 'Today · 11:30 AM',
    status: 'Active',
    lastMessage: 'We have reviewed the homepage design. Please make some changes to the hero section before final approval.',
    phone: '+91 98765 43210',
    location: 'Mumbai, India',
  },
  {
    id: 2,
    name: 'TechCorp',
    industry: 'B2B Cloud Infrastructure',
    contact: 'Amit Kapoor',
    email: 'amit@techcorp.io',
    initials: 'TC',
    avatar: 'https://i.pravatar.cc/100?img=13',
    projects: 1,
    unpaid: 85000,
    message: 'Today · 9:45 AM',
    status: 'Active',
    lastMessage: 'The latest project update looks good. Please share the revised delivery timeline.',
    phone: '+91 98765 12345',
    location: 'Bengaluru, India',
  },
  {
    id: 3,
    name: 'Nova Solutions',
    industry: 'Fintech Operations',
    contact: 'Priya Nair',
    email: 'priya@novasolutions.in',
    initials: 'NS',
    avatar: 'https://i.pravatar.cc/100?img=47',
    projects: 1,
    unpaid: 40000,
    message: '22 Dec · 6:05 PM',
    status: 'Onboarding',
    lastMessage: 'We have completed the onboarding documents. Looking forward to getting started.',
    phone: '+91 98765 67890',
    location: 'Pune, India',
  },
  {
    id: 4,
    name: 'Vertex Logistics',
    industry: 'Supply Chain & Fleet',
    contact: 'Vikram Mehta',
    email: 'v.mehta@vertexlog.in',
    initials: 'VM',
    avatar: null,
    projects: 1,
    unpaid: 0,
    message: '19 Dec · 1:30 PM',
    status: 'Active',
    lastMessage: 'Everything is on track. We will share the remaining requirements shortly.',
    phone: '+91 98765 11111',
    location: 'Delhi, India',
  },
  {
    id: 5,
    name: 'Lumen Health',
    industry: 'Digital Diagnostics',
    contact: 'Ananya Rao',
    email: 'ananya@lumenhealth.co',
    initials: 'AR',
    avatar: null,
    projects: 1,
    unpaid: 62000,
    message: 'Yesterday · 6:40 PM',
    status: 'At Risk',
    lastMessage: 'We have some concerns regarding the project timeline and pending deliverables.',
    phone: '+91 98765 22222',
    location: 'Hyderabad, India',
  },
]

const filters = ['All clients', 'Active', 'Onboarding', 'At Risk']

function formatCurrency(amount) {
  return amount ? `₹${amount.toLocaleString('en-IN')}` : '—'
}

function StatusBadge({ status }) {
  const tone = status === 'Active'
    ? 'success'
    : status === 'At Risk'
      ? 'danger'
      : 'secondary'
  return <StatusTag tone={tone}>{status}</StatusTag>
}

function ClientAvatar({ client }) {
  return (
    <div className="client-avatar">
      {client.avatar ? <img src={client.avatar} alt={client.name} /> : <span>{client.initials}</span>}
    </div>
  )
}

export default function Clients() {
  const navigate = useNavigate()
  const [clients, setClients] = useState(initialClients)
  const [activeFilter, setActiveFilter] = useState('All clients')
  const [search, setSearch] = useState('')
  const [selectedClient, setSelectedClient] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newClient, setNewClient] = useState({
    name: '',
    industry: '',
    contact: '',
    email: '',
    phone: '',
    location: '',
  })

  const counts = useMemo(() => ({
    'All clients': clients.length,
    Active: clients.filter((client) => client.status === 'Active').length,
    Onboarding: clients.filter((client) => client.status === 'Onboarding').length,
    'At Risk': clients.filter((client) => client.status === 'At Risk').length,
  }), [clients])

  const filteredClients = useMemo(() => clients.filter((client) => {
    const matchesFilter = activeFilter === 'All clients' || client.status === activeFilter
    const searchText = search.toLowerCase()
    const matchesSearch =
      client.name.toLowerCase().includes(searchText) ||
      client.contact.toLowerCase().includes(searchText) ||
      client.email.toLowerCase().includes(searchText) ||
      client.industry.toLowerCase().includes(searchText)
    return matchesFilter && matchesSearch
  }), [clients, activeFilter, search])

  function handleAddClient(event) {
    event.preventDefault()
    const client = {
      ...newClient,
      id: Date.now(),
      initials: newClient.name
        .split(' ')
        .map((word) => word[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
      avatar: null,
      projects: 0,
      unpaid: 0,
      message: 'No messages yet',
      lastMessage: 'No communication recorded yet.',
      status: 'Onboarding',
    }
    setClients((previous) => [...previous, client])
    setNewClient({ name: '', industry: '', contact: '', email: '', phone: '', location: '' })
    setShowAddModal(false)
    setActiveFilter('All clients')
  }

  function updateField(event) {
    setNewClient((previous) => ({ ...previous, [event.target.name]: event.target.value }))
  }

  return (
    <main className="clients-page">
      <div className="clients-main">
        <div className="clients-header">
          <div>
            <h1>Clients</h1>
            <p>Select any client to open their unified 360° call brief across modules.</p>
          </div>
          <Button className="add-client-btn" onClick={() => setShowAddModal(true)}>
            <span>＋</span> Add client
          </Button>
        </div>

        <div className="clients-toolbar">
          <div className="client-tabs">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`client-tab ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}<span>{counts[filter]}</span>
              </button>
            ))}
          </div>
          <div className="client-search">
            <span className="search-icon">⌕</span>
            <input type="search" placeholder="Search clients..." value={search} onChange={(event) => setSearch(event.target.value)} />
            {search && <button className="clear-search" type="button" onClick={() => setSearch('')}>×</button>}
          </div>
        </div>

        <div className="clients-table-wrapper">
          <table className="clients-table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Primary contact</th>
                <th>Projects</th>
                <th>Unpaid</th>
                <th>Last message</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr key={client.id}>
                  <td>
                    <div className="client-info">
                      <ClientAvatar client={client} />
                      <div><strong>{client.name}</strong><span>{client.industry}</span></div>
                    </div>
                  </td>
                  <td>
                    <div className="contact-info"><strong>{client.contact}</strong><span>{client.email}</span></div>
                  </td>
                  <td className="project-count">{client.projects}</td>
                  <td className="unpaid-amount">{formatCurrency(client.unpaid)}</td>
                  <td className="message-date">{client.message}</td>
                  <td><StatusBadge status={client.status} /></td>
                  <td>
                    <button className="open-360-btn" type="button" onClick={() => navigate(`/clients/${client.id}`)}>
                      Open 360°<span>↗</span>
                    </button>
                  </td>
                </tr>
              ))}
              {filteredClients.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="clients-empty">
                      <div className="empty-icon">⌕</div>
                      <h3>No clients found</h3>
                      <p>Try changing your search or selected filter.</p>
                      <button type="button" onClick={() => { setSearch(''); setActiveFilter('All clients') }}>Clear filters</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="clients-footer">Showing {filteredClients.length} of {clients.length} clients</div>
      </div>

      {showAddModal && (
        <div className="client-modal-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowAddModal(false)
        }}>
          <div className="client-modal">
            <div className="modal-heading">
              <div><h2>Add new client</h2><p>Add a new company to your workspace.</p></div>
              <button className="modal-close" type="button" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddClient}>
              <label htmlFor="client-name">Company name *</label>
              <input id="client-name" name="name" value={newClient.name} onChange={updateField} placeholder="e.g. Acme Technologies" required />
              <label htmlFor="client-industry">Industry</label>
              <input id="client-industry" name="industry" value={newClient.industry} onChange={updateField} placeholder="e.g. Software" />
              <label htmlFor="client-contact">Primary contact *</label>
              <input id="client-contact" name="contact" value={newClient.contact} onChange={updateField} placeholder="Contact person name" required />
              <label htmlFor="client-email">Email address *</label>
              <input id="client-email" type="email" name="email" value={newClient.email} onChange={updateField} placeholder="name@company.com" required />
              <label htmlFor="client-phone">Phone number</label>
              <input id="client-phone" name="phone" value={newClient.phone} onChange={updateField} placeholder="+91 98765 43210" />
              <label htmlFor="client-location">Location</label>
              <input id="client-location" name="location" value={newClient.location} onChange={updateField} placeholder="City, Country" />
              <div className="modal-actions">
                <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
                <Button type="submit">Add client</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedClient && (
        <div className="client-modal-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedClient(null)
        }}>
          <div className="client-360-modal">
            <div className="modal-heading">
              <div>
                <span className="modal-eyebrow">CLIENT OVERVIEW / 360°</span>
                <h2>{selectedClient.name}</h2>
                <p>{selectedClient.industry}</p>
              </div>
              <button className="modal-close" type="button" onClick={() => setSelectedClient(null)}>×</button>
            </div>
            <div className="client-360-profile">
              <ClientAvatar client={selectedClient} />
              <div>
                <strong>{selectedClient.contact}</strong>
                <span>{selectedClient.email}</span>
                <span>{selectedClient.phone || 'Phone not added'}</span>
                <span>{selectedClient.location || 'Location not added'}</span>
              </div>
              <StatusBadge status={selectedClient.status} />
            </div>
            <div className="client-360-stats">
              <div><span>Projects</span><strong>{selectedClient.projects}</strong></div>
              <div><span>Unpaid amount</span><strong>{formatCurrency(selectedClient.unpaid)}</strong></div>
            </div>
            <section className="last-message-card">
              <span className="modal-eyebrow">LAST MESSAGE FROM CLIENT</span>
              <p>"{selectedClient.lastMessage}"</p>
              <span className="message-time">{selectedClient.message} · {selectedClient.contact}</span>
            </section>
            <div className="client-360-modules">
              <div><span className="module-icon projects-icon">P</span><div><strong>Projects</strong><span>{selectedClient.projects} associated projects</span></div></div>
              <div><span className="module-icon finance-icon">₹</span><div><strong>Finance</strong><span>{formatCurrency(selectedClient.unpaid)} outstanding</span></div></div>
              <div><span className="module-icon hiring-icon">H</span><div><strong>Hiring</strong><span>View associated hiring records</span></div></div>
              <div><span className="module-icon sales-icon">S</span><div><strong>Sales</strong><span>View associated opportunities</span></div></div>
            </div>
            <div className="client-360-footer">
              <button className="cancel-btn" type="button" onClick={() => setSelectedClient(null)}>Close overview</button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
