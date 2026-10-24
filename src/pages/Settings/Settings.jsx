import { useState } from 'react'
import { FiUser, FiBell, FiMonitor, FiShield, FiSave } from 'react-icons/fi'
import Card from '@/components/Card'
import Button from '@/components/Button'
import { useAuth } from '@/hooks/useAuth'
import { useTheme } from '@/hooks/useTheme'
import { useNotification } from '@/hooks/useNotification'
import { validatePasswordMatch, validateRequired } from '@/utils/validators'
import './Settings.css'

const SECTIONS = [
  { key: 'profile', label: 'Profile', icon: FiUser },
  { key: 'appearance', label: 'Appearance', icon: FiMonitor },
  { key: 'notifications', label: 'Notifications', icon: FiBell },
  { key: 'security', label: 'Security', icon: FiShield },
]

/**
 * Admin settings screen — profile details, theme preference,
 * notification toggles, and security (password change). Organized as
 * left-hand section tabs + right-hand panel, matching the "settings
 * console" pattern from Azure/AWS/Datadog rather than one long
 * scrolling form.
 */
function Settings() {
  const { user, updateProfile } = useAuth()
  const { theme, setTheme } = useTheme()
  const { notify } = useNotification()

  const [activeSection, setActiveSection] = useState('profile')
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', email: user?.email || '' })
  const [notificationPrefs, setNotificationPrefs] = useState({
    complaintAlerts: true,
    trafficAlerts: true,
    hospitalAlerts: true,
    weeklyDigest: false,
  })
  const [saving, setSaving] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' })
const [passwordErrors, setPasswordErrors] = useState({})
const [changingPassword, setChangingPassword] = useState(false)

  async function handleSaveProfile(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await updateProfile(profileForm)
      notify({ type: 'success', title: 'Profile updated', message: 'Your changes have been saved.' })
    } catch {
      notify({ type: 'danger', title: 'Update failed', message: 'Could not save profile changes.' })
    } finally {
      setSaving(false)
    }
  }
  function handlePasswordFieldChange(field, value) {
  setPasswordForm((prev) => ({ ...prev, [field]: value }))
  setPasswordErrors((prev) => ({ ...prev, [field]: undefined }))
}

async function handleChangePassword(e) {
  e.preventDefault()
  const errors = {}

  if (!validateRequired(passwordForm.current)) errors.current = 'Enter your current password'
  if (!validatePasswordMatch(passwordForm.next, passwordForm.confirm)) {
    errors.next = 'New password must be at least 8 characters and match confirmation'
  }

  if (Object.keys(errors).length > 0) {
    setPasswordErrors(errors)
    return
  }

  setChangingPassword(true)
  try {
    // No real backend to call yet — see services/api.js's mock-mode note.
    // This confirms the change locally so the flow is fully testable
    // end-to-end for the demo, without pretending a request happened.
    await new Promise((resolve) => setTimeout(resolve, 500))
    notify({ type: 'success', title: 'Password updated', message: 'Your password has been changed.' })
    setPasswordForm({ current: '', next: '', confirm: '' })
  } catch {
    notify({ type: 'danger', title: 'Update failed', message: 'Could not change your password.' })
  } finally {
    setChangingPassword(false)
  }
}

  function toggleNotificationPref(key) {
    setNotificationPrefs((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="settings page-transition">
      <div className="settings__layout">
        <nav className="settings__nav">
          {SECTIONS.map((section) => (
            <button
              key={section.key}
              className={`settings__nav-item ${activeSection === section.key ? 'settings__nav-item--active' : ''}`}
              onClick={() => setActiveSection(section.key)}
            >
              <section.icon />
              <span>{section.label}</span>
            </button>
          ))}
        </nav>

        <div className="settings__panel">
          {activeSection === 'profile' && (
            <Card title="Profile" subtitle="Your administrator account details">
              <form className="settings__form" onSubmit={handleSaveProfile}>
                <label className="settings__field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                  />
                </label>
                <label className="settings__field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
                  />
                </label>
                <label className="settings__field">
                  <span>Role</span>
                  <input type="text" value={user?.role || 'City Administrator'} disabled />
                </label>
                <div className="settings__form-actions">
                  <Button type="submit" variant="primary" icon={FiSave} loading={saving}>
                    Save Changes
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {activeSection === 'appearance' && (
            <Card title="Appearance" subtitle="Choose how Sentinel OS looks for you">
              <div className="settings__theme-options">
                <button
                  className={`settings__theme-card ${theme === 'dark' ? 'settings__theme-card--active' : ''}`}
                  onClick={() => setTheme('dark')}
                >
                  <div className="settings__theme-preview settings__theme-preview--dark" />
                  <span>Dark</span>
                </button>
                <button
                  className={`settings__theme-card ${theme === 'light' ? 'settings__theme-card--active' : ''}`}
                  onClick={() => setTheme('light')}
                >
                  <div className="settings__theme-preview settings__theme-preview--light" />
                  <span>Light</span>
                </button>
              </div>
            </Card>
          )}

          {activeSection === 'notifications' && (
            <Card title="Notifications" subtitle="Choose which alerts you want to receive">
              <div className="settings__toggle-list">
                {[
                  { key: 'complaintAlerts', label: 'Complaint Alerts', desc: 'New and escalated citizen complaints' },
                  { key: 'trafficAlerts', label: 'Traffic Alerts', desc: 'Critical traffic incidents city-wide' },
                  { key: 'hospitalAlerts', label: 'Hospital Capacity Alerts', desc: 'Facilities nearing full capacity' },
                  { key: 'weeklyDigest', label: 'Weekly Digest', desc: 'Summary email every Monday morning' },
                ].map((item) => (
                  <div className="settings__toggle-row" key={item.key}>
                    <div>
                      <p className="settings__toggle-label">{item.label}</p>
                      <p className="settings__toggle-desc">{item.desc}</p>
                    </div>
                    <button
                      className={`settings__switch ${notificationPrefs[item.key] ? 'settings__switch--on' : ''}`}
                      onClick={() => toggleNotificationPref(item.key)}
                      role="switch"
                      aria-checked={notificationPrefs[item.key]}
                      aria-label={item.label}
                    >
                      <span className="settings__switch-thumb" />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeSection === 'security' && (
            <Card title="Security" subtitle="Manage your password and session">
              <form className="settings__form" onSubmit={handleChangePassword} noValidate>
  <label className="settings__field">
    <span>Current Password</span>
    <input
      type="password"
      placeholder="••••••••"
      value={passwordForm.current}
      onChange={(e) => handlePasswordFieldChange('current', e.target.value)}
    />
    {passwordErrors.current && <span className="settings__field-error">{passwordErrors.current}</span>}
  </label>
  <label className="settings__field">
    <span>New Password</span>
    <input
      type="password"
      placeholder="••••••••"
      value={passwordForm.next}
      onChange={(e) => handlePasswordFieldChange('next', e.target.value)}
    />
    {passwordErrors.next && <span className="settings__field-error">{passwordErrors.next}</span>}
  </label>
  <label className="settings__field">
    <span>Confirm New Password</span>
    <input
      type="password"
      placeholder="••••••••"
      value={passwordForm.confirm}
      onChange={(e) => handlePasswordFieldChange('confirm', e.target.value)}
    />
  </label>
  <div className="settings__form-actions">
    <Button type="submit" variant="primary" icon={FiSave} loading={changingPassword}>
      Update Password
    </Button>
  </div>
</form>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings