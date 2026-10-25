import { Link } from 'react-router-dom'
import { FiLock } from 'react-icons/fi'
import './Forbidden.css'

function Forbidden() {
  return (
    <div className="forbidden page-transition">
      <FiLock size={40} className="forbidden__icon" />
      <h1 className="forbidden__title">No access to this page</h1>
      <p className="forbidden__text">
        Your role does not have permission to view this section.
        Ask an administrator if you need access.
      </p>
      <Link to="/dashboard" className="forbidden__link">Back to Dashboard</Link>
    </div>
  )
}

export default Forbidden