import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AuthContext } from '@/context/AuthContext'
import PermissionGate from './PermissionGate'

function renderGate(hasPermission, fallback) {
  return render(
    <AuthContext.Provider value={{ hasPermission }}>
      <PermissionGate action="create" fallback={fallback}>
        <button>New Complaint</button>
      </PermissionGate>
    </AuthContext.Provider>
  )
}

describe('PermissionGate', () => {
  it('shows its children when the role has the permission', () => {
    renderGate(() => true)
    expect(screen.getByRole('button', { name: 'New Complaint' })).toBeInTheDocument()
  })

  it('hides its children when the role lacks the permission', () => {
    renderGate(() => false)
    expect(screen.queryByRole('button', { name: 'New Complaint' })).not.toBeInTheDocument()
  })

  it('shows the fallback instead when one is given', () => {
    renderGate(() => false, <span>Read only</span>)
    expect(screen.getByText('Read only')).toBeInTheDocument()
  })

  it('asks for the exact action it was given', () => {
    const asked = []
    renderGate((action) => {
      asked.push(action)
      return true
    })
    expect(asked).toContain('create')
  })
})