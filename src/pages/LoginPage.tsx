import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useAuthStore } from '../store/authStore';
import ConfettiBackground from '../components/ui/ConfettiBackground';

export default function LoginPage() {
  const [usn, setUsn] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'usn' | 'otp'>('usn');
  const [maskedEmail, setMaskedEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const sendOtp = async () => {
    if (!usn.trim()) return toast.error('Enter your USN first!');
    setLoading(true);
    try {
      const res = await api.post('/auth/send-otp', { usn: usn.trim() });
      setMaskedEmail(res.data.email);
      setStep('otp');
      toast.success(`OTP sent to ${res.data.email} 📧`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'User not found. Are you even in this class? 😅');
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!otp.trim()) return toast.error('Enter the OTP!');
    setLoading(true);
    try {
      const res = await api.post('/auth/verify-otp', { usn: usn.trim(), otp: otp.trim() });
      const token = res.data.token;
      localStorage.setItem('token', token);

      const meRes = await api.get('/auth/me');
      const user = meRes.data;
      setAuth(user, token);

      toast.success(`Welcome ${user.name}! 🎉`);
      if (user.role === 'admin') navigate('/admin/dashboard');
      else navigate('/student/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Wrong OTP. Try again! 🙈');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-pink-100 via-yellow-50 to-purple-100 relative overflow-hidden">
      <ConfettiBackground />

      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative z-10 bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 w-full max-w-md mx-4 border-2 border-purple-200"
      >
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">🏆</div>
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-pink-500">
            Class Awards
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            {step === 'usn'
              ? 'Enter your USN to get started, superstar! ⭐'
              : `OTP sent to ${maskedEmail} 📬`}
          </p>
        </div>

        {step === 'usn' ? (
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Your USN (e.g. 4CB22CG***)"
              value={usn}
              onChange={(e) => setUsn(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendOtp()}
              className="w-full border-2 border-purple-200 rounded-2xl px-4 py-3 text-gray-700 font-medium focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button
              onClick={sendOtp}
              disabled={loading}
              className="w-full bg-linear-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-2xl hover:opacity-90 transition-all disabled:opacity-50 shadow-lg"
            >
              {loading ? '🚀 Sending...' : 'Send OTP 🚀'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && verifyOtp()}
              maxLength={6}
              className="w-full border-2 border-purple-200 rounded-2xl px-4 py-3 text-center text-2xl font-bold tracking-widest text-purple-700 focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button
              onClick={verifyOtp}
              disabled={loading}
              className="w-full bg-linear-to-r from-green-400 to-teal-500 text-white font-bold py-3 rounded-2xl hover:opacity-90 transition-all disabled:opacity-50 shadow-lg"
            >
              {loading ? '✨ Verifying...' : "Let's Go! 🎉"}
            </button>
            <button
              onClick={() => { setStep('usn'); setOtp(''); }}
              className="w-full text-sm text-gray-400 hover:text-purple-500 transition-colors"
            >
              ← Wrong USN? Go back
            </button>
          </div>
        )}

        <p className="text-center text-xs text-gray-400 mt-6">
          Made with ❤️ for the best class ever 🎓
        </p>
      </motion.div>
    </div>
  );
}