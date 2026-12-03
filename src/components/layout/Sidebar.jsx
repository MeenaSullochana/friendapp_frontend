import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BadgeCheck,
  Heart,
  UserPlus,
  MessageSquare,
  Phone,
  Video,
  Package,
  Shield,
  Wallet,
  CreditCard,
  Flag,
  Bell,
  UserCog,
  KeyRound,
  Settings,
  Sparkles,
} from 'lucide-react';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/verification', label: 'User Verification', icon: BadgeCheck },
  { to: '/interests', label: 'User Interests', icon: Heart },
  { to: '/friendships', label: 'Friend Connections', icon: UserPlus },
  { to: '/chat', label: 'Chat Management', icon: MessageSquare },
  { to: '/calls/audio', label: 'Audio Calls', icon: Phone },
  { to: '/calls/video', label: 'Video Calls', icon: Video },
  { to: '/packages', label: 'Subscription Packages', icon: Package },
  { to: '/permissions', label: 'User Permissions', icon: Shield },
  { to: '/wallet', label: 'Wallet Management', icon: Wallet },
  { to: '/payments', label: 'Payments', icon: CreditCard },
  { to: '/reports', label: 'Reports & Complaints', icon: Flag },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/admins', label: 'Admin Users', icon: UserCog },
  { to: '/roles', label: 'Roles & Permissions', icon: KeyRound },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-night-900/70 backdrop-blur-sm lg:hidden ${open ? 'block' : 'hidden'}`}
        onClick={onClose}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-white/10 bg-gradient-to-b from-night-700 via-night-800 to-night-900 text-white shadow-soft transition lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff2d55] to-[#c2185b] text-white">
              <Sparkles size={18} />
            </span>
            <div>
              <p className="font-display text-2xl tracking-tight">FriendApp</p>
              <p className="text-xs text-white/70">Admin Control Center</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                  isActive
                    ? 'bg-gradient-to-r from-[#ff2d55] to-[#e91e63] text-white'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="rounded-2xl border border-[#ff2d55]/40 bg-[#ff2d55]/15 px-3 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#ff6b8a]">Live</p>
            <p className="mt-1 text-sm text-white/80">Moderation & growth tools</p>
          </div>
        </div>
      </aside>
    </>
  );
}
