import { useAuth } from '@/hooks/useAuth';

/**
 * Shows its children only if the logged-in role has the given permission.
 * Permissions: view, create, edit, resolve, delete, manage_users
 */
function PermissionGate({ action, children, fallback = null }) {
  const { hasPermission } = useAuth();
  return hasPermission(action) ? children : fallback;
}

export default PermissionGate;