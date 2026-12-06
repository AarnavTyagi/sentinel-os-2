import { describe, it, expect } from 'vitest'
import { buildAlerts } from './useAlerts'

const complaints = [
  { id: 'CMP-1', title: 'Broken streetlight', status: 'open' },
  { id: 'CMP-2', title: 'Fixed pothole', status: 'resolved' },
]

const facilities = [
  { id: 'H1', name: 'Low Hospital', totalBeds: 100, availableBeds: 5 },
  { id: 'H2', name: 'Fine Hospital', totalBeds: 100, availableBeds: 50 },
  { id: 'H3', name: 'Edge Hospital', totalBeds: 100, availableBeds: 12 },
]

const incidents = [
  { id: 'T1', zone: 'Ring Road', description: 'Collision', severity: 'danger' },
  { id: 'T2', zone: 'MG Road', description: 'Minor delay', severity: 'info' },
]

describe('buildAlerts', () => {
  const alerts = buildAlerts({ complaints, facilities, incidents })
  const ids = alerts.map((a) => a.id)

  it('creates an alert only for open complaints', () => {
    expect(ids).toContain('cmp-CMP-1')
    expect(ids).not.toContain('cmp-CMP-2')
  })

  it('flags hospitals under 15% free beds and ignores healthy ones', () => {
    expect(ids).toContain('hsp-H1')
    expect(ids).toContain('hsp-H3')
    expect(ids).not.toContain('hsp-H2')
  })

  it('marks hospitals under 10% free as danger and 10 to 15% as warning', () => {
    expect(alerts.find((a) => a.id === 'hsp-H1').tone).toBe('danger')
    expect(alerts.find((a) => a.id === 'hsp-H3').tone).toBe('warning')
  })

  it('skips info-level traffic incidents', () => {
    expect(ids).toContain('trf-T1')
    expect(ids).not.toContain('trf-T2')
  })

  it('puts danger alerts before warnings', () => {
    expect(ids).toEqual(['trf-T1', 'hsp-H1', 'hsp-H3', 'cmp-CMP-1'])
  })

  it('returns an empty list when nothing needs attention', () => {
    expect(buildAlerts({ complaints: [], facilities: [], incidents: [] })).toEqual([])
  })
})