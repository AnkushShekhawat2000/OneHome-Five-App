import './ui.css'

export function Button({ children, variant = 'primary', type = 'button', className = '', ...props }) {
  return (
    <button type={type} className={`ds-button ds-button-${variant} ${className}`} {...props}>
      {children}
    </button>
  )
}

export function StatusTag({ children, tone = 'secondary', className = '' }) {
  return (
    <span className={`ds-status-tag ds-status-${tone} ${className}`}>
      <span className="ds-status-dot" aria-hidden="true" />
      {children}
    </span>
  )
}

export function Card({ children, className = '' }) {
  return <div className={`ds-card ${className}`}>{children}</div>
}
