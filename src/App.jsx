import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import AppShell from './components/layout/AppShell';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import UserDetail from './pages/UserDetail';
import UserPermissions from './pages/UserPermissions';
import PermissionsHub from './pages/PermissionsHub';
import Verification from './pages/Verification';
import Interests from './pages/Interests';
import Friendships from './pages/Friendships';
import ChatManagement from './pages/ChatManagement';
import Calls from './pages/Calls';
import Packages from './pages/Packages';
import Wallet from './pages/Wallet';
import Payments from './pages/Payments';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';
import Admins from './pages/Admins';
import Roles from './pages/Roles';
import Settings from './pages/Settings';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <AppShell />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="users/:id" element={<UserDetail />} />
        <Route path="users/:id/permissions" element={<UserPermissions />} />
        <Route path="verification" element={<Verification />} />
        <Route path="interests" element={<Interests />} />
        <Route path="friendships" element={<Friendships />} />
        <Route path="chat" element={<ChatManagement />} />
        <Route path="calls/audio" element={<Calls callType="AUDIO" />} />
        <Route path="calls/video" element={<Calls callType="VIDEO" />} />
        <Route path="packages" element={<Packages />} />
        <Route path="permissions" element={<PermissionsHub />} />
        <Route path="wallet" element={<Wallet />} />
        <Route path="payments" element={<Payments />} />
        <Route path="reports" element={<Reports />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="admins" element={<Admins />} />
        <Route path="roles" element={<Roles />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
