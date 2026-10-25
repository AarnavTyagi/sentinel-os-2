import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import AuthLayout from '@/layouts/AuthLayout'
import Login from '@/pages/Login/Login'
import ProtectedRoute from '@/components/ProtectedRoute'
import PageBoundary from '@/components/PageBoundary'
import { routes } from '@/constants/routes'

// Every page except Login is loaded on demand (code splitting).
// Login stays a normal import because it is the first screen people see.
const Dashboard = lazy(() => import('@/pages/Dashboard/Dashboard'))
const Complaints = lazy(() => import('@/pages/Complaints/Complaints'))
const Traffic = lazy(() => import('@/pages/Traffic/Traffic'))
const Hospitals = lazy(() => import('@/pages/Hospitals/Hospitals'))
const Citizens = lazy(() => import('@/pages/Citizens/Citizens'))
const Analytics = lazy(() => import('@/pages/Analytics/Analytics'))
const Settings = lazy(() => import('@/pages/Settings/Settings'))
const NotFound = lazy(() => import('@/pages/NotFound/NotFound'))

const PAGE_COMPONENTS = {
  '/dashboard': Dashboard,
  '/complaints': Complaints,
  '/traffic': Traffic,
  '/hospitals': Hospitals,
  '/citizens': Citizens,
  '/analytics': Analytics,
  '/settings': Settings,
}

// Pages that need a specific permission. Pages not listed are open to every logged-in role.
const ROUTE_PERMISSIONS = {
  '/citizens': 'view_citizens',
}

/**
 * Central route table. Authenticated routes are generated from
 * constants/routes.js, so adding a page means one entry there plus one
 * line in PAGE_COMPONENTS above.
 */
function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        {routes.map((route) => {
          const PageComponent = PAGE_COMPONENTS[route.path]
          const requiredAction = ROUTE_PERMISSIONS[route.path]
          const page = <PageComponent />
          return (
            <Route
              key={route.path}
              path={route.path}
              element={
                <PageBoundary>
                  {requiredAction ? (
                    <ProtectedRoute action={requiredAction}>{page}</ProtectedRoute>
                  ) : (
                    page
                  )}
                </PageBoundary>
              }
            />
          )
        })}
      </Route>

      <Route
        path="*"
        element={
          <Suspense fallback={null}>
            <NotFound />
          </Suspense>
        }
      />
    </Routes>
  )
}

export default AppRoutes