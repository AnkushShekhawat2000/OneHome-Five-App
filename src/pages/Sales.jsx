import { useMemo, useState } from 'react'
import './Sales.css'

const initialDeals = [
  { id: 1, name: 'Mobile App Expansion', account: 'Acme Technologies', source: 'Existing Account', followUp: '24 Dec', value: 200000, stage: 'Negotiation', waiting: 'Waiting on client' },
  { id: 2, name: 'Annual Support Retainer', account: 'TechCorp', source: 'Existing Account', followUp: '27 Dec', value: 150000, stage: 'Proposal', waiting: 'Waiting on client' },
  { id: 3, name: 'Phase 2 Automated Billing', account: 'Nova Solutions', source: 'Existing Account', followUp: '18 Dec', value: 80000, stage: 'Won', waiting: '' },
  { id: 4, name: 'Inventory Analytics Suite', account: 'Kestrel Retail (Prospect)', source: 'Inbound Website', followUp: '26 Dec', value: 180000, stage: 'Qualified', waiting: 'Waiting on us' },
  { id: 5, name: 'Field Operations App', account: 'Orbit Energy (Prospect)', source: 'Partner Referral', followUp: '29 Dec', value: 240000, stage: 'Lead', waiting: 'Waiting on us' },
]

const stages = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost']
const tabs = ['All deals', 'Lead', 'Proposal', 'Negotiation', 'Won']

function formatMoney(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export default function Sales() {
  const [deals, setDeals] = useState(initialDeals)
  const [activeTab, setActiveTab] = useState('All deals')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [newDeal, setNewDeal] = useState({
    name: '',
    account: '',
    source: 'Inbound Website',
    followUp: '',
    value: '',
    stage: 'Lead',
    waiting: 'Waiting on us',
  })

  const activePipeline = deals
    .filter((deal) => !['Won', 'Lost'].includes(deal.stage))
    .reduce((sum, deal) => sum + deal.value, 0)
  const wonDeals = deals
    .filter((deal) => deal.stage === 'Won')
    .reduce((sum, deal) => sum + deal.value, 0)
  const openOpportunities = deals.filter((deal) => !['Won', 'Lost'].includes(deal.stage)).length

  const filteredDeals = useMemo(() => deals.filter((deal) => {
    const matchesTab = activeTab === 'All deals' || deal.stage === activeTab
    const query = search.toLowerCase()
    const matchesSearch =
      deal.name.toLowerCase().includes(query) ||
      deal.account.toLowerCase().includes(query)
    return matchesTab && matchesSearch
  }), [deals, activeTab, search])

  function updateStage(id, stage) {
    setDeals((previous) => previous.map((deal) =>
      deal.id === id ? { ...deal, stage } : deal,
    ))
  }

  function addDeal(event) {
    event.preventDefault()
    if (!newDeal.name.trim() || !newDeal.account.trim()) return

    setDeals((previous) => [
      ...previous,
      {
        ...newDeal,
        id: Date.now(),
        value: Number(newDeal.value) || 0,
        followUp: newDeal.followUp
          ? new Date(`${newDeal.followUp}T00:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
          : 'Not set',
      },
    ])
    setNewDeal({
      name: '',
      account: '',
      source: 'Inbound Website',
      followUp: '',
      value: '',
      stage: 'Lead',
      waiting: 'Waiting on us',
    })
    setShowModal(false)
    setActiveTab('All deals')
  }

  return (
    <main className="sales-page">
      <div className="sales-container">
        <div className="sales-header">
          <div>
            <h1>Sales</h1>
            <p>Potential deals and expansion opportunities across new prospects and existing clients.</p>
          </div>
          <button className="add-deal-btn" type="button" onClick={() => setShowModal(true)}>
            <span aria-hidden="true">＋</span>
            Add deal
          </button>
        </div>

        <div className="sales-stats">
          <div className="sales-stat">
            <span className="sales-stat-label">↗ Active pipeline</span>
            <strong>{formatMoney(activePipeline)}</strong>
          </div>
          <div className="sales-stat">
            <span className="sales-stat-label won-label">✓ Won deals</span>
            <strong>{formatMoney(wonDeals)}</strong>
          </div>
          <div className="sales-stat">
            <span className="sales-stat-label">₹ Open opportunities</span>
            <strong>{openOpportunities}</strong>
          </div>
        </div>

        <div className="sales-toolbar">
          <div className="sales-tabs">
            {tabs.map((tab) => {
              const count = tab === 'All deals'
                ? deals.length
                : deals.filter((deal) => deal.stage === tab).length
              return (
                <button
                  key={tab}
                  type="button"
                  className={`sales-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}<span>{count}</span>
                </button>
              )
            })}
          </div>
          <div className="sales-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search deals..."
            />
          </div>
        </div>

        <div className="deals-table-wrapper">
          <table className="deals-table">
            <thead>
              <tr>
                <th>Deal</th>
                <th>Account</th>
                <th>Source</th>
                <th>Follow-up</th>
                <th className="value-heading">Value</th>
                <th className="stage-heading">Stage</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {filteredDeals.map((deal) => (
                <tr key={deal.id}>
                  <td>
                    <div className="deal-name">{deal.name}</div>
                    {deal.waiting && (
                      <div className={`deal-waiting ${deal.waiting === 'Waiting on client' ? 'client' : 'us'}`}>
                        {deal.waiting === 'Waiting on client' ? '◷' : '↗'} {deal.waiting}
                      </div>
                    )}
                  </td>
                  <td>
                    <span className={deal.account.includes('Prospect') ? 'prospect-account' : 'deal-account'}>
                      {deal.account}
                    </span>
                  </td>
                  <td className="deal-source">{deal.source}</td>
                  <td className="deal-follow-up">{deal.followUp}</td>
                  <td className="deal-value">{formatMoney(deal.value)}</td>
                  <td className="stage-cell">
                    <span className={`deal-stage ${deal.stage.toLowerCase()}`}>
                      {deal.stage === 'Won' ? '✓' : deal.stage === 'Lead' ? '○' : '◷'} {deal.stage}
                    </span>
                  </td>
                  <td>
                    <select
                      className="deal-stage-select"
                      value={deal.stage}
                      onChange={(event) => updateStage(deal.id, event.target.value)}
                      aria-label={`Update stage for ${deal.name}`}
                    >
                      {stages.map((stage) => <option key={stage}>{stage}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
              {filteredDeals.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="deals-empty">
                      <div>⌕</div>
                      <p>No deals found</p>
                      <span>Try another search or filter.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="sales-footer">Showing {filteredDeals.length} of {deals.length} deals</p>
      </div>

      {showModal && (
        <div className="sales-modal-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowModal(false)
        }}>
          <div className="sales-modal">
            <div className="sales-modal-header">
              <div>
                <h2>Add new deal</h2>
                <p>Add a new sales opportunity to your pipeline.</p>
              </div>
              <button type="button" onClick={() => setShowModal(false)} aria-label="Close modal">×</button>
            </div>
            <form onSubmit={addDeal}>
              <div className="sales-form-group">
                <label htmlFor="deal-name">Deal name *</label>
                <input
                  id="deal-name"
                  required
                  value={newDeal.name}
                  onChange={(event) => setNewDeal({ ...newDeal, name: event.target.value })}
                  placeholder="e.g. Website Expansion"
                />
              </div>
              <div className="sales-form-group">
                <label htmlFor="deal-account">Account / Client *</label>
                <input
                  id="deal-account"
                  required
                  value={newDeal.account}
                  onChange={(event) => setNewDeal({ ...newDeal, account: event.target.value })}
                  placeholder="Enter client name"
                />
              </div>
              <div className="sales-form-row">
                <div className="sales-form-group">
                  <label htmlFor="deal-value">Deal value (₹)</label>
                  <input
                    id="deal-value"
                    type="number"
                    min="0"
                    value={newDeal.value}
                    onChange={(event) => setNewDeal({ ...newDeal, value: event.target.value })}
                    placeholder="200000"
                  />
                </div>
                <div className="sales-form-group">
                  <label htmlFor="deal-follow-up">Follow-up date</label>
                  <input
                    id="deal-follow-up"
                    type="date"
                    value={newDeal.followUp}
                    onChange={(event) => setNewDeal({ ...newDeal, followUp: event.target.value })}
                  />
                </div>
              </div>
              <div className="sales-form-row">
                <div className="sales-form-group">
                  <label htmlFor="deal-source">Deal source</label>
                  <select id="deal-source" value={newDeal.source} onChange={(event) => setNewDeal({ ...newDeal, source: event.target.value })}>
                    <option>Inbound Website</option>
                    <option>Existing Account</option>
                    <option>Partner Referral</option>
                    <option>LinkedIn</option>
                    <option>Cold Outreach</option>
                  </select>
                </div>
                <div className="sales-form-group">
                  <label htmlFor="deal-stage">Stage</label>
                  <select id="deal-stage" value={newDeal.stage} onChange={(event) => setNewDeal({ ...newDeal, stage: event.target.value })}>
                    {stages.map((stage) => <option key={stage}>{stage}</option>)}
                  </select>
                </div>
              </div>
              <div className="sales-form-group">
                <label htmlFor="deal-waiting">Waiting status</label>
                <select id="deal-waiting" value={newDeal.waiting} onChange={(event) => setNewDeal({ ...newDeal, waiting: event.target.value })}>
                  <option>Waiting on us</option>
                  <option>Waiting on client</option>
                </select>
              </div>
              <div className="sales-modal-actions">
                <button type="button" className="sales-cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="sales-save-btn">Create deal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}
