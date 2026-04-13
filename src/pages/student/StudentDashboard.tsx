import { useAuthStore } from '../../store/authStore';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const cards = [
  { emoji: '⭐', title: 'Suggest Titles', desc: 'Got a funny award idea? Drop it!', path: '/student/titles', color: 'from-yellow-400 to-orange-400' },
  { emoji: '🎯', title: 'Nominate', desc: 'Pick your classmates for awards!', path: '/student/nominations', color: 'from-pink-400 to-rose-500' },
  { emoji: '🗳️', title: 'Cast Your Vote', desc: 'Vote for the ultimate winners!', path: '/student/vote', color: 'from-blue-400 to-indigo-500' },
  { emoji: '🏆', title: 'See Results', desc: 'Who won the class crown?', path: '/student/results', color: 'from-green-400 to-teal-500' },
];

export default function StudentDashboard() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8"
      >
        <div className="text-5xl mb-4">🎊</div>
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-pink-500">
          Hey, {user?.name?.split(' ')[0]}!
        </h1>
        <p className="text-gray-500 mt-2 text-lg">
          Welcome to the most chaotic awards show in class history 😂
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => navigate(card.path)}
            className={`cursor-pointer rounded-3xl bg-linear-to-br ${card.color} p-6 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200`}
          >
            <div className="text-5xl mb-3">{card.emoji}</div>
            <h2 className="text-xl font-extrabold">{card.title}</h2>
            <p className="text-white/80 text-sm mt-1">{card.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border-2 border-yellow-200 text-center"
      >
        <p className="text-yellow-600 font-bold text-lg">📢 How it works</p>
        <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm text-gray-600">
          <span className="bg-yellow-50 px-4 py-2 rounded-2xl border border-yellow-200">1️⃣ Suggest titles</span>
          <span className="text-gray-400">→</span>
          <span className="bg-pink-50 px-4 py-2 rounded-2xl border border-pink-200">2️⃣ Nominate classmates</span>
          <span className="text-gray-400">→</span>
          <span className="bg-blue-50 px-4 py-2 rounded-2xl border border-blue-200">3️⃣ Vote for winners</span>
          <span className="text-gray-400">→</span>
          <span className="bg-green-50 px-4 py-2 rounded-2xl border border-green-200">4️⃣ Celebrate! 🎉</span>
        </div>
      </motion.div>
    </div>
  );
}