import { useMemo, useState } from 'react'
import './Hiring.css'

const initialCandidates = [
  { id: 1, name: 'Aman Verma', source: 'LinkedIn', position: 'React Developer', client: 'Acme Technologies', interview: '26 Dec', evaluation: 'Strong TypeScript & design systems portfolio. Technical round pending.', stage: 'Interview' },
  { id: 2, name: 'Divya Menon', source: 'Referral', position: 'React Developer', client: 'Acme Technologies', interview: '—', evaluation: '4.5 yrs React + Vite experience; resume shortlisted for call.', stage: 'Screening' },
  { id: 3, name: 'Siddharth Joshi', source: 'Wellfound', position: 'Backend Developer (Node.js)', client: 'TechCorp', interview: '19 Dec', evaluation: 'Cleared system design round. Waiting on signed offer letter.', stage: 'Selected' },
  { id: 4, name: 'Priya Deshmukh', source: 'Portfolio', position: 'Senior Product Designer', client: 'Internal', interview: '—', evaluation: 'Clean enterprise SaaS case studies; ready for initial review.', stage: 'Applied' },
  { id: 5, name: 'Raghav Khanna', source: 'LinkedIn', position: 'QA Automation Engineer', client: 'Lumen Health', interview: '25 Dec', evaluation: 'Playwright & accessibility testing background; panel scheduled.', stage: 'Interview' },
  { id: 6, name: 'Tanvi Kapoor', source: 'Referral', position: 'React Developer', client: 'Acme Technologies', interview: '—', evaluation: 'Offer accepted; onboarding on 4 Jan 2027.', stage: 'Hired' },
]

const jobs = [
  { title: 'React Developer', department: 'Engineering', count: 3, client: 'Acme Technologies' },
  { title: 'Backend Developer (Node.js)', department: 'Engineering', count: 1, client: 'TechCorp' },
  { title: 'Senior Product Designer', department: 'Design', count: 1, client: 'Internal role' },
  { title: 'QA Automation Engineer', department: 'Quality', count: 1, client: 'Lumen Health' },
]

const stages = ['Applied', 'Screening', 'Interview', 'Selected', 'Hired']

function StatusBadge({ stage }) {
  return (
    <span className={`stage-badge ${stage.toLowerCase()}`}>
      <span className="stage-clock" aria-hidden="true">◷</span>
      {stage}
    </span>
  )
}

export default function Hiring() {
  const [candidates, setCandidates] = useState(initialCandidates)
  const [activeTab, setActiveTab] = useState('All')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({
    name: '',
    source: '',
    position: 'React Developer',
    client: 'Acme Technologies',
    interview: '',
    evaluation: '',
    stage: 'Applied',
  })

  const tabs = ['All', ...stages]
  const counts = useMemo(() => ({
    All: candidates.length,
    ...Object.fromEntries(stages.map((stage) => [
      stage,
      candidates.filter((candidate) => candidate.stage === stage).length,
    ])),
  }), [candidates])

  const filteredCandidates = candidates.filter((candidate) => {
    const matchesTab = activeTab === 'All' || candidate.stage === activeTab
    const searchText = search.toLowerCase()
    const matchesSearch =
      candidate.name.toLowerCase().includes(searchText) ||
      candidate.position.toLowerCase().includes(searchText) ||
      candidate.client.toLowerCase().includes(searchText)
    return matchesTab && matchesSearch
  })

  function updateStage(id, stage) {
    setCandidates((previous) => previous.map((candidate) =>
      candidate.id === id ? { ...candidate, stage } : candidate,
    ))
  }

  function addCandidate(event) {
    event.preventDefault()
    if (!form.name.trim()) return

    setCandidates((previous) => [
      ...previous,
      {
        ...form,
        id: Date.now(),
        interview: form.interview || '—',
        source: form.source || 'Direct',
      },
    ])
    setForm({
      name: '',
      source: '',
      position: 'React Developer',
      client: 'Acme Technologies',
      interview: '',
      evaluation: '',
      stage: 'Applied',
    })
    setShowModal(false)
    setActiveTab('All')
  }

  return (
    <main className="hiring-page">
      <div className="hiring-container">
        <div className="hiring-header">
          <div>
            <h1>Hiring</h1>
            <p>{jobs.length} open roles · {candidates.length} candidates in pipeline</p>
          </div>
          <button className="add-candidate-btn" type="button" onClick={() => setShowModal(true)}>
            <span aria-hidden="true">＋</span>
            Add candidate
          </button>
        </div>

        <div className="job-card-grid">
          {jobs.map((job) => (
            <article className="job-card" key={job.title}>
              <h3>{job.title}</h3>
              <p>{job.department} · {job.count} candidates</p>
              <div className="job-card-footer">
                <span>{job.client === 'Internal role' ? 'Internal role' : `For ${job.client}`}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="hiring-toolbar">
          <div className="hiring-tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`hiring-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}<span>{counts[tab]}</span>
              </button>
            ))}
          </div>
          <div className="candidate-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search candidates..."
            />
          </div>
        </div>

        <div className="candidate-table-wrapper">
          <table className="candidate-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Position</th>
                <th>Linked client</th>
                <th>Interview</th>
                <th>Evaluation</th>
                <th className="stage-column">Stage</th>
              </tr>
            </thead>
            <tbody>
              {filteredCandidates.map((candidate) => (
                <tr key={candidate.id}>
                  <td>
                    <p className="candidate-name">{candidate.name}</p>
                    <p className="candidate-source">{candidate.source}</p>
                  </td>
                  <td className="position-cell">{candidate.position}</td>
                  <td className={candidate.client === 'Internal' ? 'internal-client' : 'linked-client'}>
                    {candidate.client}
                  </td>
                  <td className="interview-cell">{candidate.interview}</td>
                  <td className="evaluation-cell">{candidate.evaluation || 'No evaluation added yet.'}</td>
                  <td>
                    <div className="stage-controls">
                      <StatusBadge stage={candidate.stage} />
                      <select
                        value={candidate.stage}
                        onChange={(event) => updateStage(candidate.id, event.target.value)}
                        aria-label={`Update stage for ${candidate.name}`}
                      >
                        {stages.map((stage) => <option key={stage}>{stage}</option>)}
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredCandidates.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="candidate-empty">
                      <div>⌕</div>
                      <p>No candidates found</p>
                      <span>Try another search or change the selected filter.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="hiring-footer">Showing {filteredCandidates.length} of {candidates.length} candidates</p>
      </div>

      {showModal && (
        <div className="hiring-modal-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowModal(false)
        }}>
          <div className="hiring-modal">
            <div className="hiring-modal-header">
              <div>
                <h2>Add candidate</h2>
                <p>Add a new candidate to your hiring pipeline.</p>
              </div>
              <button type="button" onClick={() => setShowModal(false)} aria-label="Close modal">×</button>
            </div>
            <form onSubmit={addCandidate}>
              <div className="hiring-form-group">
                <label htmlFor="candidate-name">Candidate name *</label>
                <input
                  id="candidate-name"
                  required
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Enter candidate name"
                />
              </div>
              <div className="hiring-form-group">
                <label htmlFor="candidate-position">Position</label>
                <select id="candidate-position" value={form.position} onChange={(event) => setForm({ ...form, position: event.target.value })}>
                  {jobs.map((job) => <option key={job.title}>{job.title}</option>)}
                </select>
              </div>
              <div className="hiring-form-group">
                <label htmlFor="candidate-client">Linked client</label>
                <select id="candidate-client" value={form.client} onChange={(event) => setForm({ ...form, client: event.target.value })}>
                  {['Acme Technologies', 'TechCorp', 'Lumen Health', 'Internal'].map((client) => <option key={client}>{client}</option>)}
                </select>
              </div>
              <div className="hiring-form-group">
                <label htmlFor="candidate-source">Source</label>
                <input
                  id="candidate-source"
                  value={form.source}
                  onChange={(event) => setForm({ ...form, source: event.target.value })}
                  placeholder="LinkedIn, Referral, etc."
                />
              </div>
              <div className="hiring-form-group">
                <label htmlFor="candidate-interview">Interview date</label>
                <input
                  id="candidate-interview"
                  type="date"
                  value={form.interview}
                  onChange={(event) => setForm({ ...form, interview: event.target.value })}
                />
              </div>
              <div className="hiring-form-group">
                <label htmlFor="candidate-evaluation">Evaluation</label>
                <textarea
                  id="candidate-evaluation"
                  value={form.evaluation}
                  onChange={(event) => setForm({ ...form, evaluation: event.target.value })}
                  placeholder="Add candidate evaluation..."
                  rows="3"
                />
              </div>
              <div className="hiring-form-group">
                <label htmlFor="candidate-stage">Initial stage</label>
                <select id="candidate-stage" value={form.stage} onChange={(event) => setForm({ ...form, stage: event.target.value })}>
                  {stages.map((stage) => <option key={stage}>{stage}</option>)}
                </select>
              </div>
              <div className="hiring-modal-actions">
                <button type="button" className="hiring-cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="hiring-save-btn">Add candidate</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}
