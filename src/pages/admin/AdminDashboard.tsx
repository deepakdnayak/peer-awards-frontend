import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import type { AdminStats } from '../../types';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/final/admin/stats')
      .then((res) => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const quickLinks = [
    { label: '📋 Manage Titles', path: '/admin/titles', color: 'from-purple-500 to-indigo-500' },
    { label: '🎯 Top Nominations', path: '/admin/nominations', color: 'from-pink-500 to-rose-500' },
    { label: '🔒 Finalize & Freeze', path: '/admin/finalize', color: 'from-orange-500 to-amber-500' },
    { label: '📊 View Results', path: '/admin/results', color: 'from-green-500 to-teal-500' },
  ];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="text-5xl mb-2">👑</div>
        <h1 className="text-4xl font-extrabold text-white">Admin HQ</h1>
        <p className="text-purple-300 mt-1">You have the power. Use it wisely. (Or not.) 😈</p>
      </motion.div>

      {loading ? (
        <LoadingSpinner text="Loading the admin stuff..." />
      ) : (
        stats && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-purple-500/30 text-center"
          >
            <p className="text-purple-300 font-semibold">Total Final Voters</p>
            <p className="text-6xl font-black text-white mt-1">{stats.totalVoters}</p>
            <p className="text-purple-400 text-sm mt-1">people have voted so far 🗳️</p>
          </motion.div>
        )
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickLinks.map((link, i) => (
          <motion.button
            key={link.path}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => navigate(link.path)}
            className={`bg-linear-to-r ${link.color} rounded-2xl p-5 text-white font-bold text-lg text-left hover:scale-105 hover:shadow-xl transition-all shadow-md`}
          >
            {link.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}