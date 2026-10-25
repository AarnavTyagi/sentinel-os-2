import { useState, useMemo } from 'react'
import { FiUsers, FiUserPlus, FiUserCheck, FiPlus, FiDownload } from 'react-icons/fi'
import Card from '@/components/Card'
import StatCard from '@/components/StatCard'
import Table from '@/components/Table'
import SearchBar from '@/components/SearchBar'
import Button from '@/components/Button'
import Modal from '@/components/Modal'
import PermissionGate from '@/components/PermissionGate'
import { LineChart, PieChart } from '@/components/Charts'
import { useFetch } from '@/hooks/useFetch'
import { getCitizensData, registerCitizen } from '@/services/citizenService'
import { formatDate } from '@/utils/formatDate'
import { validateEmail, validatePhone } from '@/utils/validators'
import './Citizens.css'
import { exportToCsv } from '@/utils/exportCsv'

const STATUS_BADGE = {
  active: { tone: 'success', label: 'Active' },
  pending: { tone: 'warning', label: 'Pending Verification' },
  inactive: { tone: 'danger', label: 'Inactive' },
}

/**
 * Citizen registry screen — searchable directory of registered
 * residents, city-wide growth/demographic charts, and a form to
 * register a new citizen record. The registration form lives inline
 * in a Modal rather than a separate route, since it's a quick add-one-
 * record action, not a multi-step flow that deserves its own page.
 */
function Citizens() {
  const { data, loading, setData } = useFetch(getCitizensData)
  const [searchTerm, setSearchTerm] = useState('')
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [formValues, setFormValues] = useState({ name: '', email: '', phone: '', zone: '' })
  const [formErrors, setFormErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const filteredCitizens = useMemo(() => {
    if (!data) return []
    return data.citizens.filter(
      (c) =>
        !searchTerm ||
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.zone.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [data, searchTerm])

  function handleFieldChange(field, value) {
    setFormValues((prev) => ({ ...prev, [field]: value }))
    setFormErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validateForm() {
    const errors = {}
    if (!formValues.name.trim()) errors.name = 'Full name is required'
    if (!validateEmail(formValues.email)) errors.email = 'Enter a valid email address'
    if (!validatePhone(formValues.phone)) errors.phone = 'Enter a valid phone number'
    if (!formValues.zone.trim()) errors.zone = 'Zone is required'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleRegister(e) {
    e.preventDefault()
    if (!validateForm()) return

    setSubmitting(true)
    try {
      const newCitizen = await registerCitizen(formValues)
      setData((prev) => ({
        ...prev,
        citizens: [newCitizen, ...prev.citizens],
        total: prev.total + 1,
      }))
      setAddModalOpen(false)
      setFormValues({ name: '', email: '', phone: '', zone: '' })
    } finally {
      setSubmitting(false)
    }
  }

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email' },
    { key: 'zone', label: 'Zone', sortable: true },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => (
        <span className={`badge badge--${STATUS_BADGE[row.status].tone}`}>
          {STATUS_BADGE[row.status].label}
        </span>
      ),
    },
    {
      key: 'registeredAt',
      label: 'Registered',
      sortable: true,
      render: (row) => <span className="text-secondary">{formatDate(row.registeredAt)}</span>,
    },
  ]

  return (
    <div className="citizens page-transition">
      <div className="citizens__stats stagger-container">
        <StatCard icon={FiUsers} label="Total Citizens" value={data?.total ?? '—'} accent="primary" />
        <StatCard icon={FiUserPlus} label="New This Week" value={data?.newThisWeek ?? '—'} accent="success" />
        <StatCard icon={FiUserCheck} label="Pending Verification" value={data?.pendingCount ?? '—'} accent="warning" />
      </div>

      <div className="citizens__row">
        <Card title="Registration Growth" subtitle="New citizens over time">
          <LineChart
            data={data?.growthTrend || []}
            lines={[{ key: 'registrations', label: 'Registrations' }]}
            height={260}
          />
        </Card>

        <Card title="Citizens by Zone" subtitle="Distribution across the city">
          <PieChart data={data?.byZone || []} height={260} />
        </Card>
      </div>

      <Card
        title="Citizen Directory"
        subtitle="Search and manage registered residents"
        actions={

          <>
                      <Button
              variant="secondary"
              size="sm"
              icon={FiDownload}
              onClick={() => exportToCsv('citizens.csv', columns, filteredCitizens)}
            >
              Export CSV
            </Button>
                        <PermissionGate action="create">
              <Button variant="primary" size="sm" icon={FiPlus} onClick={() => setAddModalOpen(true)}>
                Register Citizen
              </Button>
            </PermissionGate>
          </>
        }
      >
        <Table columns={columns} rows={filteredCitizens} loading={loading} emptyMessage="No citizens match your search" pageSize={8}/>
      </Card>

      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Register New Citizen"
        size="md"
        footer={
          <>
            <Button variant="ghost" size="md" onClick={() => setAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="md" loading={submitting} onClick={handleRegister}>
              Register
            </Button>
          </>
        }
      >
        <form className="citizens__form" onSubmit={handleRegister} noValidate>
          <label className="citizens__field">
            <span>Full Name</span>
            <input
              type="text"
              value={formValues.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              placeholder="Jane Doe"
            />
            {formErrors.name && <span className="citizens__field-error">{formErrors.name}</span>}
          </label>

          <label className="citizens__field">
            <span>Email</span>
            <input
              type="email"
              value={formValues.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              placeholder="jane.doe@email.com"
            />
            {formErrors.email && <span className="citizens__field-error">{formErrors.email}</span>}
          </label>

          <label className="citizens__field">
            <span>Phone</span>
            <input
              type="tel"
              value={formValues.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
              placeholder="+91 98765 43210"
            />
            {formErrors.phone && <span className="citizens__field-error">{formErrors.phone}</span>}
          </label>

          <label className="citizens__field">
            <span>Zone</span>
            <input
              type="text"
              value={formValues.zone}
              onChange={(e) => handleFieldChange('zone', e.target.value)}
              placeholder="Sector 17"
            />
            {formErrors.zone && <span className="citizens__field-error">{formErrors.zone}</span>}
          </label>
        </form>
      </Modal>
    </div>
  )
}

export default Citizens