import { useMemo, useState } from 'react'
import './Finance.css'

const initialInvoices = [
  { id: 'INV-101', client: 'Acme Technologies', description: 'Website Redesign — Milestone 2 (Development)', dueDate: '25 Dec', amount: 50000, status: 'Pending' },
  { id: 'INV-102', client: 'TechCorp', description: 'Mobile App v2 — Beta Delivery', dueDate: '27 Dec', amount: 85000, status: 'Pending' },
  { id: 'INV-103', client: 'Nova Solutions', description: 'Analytics Dashboard — Final Handover', dueDate: '18 Dec', amount: 40000, status: 'Overdue' },
  { id: 'INV-104', client: 'Acme Technologies', description: 'Website Redesign — Milestone 1 (Discovery & UI)', dueDate: '26 Nov', amount: 75000, status: 'Paid' },
  { id: 'INV-105', client: 'Vertex Logistics', description: 'Fleet Dispatch Portal — Q4 Pilot', dueDate: '15 Dec', amount: 120000, status: 'Paid' },
  { id: 'INV-106', client: 'Lumen Health', description: 'Patient Booking Portal — Monthly Retainer', dueDate: '16 Dec', amount: 62000, status: 'Overdue' },
]

function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`
}

function Finance() {
  const [invoices, setInvoices] = useState(initialInvoices)
  const [activeTab, setActiveTab] = useState('All invoices')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ client: '', description: '', dueDate: '', amount: '' })

  const stats = useMemo(() => ({
    collected: invoices.filter((invoice) => invoice.status === 'Paid').reduce((sum, invoice) => sum + invoice.amount, 0),
    pending: invoices.filter((invoice) => invoice.status === 'Pending').reduce((sum, invoice) => sum + invoice.amount, 0),
    overdue: invoices.filter((invoice) => invoice.status === 'Overdue').reduce((sum, invoice) => sum + invoice.amount, 0),
  }), [invoices])

  const tabs = [
    { name: 'All invoices', count: invoices.length },
    { name: 'Paid', count: invoices.filter((invoice) => invoice.status === 'Paid').length },
    { name: 'Pending', count: invoices.filter((invoice) => invoice.status === 'Pending').length },
    { name: 'Overdue', count: invoices.filter((invoice) => invoice.status === 'Overdue').length },
  ]

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesTab = activeTab === 'All invoices' || invoice.status === activeTab
    const query = search.toLowerCase()
    const matchesSearch =
      invoice.id.toLowerCase().includes(query) ||
      invoice.client.toLowerCase().includes(query) ||
      invoice.description.toLowerCase().includes(query)
    return matchesTab && matchesSearch
  })

  function markAsPaid(id) {
    setInvoices((previous) => previous.map((invoice) =>
      invoice.id === id ? { ...invoice, status: 'Paid' } : invoice,
    ))
  }

  function handleCreateInvoice(event) {
    event.preventDefault()
    if (
      !form.client.trim() ||
      !form.description.trim() ||
      !form.dueDate ||
      !form.amount ||
      Number(form.amount) <= 0
    ) return

    const date = new Date(form.dueDate)
    const dueDate = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
    const newInvoice = {
      id: `INV-${101 + invoices.length}`,
      client: form.client,
      description: form.description,
      dueDate,
      amount: Number(form.amount),
      status: 'Pending',
    }

    setInvoices((previous) => [newInvoice, ...previous])
    setForm({ client: '', description: '', dueDate: '', amount: '' })
    setShowModal(false)
    setActiveTab('All invoices')
    setSearch('')
  }

  return (
    <main className="finance-page">
      <div className="finance-container">
        <div className="finance-header">
          <div>
            <h1>Finance</h1>
            <p>Track invoices, collected revenue, and payments waiting on clients.</p>
          </div>
          <button className="create-invoice-btn" type="button" onClick={() => setShowModal(true)}>
            <span>＋</span> Create invoice
          </button>
        </div>

        <div className="finance-stats">
          <div className="finance-stat">
            <span className="stat-label collected-label">Total collected</span>
            <h2>{formatCurrency(stats.collected)}</h2>
          </div>
          <div className="finance-stat">
            <span className="stat-label pending-label">Pending payment</span>
            <h2>{formatCurrency(stats.pending)}</h2>
          </div>
          <div className="finance-stat">
            <span className="stat-label overdue-label">Overdue</span>
            <h2>{formatCurrency(stats.overdue)}</h2>
          </div>
        </div>

        <div className="invoice-toolbar">
          <div className="invoice-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                type="button"
                className={`invoice-tab ${activeTab === tab.name ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.name)}
              >
                {tab.name}<span>{tab.count}</span>
              </button>
            ))}
          </div>
          <div className="invoice-search">
            <span>⌕</span>
            <input type="search" placeholder="Search invoices..." value={search} onChange={(event) => setSearch(event.target.value)} />
            {search && <button type="button" onClick={() => setSearch('')}>×</button>}
          </div>
        </div>

        <div className="invoice-table-wrapper">
          <table className="invoice-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Client</th>
                <th>Description</th>
                <th>Due date</th>
                <th className="amount-column">Amount</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="invoice-id">{invoice.id}</td>
                  <td><span className="invoice-client">{invoice.client}</span></td>
                  <td className="invoice-description">{invoice.description}</td>
                  <td className="invoice-date">{invoice.dueDate}</td>
                  <td className="invoice-amount">{formatCurrency(invoice.amount)}</td>
                  <td>
                    <span className={`invoice-status ${invoice.status.toLowerCase()}`}>
                      <span className="status-dot">
                        {invoice.status === 'Paid' ? '✓' : invoice.status === 'Pending' ? '◷' : '!'}
                      </span>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="invoice-action">
                    {invoice.status !== 'Paid' ? (
                      <button className="mark-paid-btn" type="button" onClick={() => markAsPaid(invoice.id)}>Mark paid</button>
                    ) : <span className="settled-text">Settled</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredInvoices.length === 0 && (
            <div className="invoice-empty">
              <div className="empty-icon">▤</div>
              <h3>No invoices found</h3>
              <p>Try changing your search or selecting another filter.</p>
            </div>
          )}
        </div>
        <div className="invoice-footer">
          Showing {filteredInvoices.length} of {invoices.length} invoices
        </div>
      </div>

      {showModal && (
        <div className="finance-modal-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowModal(false)
        }}>
          <div className="finance-modal">
            <div className="modal-header">
              <div><h2>Create invoice</h2><p>Add a new invoice for your client.</p></div>
              <button className="modal-close" type="button" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleCreateInvoice}>
              <label htmlFor="invoice-client">Client name</label>
              <input
                id="invoice-client"
                type="text"
                placeholder="e.g. Acme Technologies"
                value={form.client}
                onChange={(event) => setForm({ ...form, client: event.target.value })}
                required
              />
              <label htmlFor="invoice-description">Invoice description</label>
              <input
                id="invoice-description"
                type="text"
                placeholder="Enter invoice description"
                value={form.description}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
                required
              />
              <div className="modal-form-row">
                <div>
                  <label htmlFor="invoice-due-date">Due date</label>
                  <input
                    id="invoice-due-date"
                    type="date"
                    value={form.dueDate}
                    onChange={(event) => setForm({ ...form, dueDate: event.target.value })}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="invoice-amount">Amount (₹)</label>
                  <input
                    id="invoice-amount"
                    type="number"
                    placeholder="50000"
                    min="1"
                    value={form.amount}
                    onChange={(event) => setForm({ ...form, amount: event.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="save-invoice-btn">Create invoice</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}

export default Finance
