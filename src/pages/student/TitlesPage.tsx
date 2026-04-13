import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import type { Title } from '../../types';
import Badge from '../../components/ui/Badge';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

export default function TitlesPage() {
  const [titles, setTitles] = useState<Title[]>([]);
  const [loading, setLoading] = useState(true);
  const [titleName, setTitleName] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [votingMap, setVotingMap] = useState<Record<string, boolean>>({});

  const fetchTitles = async () => {
    try {
      const res = await api.get('/titles/');
      setTitles(res.data);
    } catch {
      toast.error('Failed to load titles 😭');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTitles(); }, []);

  const submitTitle = async () => {
    if (!titleName.trim()) return toast.error('Title name cannot be empty!');
    setSubmitting(true);
    try {
      await api.post('/titles/', { titleName, description });
      toast.success('Title suggested! Waiting for admin approval 🕐');
      setTitleName('');
      setDescription('');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Already suggested this one?');
    } finally {
      setSubmitting(false);
    }
  };

  const vote = async (titleId: string, voteType: 'upvote' | 'downvote') => {
    if (votingMap[titleId]) return;
    setVotingMap((p) => ({ ...p, [titleId]: true }));
    try {
      await api.post('/titles/vote', { titleId, voteType });
      toast.success(voteType === 'upvote' ? '👍 Upvoted!' : '👎 Downvoted');
      fetchTitles();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Vote failed');
    } finally {
      setVotingMap((p) => ({ ...p, [titleId]: false }));
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-purple-700">🏷️ Award Titles</h1>
        <p className="text-gray-500 mt-1">Suggest a funny title. The class decides! 🗳️</p>
      </div>

      {/* Suggest Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-6 shadow-md border-2 border-purple-100"
      >
        <h2 className="font-bold text-purple-700 text-lg mb-4">💡 Suggest a Title</h2>
        <div className="space-y-3">
          <input
            type="text"
            placeholder='e.g. "Future CEO" or "Professional Napper" 😴'
            value={titleName}
            onChange={(e) => setTitleName(e.target.value)}
            className="w-full border-2 border-purple-100 rounded-2xl px-4 py-3 focus:outline-none focus:border-purple-400 text-gray-700"
          />
          <textarea
            placeholder="Describe this award (optional, but make it funny 😂)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="w-full border-2 border-purple-100 rounded-2xl px-4 py-3 focus:outline-none focus:border-purple-400 text-gray-700 resize-none"
          />
          <button
            onClick={submitTitle}
            disabled={submitting}
            className="bg-linear-to-r from-purple-500 to-pink-500 text-white font-bold px-6 py-3 rounded-2xl hover:opacity-90 transition-all disabled:opacity-50"
          >
            {submitting ? '🚀 Submitting...' : '🎤 Drop That Title!'}
          </button>
        </div>
      </motion.div>

      {/* Titles List */}
      {loading ? (
        <LoadingSpinner text="Fetching the good stuff..." />
      ) : titles.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <div className="text-5xl mb-3">🦗</div>
          <p>No approved titles yet. Be the first! ☝️</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {titles.map((title, i) => (
            <motion.div
              key={title._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-gray-800">{title.titleName}</h3>
                  <Badge label={title.status} variant={title.status} />
                </div>
                {title.description && (
                  <p className="text-sm text-gray-500 mt-1">{title.description}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => vote(title._id, 'upvote')}
                  disabled={votingMap[title._id]}
                  className="flex items-center gap-1 bg-green-50 hover:bg-green-100 text-green-700 font-bold px-3 py-2 rounded-xl transition-all text-sm"
                >
                  👍 {title.upvotesCount}
                </button>
                <button
                  onClick={() => vote(title._id, 'downvote')}
                  disabled={votingMap[title._id]}
                  className="flex items-center gap-1 bg-red-50 hover:bg-red-100 text-red-500 font-bold px-3 py-2 rounded-xl transition-all text-sm"
                >
                  👎 {title.downvotesCount}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}