import { useState, useMemo } from 'react'
import { FiPlus, FiDownload, FiAlertCircle, FiCheckCircle, FiClock } from 'react-icons/fi'
import Card from '@/components/Card'
import Table from '@/components/Table'
import SearchBar from '@/components/SearchBar'
import Button from '@/components/Button'
import Modal from '@/components/Modal'
import PermissionGate from '@/components/PermissionGate'
import { useAuth } from '@/hooks/useAuth'
import StatCard from '@/components/StatCard'
import { useFetch } from '@/hooks/useFetch'
import { getComplaints, updateComplaintStatus, createComplaint } from '@/services/complaintService'
import { validateRequired } from '@/utils/validators'
import { formatDate } from '@/utils/formatDate'
import './Complaints.css'
import { exportToCsv } from '@/utils/exportCsv'

const STATUS_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'open', label: 'Open' },
  { key: 'in-progress', label: 'In Progress' },
  { key: 'resolved', label: 'Resolved' },
]

const STATUS_BADGE = {
  open: { tone: 'danger', label: 'Open' },
  'in-progress': { tone: 'warning', label: 'In Progress' },
  resolved: { tone: 'success', label: 'Resolved' },
}

/**
 * Citizen complaints management screen. List + filter + search over
 * complaint records, with a detail modal for viewing full context and
 * moving a complaint through its status lifecycle (open -> in-progress
 * -> resolved). This is the FEE-II project's primary CRUD-style screen.
 */
function Complaints() {
    const { hasPermission } = useAuth()
  const { data: complaints, loading, setData: setComplaints } = useFetch(getComplaints)

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedComplaint, setSelectedComplaint] = useState(null)
  const [updating, setUpdating] = useState(false)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [newComplaintForm, setNewComplaintForm] = useState({ title: '', citizenName: '', category: '', description: '' })
  const [formErrors, setFormErrors] = useState({})
  const [creating, setCreating] = useState(false)

  const filteredRows = useMemo(() => {
    if (!complaints) return []
    return complaints.filter((c) => {
      const matchesStatus = statusFilter === 'all' || c.status === statusFilter
      const matchesSearch =
        !searchTerm ||
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.citizenName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.id.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesStatus && matchesSearch
    })
  }, [complaints, statusFilter, searchTerm])

  const counts = useMemo(() => {
    if (!complaints) return { open: 0, inProgress: 0, resolved: 0 }
    return {
      open: complaints.filter((c) => c.status === 'open').length,
      inProgress: complaints.filter((c) => c.status === 'in-progress').length,
      resolved: complaints.filter((c) => c.status === 'resolved').length,
    }
  }, [complaints])

  async function handleStatusChange(newStatus) {
    if (!selectedComplaint) return
    setUpdating(true)
    try {
      const updated = await updateComplaintStatus(selectedComplaint.id, newStatus)
      setComplaints((prev) => prev.map((c) => (c.id === updated.id ? updated : c)))
      setSelectedComplaint(updated)
    } finally {
      setUpdating(false)
    }
  }
  function handleNewFieldChange(field, value) {
  setNewComplaintForm((prev) => ({ ...prev, [field]: value }))
  setFormErrors((prev) => ({ ...prev, [field]: undefined }))
}

function validateNewComplaint() {
  const errors = {}
  if (!validateRequired(newComplaintForm.title)) errors.title = 'Title is required'
  if (!validateRequired(newComplaintForm.citizenName)) errors.citizenName = "Citizen's name is required"
  if (!validateRequired(newComplaintForm.category)) errors.category = 'Category is required'
  if (!validateRequired(newComplaintForm.description)) errors.description = 'Description is required'
  setFormErrors(errors)
  return Object.keys(errors).length === 0
}

async function handleCreateComplaint(e) {
  e.preventDefault()
  if (!validateNewComplaint()) return

  setCreating(true)
  try {
    const created = await createComplaint(newComplaintForm)
    setComplaints((prev) => [created, ...prev])
    setAddModalOpen(false)
    setNewComplaintForm({ title: '', citizenName: '', category: '', description: '' })
  } finally {
    setCreating(false)
  }
}

  const columns = [
    { key: 'id', label: 'ID', width: 100, render: (row) => <span className="text-mono">{row.id}</span> },
    { key: 'title', label: 'Complaint', sortable: true },
    { key: 'citizenName', label: 'Citizen', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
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
      key: 'createdAt',
      label: 'Filed',
      sortable: true,
      render: (row) => <span className="text-secondary">{formatDate(row.createdAt)}</span>,
    },
  ]

  return (
    <div className="complaints page-transition">
      <div className="complaints__stats stagger-container">
        <StatCard icon={FiAlertCircle} label="Open" value={counts.open} accent="danger" />
        <StatCard icon={FiClock} label="In Progress" value={counts.inProgress} accent="warning" />
        <StatCard icon={FiCheckCircle} label="Resolved" value={counts.resolved} accent="success" />
      </div>

      <Card
        title="Citizen Complaints"
        subtitle="File, track, and resolve service complaints across the city"
                        actions={
          <>
            <Button
              variant="secondary"
              size="sm"
              icon={FiDownload}
              onClick={() => exportToCsv('complaints.csv', columns, filteredRows)}
            >
              Export CSV
            </Button>
            <PermissionGate action="create">
              <Button variant="primary" size="sm" icon={FiPlus} onClick={() => setAddModalOpen(true)}>
                New Complaint
              </Button>
            </PermissionGate>
          </>
        }
      >
        <div className="complaints__toolbar">
          <SearchBar placeholder="Search by complaint, citizen, or ID..." onSearch={setSearchTerm} />
          <div className="complaints__filters">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.key}
                className={`complaints__filter-chip ${statusFilter === f.key ? 'complaints__filter-chip--active' : ''}`}
                onClick={() => setStatusFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <Table
          columns={columns}
          rows={filteredRows}
          loading={loading}
          emptyMessage="No complaints match your filters"
          onRowClick={setSelectedComplaint}
          pageSize={8}
        />
      </Card>

      <Modal
        open={!!selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        title={selectedComplaint?.title}
        size="md"
        footer={
                    selectedComplaint && hasPermission('resolve') && (
            <>
              {selectedComplaint.status !== 'in-progress' && (
                <Button
                  variant="secondary"
                  size="md"
                  loading={updating}
                  onClick={() => handleStatusChange('in-progress')}
                >
                  Mark In Progress
                </Button>
              )}
              {selectedComplaint.status !== 'resolved' && (
                <Button
                  variant="success"
                  size="md"
                  loading={updating}
                  onClick={() => handleStatusChange('resolved')}
                >
                  Mark Resolved
                </Button>
              )}
            </>
          )
        }
      >
        {selectedComplaint && (
          <div className="complaints__detail">
            <div className="complaints__detail-row">
              <span className="complaints__detail-label">Complaint ID</span>
              <span className="text-mono">{selectedComplaint.id}</span>
            </div>
            <div className="complaints__detail-row">
              <span className="complaints__detail-label">Filed by</span>
              <span>{selectedComplaint.citizenName}</span>
            </div>
            <div className="complaints__detail-row">
              <span className="complaints__detail-label">Category</span>
              <span>{selectedComplaint.category}</span>
            </div>
            <div className="complaints__detail-row">
              <span className="complaints__detail-label">Filed on</span>
              <span>{formatDate(selectedComplaint.createdAt)}</span>
            </div>
            <div className="complaints__detail-row">
              <span className="complaints__detail-label">Status</span>
              <span className={`badge badge--${STATUS_BADGE[selectedComplaint.status].tone}`}>
                {STATUS_BADGE[selectedComplaint.status].label}
              </span>
            </div>
            <div className="complaints__detail-description">
              <span className="complaints__detail-label">Description</span>
              <p>{selectedComplaint.description}</p>
            </div>
          </div>
        )}
      </Modal>
      <Modal
  open={addModalOpen}
  onClose={() => setAddModalOpen(false)}
  title="File New Complaint"
  size="md"
  footer={
    <>
      <Button variant="ghost" size="md" onClick={() => setAddModalOpen(false)}>
        Cancel
      </Button>
      <Button variant="primary" size="md" loading={creating} onClick={handleCreateComplaint}>
        File Complaint
      </Button>
    </>
  }
>
  <form className="complaints__new-form" onSubmit={handleCreateComplaint} noValidate>
    <label className="complaints__form-field">
      <span>Complaint Title</span>
      <input
        type="text"
        value={newComplaintForm.title}
        onChange={(e) => handleNewFieldChange('title', e.target.value)}
        placeholder="e.g. Broken streetlight on 4th Ave"
      />
      {formErrors.title && <span className="complaints__field-error">{formErrors.title}</span>}
    </label>

    <label className="complaints__form-field">
      <span>Citizen Name</span>
      <input
        type="text"
        value={newComplaintForm.citizenName}
        onChange={(e) => handleNewFieldChange('citizenName', e.target.value)}
        placeholder="Filed on behalf of..."
      />
      {formErrors.citizenName && <span className="complaints__field-error">{formErrors.citizenName}</span>}
    </label>

    <label className="complaints__form-field">
      <span>Category</span>
      <input
        type="text"
        value={newComplaintForm.category}
        onChange={(e) => handleNewFieldChange('category', e.target.value)}
        placeholder="e.g. Roads, Sanitation, Utilities"
      />
      {formErrors.category && <span className="complaints__field-error">{formErrors.category}</span>}
    </label>

    <label className="complaints__form-field">
      <span>Description</span>
      <textarea
        rows={4}
        value={newComplaintForm.description}
        onChange={(e) => handleNewFieldChange('description', e.target.value)}
        placeholder="Describe the issue in detail..."
      />
      {formErrors.description && <span className="complaints__field-error">{formErrors.description}</span>}
    </label>
  </form>
</Modal>
    </div>
  )
}

export default Complaints