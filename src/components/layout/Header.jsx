import { Menu, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Header({ onMenu }) {
  const { admin, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#120f28]/85 px-4 py-3 backdrop-blur-xl md:px-6">
      <div className="flex items-center gap-3">
        <button
          className="rounded-xl border border-white/15 bg-white/10 p-2 text-white lg:hidden"
          onClick={onMenu}
        >
          <Menu size={18} />
        </button>
        <div>
          <p className="text-sm font-semibold text-white">Operations Desk</p>
          <p className="text-xs text-white/65">Live moderation and growth controls</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-white">{admin?.name}</p>
          <p className="text-xs text-white/65">{admin?.email}</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ff2d55] to-[#3d2a7a] text-sm font-bold text-white">
          {(admin?.name || 'A').slice(0, 1).toUpperCase()}
        </div>
        <button className="btn-secondary" onClick={logout}>
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
}
