import { Link } from 'react-router-dom'
import { RiAddLine, RiArrowLeftLine } from '@remixicon/react'

export default function PageHeader({ eyebrow, title, description, action, backTo }) {
  return (
    <header className="page-header">
      <div>
        {backTo ? (
          <Link to={backTo} className="back-link">
            <RiArrowLeftLine size={16} />
            Back to tasks
          </Link>
        ) : (
          <p className="eyebrow">{eyebrow}</p>
        )}
        <h1 className="display-title">{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      {action && (
        <Link to={action.to} className="button button-primary">
          <RiAddLine size={18} />
          {action.label}
        </Link>
      )}
    </header>
  )
}
