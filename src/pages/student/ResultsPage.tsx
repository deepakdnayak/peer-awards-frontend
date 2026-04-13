import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import type { ResultResponse } from '../../types';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const MEDALS = ['🥇', '🥈', '🥉'];

type PageState = 'loading' | 'voting-open' | 'no-results' | 'ready';

export default function ResultsPage() {
  const [results, setResults] = useState<ResultResponse[]>([]);
  const [pageState, setPageState] = useState<PageState>('loading');

  useEffect(() => {
    api.get('/final/results')
      .then((res) => {
        if (!res.data || res.data.length === 0) {
          setPageState('no-results');
        } else {
          setResults(res.data);
          setPageState('ready');
        }
      })
      .catch(() => {
        // Backend throws when isVotingOpen is true
        setPageState('voting-open');
      });
  }, []);

  if (pageState === 'loading') return <LoadingSpinner text="Checking the results room..." />;

  if (pageState === 'voting-open') {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="text-8xl"
        >
          🗳️
        </motion.div>
        <div className="bg-blue-50 border-2 border-blue-200 rounded-3xl px-8 py-6 max-w-sm">
          <h2 className="text-2xl font-extrabold text-blue-600">Voting in Progress!</h2>
          <p className="text-gray-500 mt-2 text-sm">
            Results are locked until the admin freezes voting. The suspense is real! 😬
          </p>
          <div className="mt-4 flex justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, delay: i * 0.2, duration: 0.8 }}
                className="w-3 h-3 bg-blue-400 rounded-full"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (pageState === 'no-results') {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4 text-center">
        <motion.div
          initial={{ rotate: -10 }}
          animate={{ rotate: 10 }}
          transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1 }}
          className="text-8xl"
        >
          ⏳
        </motion.div>
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-3xl px-8 py-6 max-w-sm">
          <h2 className="text-2xl font-extrabold text-yellow-600">Too Early!</h2>
          <p className="text-gray-500 mt-2 text-sm">
            The awards ceremony hasn't begun yet. Nominations and voting need to happen first! 😅
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="text-6xl mb-2"
        >
          🏆
        </motion.div>
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-yellow-500 to-orange-500">
          And the winners are...
        </h1>
        <p className="text-gray-500 mt-1">Drumroll please 🥁🥁🥁</p>
      </div>

      <div className="grid gap-6">
        {results.map((result, i) => (
          <motion.div
            key={result.title._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-linear-to-r from-yellow-50 to-orange-50 rounded-3xl p-6 shadow-md border-2 border-yellow-200"
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <p className="text-sm text-gray-500 font-semibold">{result.title.titleName}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-3xl">{MEDALS[i] ?? '🏅'}</span>
                  <span className="text-2xl font-extrabold text-gray-800">{result.winner.name}</span>
                </div>
                <p className="text-sm text-gray-400 mt-0.5">{result.winner.usn}</p>
              </div>
              <div className="text-center bg-white rounded-2xl px-5 py-3 shadow-sm border border-yellow-200">
                <p className="text-3xl font-black text-orange-500">{result.votes}</p>
                <p className="text-xs text-gray-400 font-semibold">votes</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}