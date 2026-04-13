import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../../api/axios';

export default function AdminFinalizePage() {
  const [finalizing, setFinalizing] = useState(false);
  const [freezing, setFreezing] = useState(false);
  const [finalized, setFinalized] = useState(false);
  const [frozen, setFrozen] = useState(false);

  const handleFinalize = async () => {
    if (!confirm('Finalize nominees? This locks in the top nominees per title.')) return;
    setFinalizing(true);
    try {
      await api.post('/final/admin/finalize');
      setFinalized(true);
      toast.success('Nominees finalized! Voting can begin 🚀');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Finalization failed!');
    } finally {
      setFinalizing(false);
    }
  };

  const handleFreeze = async () => {
    if (!confirm('Freeze voting and calculate winners? This is FINAL!')) return;
    setFreezing(true);
    try {
      await api.post('/final/admin/freeze-voting');
      setFrozen(true);
      toast.success('Voting frozen! Results are in 🏆');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Freeze failed!');
    } finally {
      setFreezing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-white">⚙️ Finalize & Freeze</h1>
        <p className="text-purple-300 mt-1">The two big red buttons. Handle with care! 🚨</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Finalize */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/10 rounded-3xl p-8 border border-orange-500/30 text-center"
        >
          <div className="text-5xl mb-4">🔧</div>
          <h2 className="text-xl font-extrabold text-white mb-2">Step 1: Finalize Nominees</h2>
          <p className="text-purple-300 text-sm mb-6">
            Locks in the top-nominated candidates for each title. After this, final voting opens!
          </p>
          {finalized ? (
            <div className="text-green-400 font-bold text-lg">✅ Done! Nominees are locked in.</div>
          ) : (
            <button
              onClick={handleFinalize}
              disabled={finalizing}
              className="bg-linear-to-r from-orange-500 to-amber-500 text-white font-extrabold px-8 py-4 rounded-2xl hover:opacity-90 transition-all disabled:opacity-50 shadow-lg"
            >
              {finalizing ? '🔄 Processing...' : '🚀 Finalize Nominees'}
            </button>
          )}
        </motion.div>

        {/* Freeze */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/10 rounded-3xl p-8 border border-red-500/30 text-center"
        >
          <div className="text-5xl mb-4">🥶</div>
          <h2 className="text-xl font-extrabold text-white mb-2">Step 2: Freeze Voting</h2>
          <p className="text-purple-300 text-sm mb-6">
            Closes voting permanently and announces the winners. No going back! ⚠️
          </p>
          {frozen ? (
            <div className="text-green-400 font-bold text-lg">🏆 Voting frozen! Results ready.</div>
          ) : (
            <button
              onClick={handleFreeze}
              disabled={freezing}
              className="bg-linear-to-r from-red-600 to-rose-600 text-white font-extrabold px-8 py-4 rounded-2xl hover:opacity-90 transition-all disabled:opacity-50 shadow-lg"
            >
              {freezing ? '❄️ Freezing...' : '🥶 Freeze Voting'}
            </button>
          )}
        </motion.div>
      </div>

      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-4 text-yellow-300 text-sm text-center">
        ⚠️ These actions are partially irreversible. Make sure everyone has voted before freezing!
      </div>
    </div>
  );
}