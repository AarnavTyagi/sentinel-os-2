/**
 * JS-side mirror of the color tokens defined in src/styles/variables.css.
 *
 * Why this file exists at all (rather than "just use the CSS variables
 * everywhere"): a few places in the codebase need a real hex value in
 * JavaScript, not a CSS custom property, because they aren't rendered
 * through regular DOM/CSS styling — CityMap's Leaflet divIcons build
 * raw HTML strings with inline styles, and Recharts' SVG fill/stroke
 * props need literal values at render time. Everywhere else (components,
 * page CSS) should keep using var(--accent-primary) etc. directly and
 * has no reason to import this file.
 *
 * IMPORTANT: if a value here ever changes, the matching custom property
 * in src/styles/variables.css must be updated too — they are two
 * representations of the same design tokens, kept in sync by hand since
 * CSS custom properties aren't readable from plain JS without a DOM
 * read at runtime.
 */

export const COLORS = {
  bgBase: '#0B0F1A',
  bgElevated: '#10151F',
  bgSunken: '#070A11',

  accentPrimary: '#3B82F6',
  accentPrimaryHover: '#5B93F7',
  accentSecondary: '#22D3EE',

  statusSuccess: '#22C55E',
  statusWarning: '#F59E0B',
  statusDanger: '#EF4444',
  statusInfo: '#3B82F6',

  textPrimary: '#E6EAF2',
  textSecondary: '#8B95A7',
  textTertiary: '#5B6478',
}

/**
 * Maps a semantic status/severity keyword to its color — the same
 * mapping logic CityMap.jsx's createStatusIcon and various StatCard/
 * badge tone props use conceptually. Centralized here so "danger is
 * always statusDanger" is defined once instead of re-declared as a
 * local colorMap object in every file that needs it.
 */
export function getStatusColor(status) {
  const map = {
    success: COLORS.statusSuccess,
    warning: COLORS.statusWarning,
    danger: COLORS.statusDanger,
    info: COLORS.statusInfo,
  }
  return map[status] || COLORS.statusInfo
}

export default COLORS