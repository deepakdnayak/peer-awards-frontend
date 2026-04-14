import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import ConfettiBackground from '../components/ui/ConfettiBackground';

const floatingEmojis = ['🏆', '🎉', '🎊', '⭐', '🥇', '🎈', '🎯', '🗳️'];

export default function NotFoundPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const handleGoHome = () => {
    if (!user) navigate('/login');
    else if (user.role === 'admin') navigate('/admin/dashboard');
    else navigate('/student/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-pink-100 via-yellow-50 to-purple-100 relative overflow-hidden">
      <ConfettiBackground />

      {/* Floating emojis around */}
      {floatingEmojis.map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl pointer-events-none select-none"
          style={{
            left: `${10 + (i * 11) % 80}%`,
            top: `${15 + (i * 17) % 65}%`,
          }}
          animate={{
            y: [0, -18, 0],
            rotate: [0, i % 2 === 0 ? 15 : -15, 0],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 2.5 + i * 0.3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.2,
          }}
        >
          {emoji}
        </motion.div>
      ))}

      <motion.div
        initial={{ scale: 0.7, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        className="relative z-10 bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-10 w-full max-w-md mx-4 border-2 border-purple-200 text-center"
      >
        {/* Wobbling 404 */}
        <motion.div
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="text-8xl font-black text-transparent bg-clip-text bg-linear-to-r from-purple-500 to-pink-500 leading-none mb-2"
        >
          404
        </motion.div>

        <div className="text-5xl mb-4">🤔</div>

        <h1 className="text-2xl font-extrabold text-gray-800 mb-2">
          Lost in the Awards Show?
        </h1>

        <p className="text-gray-500 text-sm mb-1">
          This page doesn't exist. Maybe it won{' '}
          <span className="font-bold text-purple-500">"Most Mysterious Page"</span>{' '}
          and disappeared to accept the award. 🏆
        </p>

        <p className="text-gray-400 text-xs mb-8">
          (Or you just typed the URL wrong. No judgment. 😅)
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleGoHome}
          className="w-full bg-linear-to-r from-purple-500 to-pink-500 text-white font-extrabold py-3 rounded-2xl shadow-lg hover:opacity-90 transition-all text-lg"
        >
          🏠 Take Me Home!
        </motion.button>

        <p className="text-xs text-gray-300 mt-4">
          Error 404 · Page Not Found · Oops
        </p>
      </motion.div>
    </div>
  );
}