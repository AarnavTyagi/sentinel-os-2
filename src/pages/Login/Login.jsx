import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  FiShield, FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiAlertCircle,
  FiNavigation, FiPlusSquare, FiMessageSquare, FiUsers,
} from 'react-icons/fi'
import { useAuth } from '@/hooks/useAuth'
import { useNotification } from '@/hooks/useNotification'
import Button from '@/components/Button'
import './Login.css'

const CAPABILITIES = [
  { icon: FiNavigation, title: 'Traffic', text: 'Live incident map and congestion by zone' },
  { icon: FiPlusSquare, title: 'Hospitals', text: 'Bed and ICU availability across facilities' },
  { icon: FiMessageSquare, title: 'Complaints', text: 'File, track and resolve service requests' },
  { icon: FiUsers, title: 'Citizens', text: 'Registry with role-based access control' },
]

function Login() {
  const { login } = useAuth()
  const { notify } = useNotification()
  const navigate = useNavigate()
  const location = useLocation()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const redirectTo = location.state?.from?.pathname || '/dashboard'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Enter your name, email and password to continue.')
      return
    }

    setSubmitting(true)
    try {
      await login({ name, email, password })
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err?.message || 'Invalid credentials. Check your email and password.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="login">
      {/* ---------- Brand panel ---------- */}
            <div className="login__backdrop" aria-hidden="true">
        <div className="login__layer login__layer--grid" />
        <div className="login__layer login__layer--rings" />
        <div className="login__layer login__layer--sweep" />
        <div className="login__layer login__layer--glow" />
      </div>
      <aside className="login__showcase">
        <div className="login__showcase-top">
          <span className="login__mark"><FiShield /></span>
          <span className="login__wordmark">Sentinel OS</span>
        </div>

        <div className="login__showcase-body">
          <p className="login__eyebrow">Smart City Command Platform</p>
          <h1 className="login__headline">Run the whole city from one screen.</h1>
          <p className="login__lead">
            Traffic, hospitals, complaints and citizen records, together in a single console.
          </p>

          <ul className="login__capabilities">
            {CAPABILITIES.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon className="login__cap-icon" />
                <div>
                  <p className="login__cap-title">{title}</p>
                  <p className="login__cap-text">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="login__showcase-foot">Mark-3 demo build. All city data is sample data.</p>
      </aside>

      {/* ---------- Form panel ---------- */}
      <main className="login__panel">
        <div className="login__form-wrap anim-fade-in-up">
          <div className="login__mobile-brand">
            <span className="login__mark"><FiShield /></span>
            <span className="login__wordmark">Sentinel OS</span>
          </div>

          <h2 className="login__title">Sign in</h2>
          <p className="login__subtitle">Enter your details to open the city console.</p>

          <form className="login__form" onSubmit={handleSubmit} noValidate>
            {error && (
              <div className="login__error" role="alert">
                <FiAlertCircle />
                <span>{error}</span>
              </div>
            )}

            <label className="login__field">
              <span className="login__label">Full name</span>
              <div className="login__input-wrap">
                <FiUser className="login__input-icon" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </div>
            </label>

            <label className="login__field">
              <span className="login__label">Email</span>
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
              <button
                type="button"
                className="login__forgot"
                onClick={() =>
                  notify({
                    type: 'info',
                    title: 'Demo login, no password needed',
                    message: 'This is a project demo. Enter any email and password to sign in.',
                  })
                }
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth loading={submitting}>
              Sign in
            </Button>
          </form>

          <p className="login__hint">
            Demo roles: an email containing "viewer" signs in as a viewer, "supervisor" or "manager"
            as a supervisor, anything else as an administrator.
          </p>
        </div>
      </main>
    </div>
  )
}

export default Login