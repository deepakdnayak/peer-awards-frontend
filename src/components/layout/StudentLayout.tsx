import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Trophy, Star, Vote, BarChart2, LogOut, PartyPopper } from 'lucide-react';

const navItems = [
  { to: '/student/dashboard', icon: <PartyPopper size={18} />, label: 'Home' },
  { to: '/student/titles', icon: <Star size={18} />, label: 'Titles' },
  { to: '/student/nominations', icon: <Trophy size={18} />, label: 'Nominate' },
  { to: '/student/vote', icon: <Vote size={18} />, label: 'Vote' },
  { to: '/student/results', icon: <BarChart2 size={18} />, label: 'Results' },
];

export default function StudentLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-50 via-yellow-50 to-purple-50">
      {/* Top Nav */}
      <nav className="bg-white/80 backdrop-blur-sm border-b-2 border-purple-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏆</span>
            <span className="font-extrabold text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-pink-500 text-xl">
              Class Awards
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
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-500 hover:text-purple-600 hover:bg-purple-50'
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
              <p className="text-sm font-bold text-gray-700">{user?.name}</p>
              <p className="text-xs text-gray-400">{user?.usn}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 font-semibold px-3 py-1.5 rounded-lg hover:bg-red-50 transition-all"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Out</span>
            </button>
          </div>
        </div>

        {/* Mobile bottom nav */}
        <div className="md:hidden flex justify-around border-t border-purple-100 pt-1 pb-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-xs font-semibold transition-all ${
                  isActive ? 'text-purple-700' : 'text-gray-400'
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