import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

interface NomineeUser {
  _id: string;
  name: string;
  usn: string;
}

interface TopNomineeEntry {
  count: number;
  user: NomineeUser;
}

interface TopNominationsGroup {
  _id: string;
  title: {
    _id: string;
    titleName: string;
    description?: string;
    status: string;
  };
  topNominees: TopNomineeEntry[];
}

export default function AdminNominationsPage() {
  const [data, setData] = useState<TopNominationsGroup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/nominations/admin/top')
      .then((res) => setData(res.data))
      .catch(() => toast.error('Failed to load nominations'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Counting nominations..." />;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-white">🎯 Top Nominations</h1>
        <p className="text-purple-300 mt-1">See who the class is gunning for 👀</p>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-12 text-purple-300">
          <div className="text-5xl mb-3">🦗</div>
          <p>No nominations yet. The class is asleep! 😴</p>
        </div>
      ) : (
        data.map((group, gi) => (
          <motion.div
            key={group._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: gi * 0.1 }}
            className="bg-white/10 rounded-3xl p-6 border border-purple-500/20"
          >
            <div className="mb-4">
              <h2 className="text-xl font-extrabold text-white">🏅 {group.title.titleName}</h2>
              {group.title.description && (
                <p className="text-sm text-purple-400 mt-0.5">{group.title.description}</p>
              )}
            </div>

            <div className="space-y-2">
              {[...group.topNominees]
                .sort((a, b) => b.count - a.count)
                .map((entry, ni) => (
                  <div
                    key={entry.user._id}
                    className="flex items-center justify-between bg-white/5 rounded-2xl px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">
                        {ni === 0 ? '🥇' : ni === 1 ? '🥈' : ni === 2 ? '🥉' : `#${ni + 1}`}
                      </span>
                      <div>
                        <p className="font-bold text-white">{entry.user.name}</p>
                        <p className="text-xs text-purple-400">{entry.user.usn}</p>
                      </div>
                    </div>
                    <div className="bg-purple-500/30 text-purple-200 font-black text-lg px-4 py-1 rounded-xl">
                      {entry.count}
                    </div>
                  </div>
                ))}
            </div>
          </motion.div>
        ))
      )}
    </div>
  );
}