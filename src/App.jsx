import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { NotificationProvider } from "@/context/NotificationContext";
import AppRoutes from "@/routes/AppRoutes";

/**
 * Root application component. Purely a composition root — its only job
 * is nesting the three context providers around the router in the
 * correct order, and rendering AppRoutes. No markup, no logic of its
 * own, so this file should almost never need to change as the app grows.
 *
 * Provider order matters here: ThemeProvider is outermost since it only
 * touches <html data-theme>, has zero dependency on auth or
 * notifications, and everything below it (including the login screen,
 * before any auth exists) still needs theme applied. NotificationProvider
 * comes next so toasts can be triggered from anywhere, including
 * AuthProvider's own login/logout flows if that's ever needed.
 * AuthProvider is innermost, closest to the routes that actually
 * consume it.
 */
function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AuthProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  )
}

export default App