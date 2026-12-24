import { useState } from 'react'
import { Button, Card, StatusTag } from '../components/ui.jsx'
import './DesignSystem.css'

const colors = [
  { name: 'Primary', hex: '#2563eb', className: 'primary' },
  { name: 'Success', hex: '#15803d', className: 'success' },
  { name: 'Warning', hex: '#d97706', className: 'warning' },
  { name: 'Danger', hex: '#dc2626', className: 'danger' },
  { name: 'Secondary', hex: '#64748b', className: 'secondary' },
]

const spacing = [
  ['4px', '4'],
  ['8px', '8'],
  ['16px', '16'],
  ['24px', '24'],
  ['32px', '32'],
  ['48px', '48'],
]

function SectionHeading({ title, description }) {
  return (
    <div className="ds-section-heading">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  )
}

export default function DesignSystem() {
  const [activeTab, setActiveTab] = useState('Overview')

  return (
    <main className="design-system-page">
      <header className="ds-page-header">
        <div>
          <h1>Design System</h1>
          <p>Reusable foundations and components for the Nexus Workspace.</p>
        </div>
        <StatusTag tone="success">Version 1.0</StatusTag>
      </header>

      <section className="ds-foundations">
        <SectionHeading title="Colors" description="Core palette for actions, feedback, and surfaces." />
        <div className="color-grid">
          {colors.map((color) => (
            <div className="color-item" key={color.name}>
              <div className={`color-swatch ${color.className}`} />
              <strong>{color.name}</strong>
              <span>{color.hex}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="ds-foundations">
        <SectionHeading title="Typography" description="Consistent hierarchy across all workspace pages." />
        <div className="typography-grid">
          <div><span>Page heading</span><strong className="type-page">Projects</strong><small>28px / 600</small></div>
          <div><span>Section heading</span><strong className="type-section">Overview</strong><small>20px / 600</small></div>
          <div><span>Card heading</span><strong className="type-card">Total Revenue</strong><small>16px / 600</small></div>
          <div><span>Body text</span><p className="type-body">Payment details and workspace updates.</p><small>14px / 400</small></div>
          <div><span>Caption</span><strong className="type-caption">Updated 24 Dec</strong><small>12px / 500</small></div>
        </div>
      </section>

      <section className="ds-foundations">
        <SectionHeading title="Spacing" description="A 4px-based spacing scale for layout and components." />
        <div className="spacing-grid">
          {spacing.map(([label, size]) => (
            <div className="spacing-item" key={label}>
              <div className="spacing-track">
                <span style={{ width: `${size}px` }} />
              </div>
              <strong>{label}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="ds-components">
        <SectionHeading title="Components" description="Eight reusable patterns used across the application." />
        <div className="component-grid">
          <Card className="component-card">
            <div className="component-card-heading"><h3>1. Buttons</h3><span>Primary & secondary actions</span></div>
            <div className="button-example">
              <Button>Primary action</Button>
              <Button variant="secondary">Secondary action</Button>
            </div>
          </Card>

          <Card className="component-card">
            <div className="component-card-heading"><h3>2. Input</h3><span>Search and text fields</span></div>
            <div className="ds-input-wrap">
              <span aria-hidden="true">⌕</span>
              <input type="search" placeholder="Search clients..." aria-label="Search clients" />
            </div>
          </Card>

          <Card className="component-card table-example-card">
            <div className="component-card-heading"><h3>3. Table row</h3><span>Standard compact row</span></div>
            <div className="ds-table-row">
              <strong>Acme Technologies</strong>
              <span>Rahul Sharma</span>
              <StatusTag tone="success">Active</StatusTag>
            </div>
          </Card>

          <Card className="component-card">
            <div className="component-card-heading"><h3>4. Status tags</h3><span>Progress and payment states</span></div>
            <div className="tag-example">
              <StatusTag tone="success">Completed</StatusTag>
              <StatusTag tone="warning">Pending</StatusTag>
              <StatusTag tone="danger">Overdue</StatusTag>
            </div>
          </Card>

          <Card className="component-card">
            <div className="component-card-heading"><h3>5. Card</h3><span>Metric summary</span></div>
            <div className="metric-example">
              <span>Total Revenue</span>
              <strong>₹2,50,000</strong>
            </div>
          </Card>

          <Card className="component-card">
            <div className="component-card-heading"><h3>6. Tabs</h3><span>Section navigation</span></div>
            <div className="ds-tabs">
              {['Overview', 'Activity', 'Files'].map((tab) => (
                <button
                  type="button"
                  key={tab}
                  className={activeTab === tab ? 'active' : ''}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </Card>

          <Card className="component-card">
            <div className="component-card-heading"><h3>7. Empty state</h3><span>First-run and no-results view</span></div>
            <div className="empty-example">
              <span aria-hidden="true">⌕</span>
              <strong>No projects found</strong>
              <p>Start by creating your first project.</p>
              <Button>Create project</Button>
            </div>
          </Card>

          <Card className="component-card">
            <div className="component-card-heading"><h3>8. Alert</h3><span>Inline attention message</span></div>
            <div className="alert-example">
              <span className="alert-icon" aria-hidden="true">!</span>
              <div>
                <strong>Payment pending</strong>
                <p>One invoice requires your attention.</p>
              </div>
              <button type="button" aria-label="Dismiss alert">×</button>
            </div>
          </Card>
        </div>
      </section>
    </main>
  )
}
