import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { FiShield, FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi'
import { useAuth } from '@/hooks/useAuth'
import Button from '@/components/Button'
import { useNotification } from '@/hooks/useNotification'
import './Login.css'


/**
 * Login screen — the sole route rendered inside AuthLayout. Handles its
 * own form state and validation locally; delegates the actual
 * authenticate-and-persist-session logic to AuthContext via useAuth,
 * since session handling needs to be available app-wide, not just here.
 */
function Login() {
  const { login } = useAuth()
  const { notify } = useNotification()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const redirectTo = location.state?.from?.pathname || '/dashboard'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password.trim()) {
      setError('Enter both your admin email and password to continue.')
      return
    }

    setSubmitting(true)
    try {
      await login({ email, password })
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err?.message || 'Invalid credentials. Check your email and password.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="login">
      <div className="login__panel anim-fade-in-up">
        <div className="login__brand">
          <span className="login__brand-icon">
            <FiShield />
          </span>
          <div>
            <h1 className="login__brand-name">Sentinel OS</h1>
            <p className="login__brand-tagline">Smart City Command Platform</p>
          </div>
        </div>

        <div className="login__intro">
          <h2>Sign in to your console</h2>
          <p>Access live traffic, hospital capacity, complaints, and city-wide analytics.</p>
        </div>

        <form className="login__form" onSubmit={handleSubmit} noValidate>
          {error && (
            <div className="login__error" role="alert">
              <FiAlertCircle />
              <span>{error}</span>
            </div>
          )}

          <label className="login__field">
            <span className="login__label">Admin email</span>
            <div className="login__input-wrap">
              <FiMail className="login__input-icon" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@sentinelcity.gov"
                autoComplete="username"
              />
            </div>
          </label>

          <label className="login__field">
            <span className="login__label">Password</span>
            <div className="login__input-wrap">
              <FiLock className="login__input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
              <button
                type="button"
                className="login__toggle-visibility"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </label>

          <div className="login__row">
            <label className="login__checkbox">
              <input type="checkbox" />
              <span>Keep me signed in</span>
            </label>
            <button
  type="button"
  className="login__forgot"
  onClick={() => notify({ type: 'info', title: 'Demo login — no password needed', message: 'This is a project demo. Enter any email and password to sign in.' })}
>
  Forgot password?
</button>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth loading={submitting}>
            Sign in
          </Button>
        </form>

        <p className="login__footnote">
          Access is restricted to authorized city administrators only.
        </p>
      </div>

      <div className="login__visual" aria-hidden="true">
        <div className="login__visual-grid" />
        <div className="login__visual-glow" />
      </div>
    </div>
  )
}

export default Login