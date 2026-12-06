import { FiAlertTriangle, FiActivity, FiMessageSquare } from 'react-icons/fi'

const TONE_ORDER = { danger: 0, warning: 1 }

/** Turns raw city data into a list of alerts. Pure function, easy to test. */
export function buildAlerts({ complaints, facilities, incidents }) {
  const list = []

  incidents
    .filter((i) => i.severity === 'danger' || i.severity === 'warning')
    .forEach((i) =>
      list.push({
        id: `trf-${i.id}`,
        icon: FiAlertTriangle,
        tone: i.severity,
        title: i.severity === 'danger' ? 'Critical traffic incident' : 'Traffic congestion',
        message: `${i.zone}: ${i.description}`,
        to: '/traffic',
      })
    )

  facilities.forEach((f) => {
    const percentFree = Math.round((f.availableBeds / f.totalBeds) * 100)
    if (percentFree < 15) {
      list.push({
        id: `hsp-${f.id}`,
        icon: FiActivity,
        tone: percentFree < 10 ? 'danger' : 'warning',
        title: 'Hospital capacity warning',
        message: `${f.name} has ${percentFree}% of beds free (${f.availableBeds} of ${f.totalBeds})`,
        to: '/hospitals',
      })
    }
  })

  complaints
    .filter((c) => c.status === 'open')
    .forEach((c) =>
      list.push({
        id: `cmp-${c.id}`,
        icon: FiMessageSquare,
        tone: 'warning',
        title: 'Unresolved complaint',
        message: `${c.id}: ${c.title}`,
        to: '/complaints',
      })
    )

  return list.sort((a, b) => TONE_ORDER[a.tone] - TONE_ORDER[b.tone])
}