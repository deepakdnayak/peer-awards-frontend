import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { LayoutDashboard, CheckSquare, Users, Gavel, BarChart2, LogOut, ShieldCheck } from 'lucide-react';

const navItems = [
  { to: '/admin/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
  { to: '/admin/titles', icon: <CheckSquare size={18} />, label: 'Titles' },
  { to: '/admin/nominations', icon: <Users size={18} />, label: 'Nominations' },
  { to: '/admin/finalize', icon: <Gavel size={18} />, label: 'Finalize' },
  { to: '/admin/results', icon: <BarChart2 size={18} />, label: 'Results' },
];

export default function AdminLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-950 to-slate-900">
      <nav className="bg-white/10 backdrop-blur-sm border-b border-purple-500/30 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck size={24} className="text-purple-400" />
            <span className="font-extrabold text-white text-xl">Admin Panel</span>
            <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30">
              GOD MODE 😎
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-purple-500/30 text-purple-300'
                      : 'text-gray-400 hover:text-purple-300 hover:bg-white/10'
                  }`
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-bold text-white">{user?.name}</p>
              <p className="text-xs text-purple-300">Admin</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-sm text-red-400 hover:text-red-300 font-semibold px-3 py-1.5 rounded-lg hover:bg-white/10 transition-all"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>

        <div className="md:hidden flex justify-around border-t border-purple-500/20 pt-1 pb-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-xs font-semibold ${
                  isActive ? 'text-purple-400' : 'text-gray-500'
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}