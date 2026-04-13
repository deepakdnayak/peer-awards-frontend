import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import type { ResultResponse } from '../../types';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

export default function AdminResultsPage() {
  const [results, setResults] = useState<ResultResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/final/results')
      .then((res) => setResults(res.data))
      .catch((err) => setError(err.response?.data?.message || 'No results yet'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Tallying votes..." />;

  if (error) {
    return (
      <div className="text-center py-20 text-purple-300">
        <div className="text-5xl mb-3">📊</div>
        <p className="font-bold">{error}</p>
        <p className="text-sm mt-1">Freeze voting first to see results!</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-white">📊 Final Results</h1>
        <p className="text-purple-300 mt-1">The verdict is in. No debates! 😤</p>
      </div>

      <div className="grid gap-4">
        {results.map((result, i) => (
          <motion.div
            key={result.title._id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white/10 rounded-2xl p-5 border border-purple-500/20 flex items-center justify-between"
          >
            <div>
              <p className="text-purple-300 text-sm font-semibold">{result.title.titleName}</p>
              <p className="text-white font-extrabold text-xl mt-0.5">
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '🏅'} {result.winner.name}
              </p>
              <p className="text-purple-400 text-xs">{result.winner.usn}</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-black text-yellow-400">{result.votes}</p>
              <p className="text-xs text-purple-400">votes</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}