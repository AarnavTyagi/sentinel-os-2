import {
  FiGrid,
  FiAlertCircle,
  FiActivity,
  FiUsers,
  FiBarChart2,
  FiSettings,
} from 'react-icons/fi'
import { FaHospital } from 'react-icons/fa'

/**
 * Sidebar navigation config — consumed directly by Sidebar.jsx. Kept
 * separate from constants/routes.js even though paths/labels/icons
 * overlap, because this list carries sidebar-only presentation data
 * (live badge counts) that has no business being in the routing config
 * AppRoutes.jsx builds <Route> elements from.
 *
 * badge.count is static demo data here — in a version wired to live
 * services, these counts would come from the same summary calls
 * Dashboard already makes (e.g. complaints.openCount), not be
 * hardcoded. Flagged rather than silently faked as "live."
 *
 * badge.tone: 'danger' | 'warning' | 'info' — matches the tone
 * classes already defined in Sidebar.css.
 */
export const sidebarItems = [
  {
    path: '/dashboard',
    label: 'Dashboard',
    icon: FiGrid,
  },
  {
    path: '/complaints',
    label: 'Complaints',
    icon: FiAlertCircle,
    badge: { count: 12, tone: 'danger' },
  },
  {
    path: '/traffic',
    label: 'Traffic',
    icon: FiActivity,
    badge: { count: 4, tone: 'warning' },
  },
  {
    path: '/hospitals',
    label: 'Hospitals',
    icon: FaHospital,
  },
  {
    path: '/citizens',
    label: 'Citizens',
    icon: FiUsers,
  },
  {
    path: '/analytics',
    label: 'Analytics',
    icon: FiBarChart2,
  },
  {
    path: '/settings',
    label: 'Settings',
    icon: FiSettings,
  },
]