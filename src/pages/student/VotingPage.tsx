import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import type { FinalNomineesResponse } from '../../types';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { useAuthStore } from '../../store/authStore';

export default function VotingPage() {
  const { user } = useAuthStore();
  const votedKey = `voted_${user?._id}`;

  const [nominees, setNominees] = useState<FinalNomineesResponse[]>([]);
  const [votes, setVotes] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alreadyVoted, setAlreadyVoted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check localStorage first before even hitting the API
    if (localStorage.getItem(votedKey) === 'true') {
      setAlreadyVoted(true);
      setLoading(false);
      return;
    }

    api.get('/final/nominees')
      .then((res) => setNominees(res.data))
      .catch((err) => {
        setError(err.response?.data?.message || 'Voting not open yet!');
      })
      .finally(() => setLoading(false));
  }, []);

  const submitVotes = async () => {
    const voteArray = Object.entries(votes).map(([titleId, nomineeId]) => ({
      titleId,
      nomineeId,
    }));

    if (voteArray.length < nominees.length) {
      return toast.error(`Vote for all ${nominees.length} titles first! 🗳️`);
    }

    setSubmitting(true);
    try {
      await api.post('/final/vote', { votes: voteArray });
      localStorage.setItem(votedKey, 'true');
      setAlreadyVoted(true);
      toast.success('Votes submitted! 🎉 May the best win!');
    } catch (err: any) {
      // If backend rejects because already voted, lock the UI anyway
      if (err.response?.status === 400) {
        localStorage.setItem(votedKey, 'true');
        setAlreadyVoted(true);
      }
      toast.error(err.response?.data?.message || 'Something went wrong!');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner text="Setting up the voting booth..." />;

  if (alreadyVoted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          className="text-8xl"
        >
          🎉
        </motion.div>
        <div className="bg-green-50 border-2 border-green-200 rounded-3xl px-8 py-6 max-w-sm">
          <h2 className="text-2xl font-extrabold text-green-600">You already voted!</h2>
          <p className="text-gray-500 mt-2 text-sm">
            Your votes are locked in. Now sit back, grab some popcorn, and wait for the results 🍿
          </p>
          <div className="mt-4 text-4xl">🔒</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-gray-400 space-y-3">
        <div className="text-6xl">🔒</div>
        <p className="font-bold text-lg">{error}</p>
        <p className="text-sm">The admin hasn't opened voting yet. Patience! 😅</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-blue-600">🗳️ Final Voting</h1>
        <p className="text-gray-500 mt-1">One vote per title. No take-backs! 😈</p>
      </div>

      {/* Progress indicator */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-blue-100">
        <div className="flex justify-between text-sm font-semibold text-gray-600 mb-2">
          <span>Votes cast</span>
          <span className="text-blue-600">
            {Object.keys(votes).length}/{nominees.length}
          </span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: nominees.length
                ? `${(Object.keys(votes).length / nominees.length) * 100}%`
                : '0%',
            }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="bg-linear-to-r from-blue-400 to-indigo-500 h-3 rounded-full"
          />
        </div>
        {Object.keys(votes).length === nominees.length && nominees.length > 0 && (
          <p className="text-xs text-green-600 font-semibold mt-2">
            ✅ All titles voted! Hit submit when you're ready.
          </p>
        )}
      </div>

      <div className="grid gap-6">
        {nominees.map((item, i) => (
          <motion.div
            key={item.title._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-white rounded-3xl p-6 shadow-md border-2 border-blue-100"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-extrabold text-gray-800">
                🏅 {item.title.titleName}
              </h2>
              {votes[item.title._id] && (
                <span className="text-xs bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full border border-green-200">
                  ✅ Voted
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {item.nominees.map(({ user: nominee, count }) => (
                <button
                  key={nominee._id}
                  onClick={() =>
                    setVotes((p) => ({ ...p, [item.title._id]: nominee._id }))
                  }
                  className={`p-4 rounded-2xl border-2 text-center transition-all font-semibold text-sm ${
                    votes[item.title._id] === nominee._id
                      ? 'border-blue-500 bg-blue-50 text-blue-700 scale-105 shadow-md'
                      : 'border-gray-200 hover:border-blue-300 text-gray-600 hover:bg-blue-50'
                  }`}
                >
                  <div className="text-2xl mb-1">
                    {votes[item.title._id] === nominee._id ? '⭐' : '👤'}
                  </div>
                  <div>{nominee.name}</div>
                  <div className="text-xs text-gray-400">{nominee.usn}</div>
                  <div className="text-xs text-blue-400 mt-1">
                    {count} nomination{count !== 1 ? 's' : ''}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {nominees.length > 0 && (
        <div className="text-center pb-4">
          <button
            onClick={submitVotes}
            disabled={submitting || Object.keys(votes).length < nominees.length}
            className="bg-linear-to-r from-blue-500 to-indigo-500 text-white font-extrabold px-10 py-4 rounded-2xl hover:opacity-90 transition-all disabled:opacity-40 shadow-lg text-lg"
          >
            {submitting ? '🚀 Submitting...' : '🗳️ Submit My Votes!'}
          </button>
          {Object.keys(votes).length < nominees.length && (
            <p className="text-sm text-gray-400 mt-2">
              Vote for all titles to enable submit
            </p>
          )}
        </div>
      )}
    </div>
  );
}