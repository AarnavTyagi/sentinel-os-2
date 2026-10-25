import { Component } from 'react'
import { FiAlertTriangle } from 'react-icons/fi'
import './ErrorBoundary.css'

/**
 * Catches errors thrown while rendering its children and shows a
 * fallback instead of letting the whole app unmount.
 * Error boundaries must be class components; React has no hook for this.
 */
class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('A page crashed:', error, info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="error-boundary" role="alert">
        <FiAlertTriangle className="error-boundary__icon" />
        <h2 className="error-boundary__title">This page ran into a problem</h2>
        <p className="error-boundary__text">
          The rest of the console still works. You can try again, or reload the page.
        </p>
        <div className="error-boundary__actions">
          <button type="button" className="error-boundary__btn" onClick={() => this.setState({ hasError: false })}>
            Try again
          </button>
          <button type="button" className="error-boundary__btn" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      </div>
    )
  }
}

export default ErrorBoundary