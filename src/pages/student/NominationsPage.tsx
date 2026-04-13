import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import type { Title, User, Nomination } from '../../types';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

export default function NominationsPage() {
  const [titles, setTitles] = useState<Title[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [myNominations, setMyNominations] = useState<Nomination[]>([]);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState<Record<string, boolean>>({});

  const checkMissingNominations = (
    allTitles: Title[],
    nominations: Nomination[]
  ) => {
    const nominatedTitleIds = new Set(nominations.map((n) => n.titleId._id));
    const missing = allTitles.filter((t) => !nominatedTitleIds.has(t._id));

    if (missing.length === 0) return;

    const names = missing.map((t) => `"${t.titleName}"`).join(', ');
    const message =
      missing.length === 1
        ? `👆 You haven't nominated anyone for ${names} yet!`
        : `👆 ${missing.length} titles still need your nomination:\n${names}`;

    toast(message, {
      duration: 6000,
      position: 'top-right',
      style: {
        background: '#fefce8',
        border: '2px solid #fde047',
        color: '#854d0e',
        fontWeight: '600',
        fontSize: '0.85rem',
        maxWidth: '340px',
        borderRadius: '16px',
        lineHeight: '1.5',
      },
      icon: '🔔',
    });
  };

  const loadData = async () => {
    try {
      const [tRes, uRes, nRes] = await Promise.all([
        api.get('/titles/'),
        api.get('/user/all'),
        api.get('/nominations/me'),
      ]);

      const approvedTitles: Title[] = tRes.data.filter(
        (t: Title) => t.status === 'approved' && t.isActive
      );
      const nominations: Nomination[] = nRes.data;

      setTitles(approvedTitles);
      setUsers(uRes.data);
      setMyNominations(nominations);

      const existingMap: Record<string, string> = {};
      nominations.forEach((n: Nomination) => {
        existingMap[n.titleId._id] = n.nomineeId._id;
      });
      setSelected(existingMap);

      checkMissingNominations(approvedTitles, nominations);
    } catch {
      toast.error('Failed to load nominations page 😓');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const submitNomination = async (titleId: string) => {
    const nomineeId = selected[titleId];
    if (!nomineeId) return toast.error('Pick someone first! 👆');

    const existing = myNominations.find((n) => n.titleId._id === titleId);
    setSubmitting((p) => ({ ...p, [titleId]: true }));
    try {
      if (existing) {
        await api.put('/nominations/', { titleId, nomineeId });
        toast.success('Nomination updated! ✏️');
      } else {
        await api.post('/nominations/', { titleId, nomineeId });
        toast.success('Nominated! 🎯');
      }
      // Reload and re-check after every submission
      const nRes = await api.get('/nominations/me');
      const updated: Nomination[] = nRes.data;
      setMyNominations(updated);

      const existingMap: Record<string, string> = {};
      updated.forEach((n: Nomination) => {
        existingMap[n.titleId._id] = n.nomineeId._id;
      });
      setSelected(existingMap);

      checkMissingNominations(titles, updated);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Something went wrong!');
    } finally {
      setSubmitting((p) => ({ ...p, [titleId]: false }));
    }
  };

  if (loading) return <LoadingSpinner text="Loading nomination booths..." />;

  const nominatedIds = new Set(myNominations.map((n) => n.titleId._id));
  const pendingTitles = titles.filter((t) => !nominatedIds.has(t._id));
  const doneTitles = titles.filter((t) => nominatedIds.has(t._id));

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-pink-600">🎯 Nominate Your Classmates</h1>
        <p className="text-gray-500 mt-1">Choose wisely. Or chaotically. Up to you 😂</p>
      </div>

      {/* Progress bar */}
      {titles.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-pink-100">
          <div className="flex justify-between text-sm font-semibold text-gray-600 mb-2">
            <span>Your nomination progress</span>
            <span className="text-pink-600">{doneTitles.length}/{titles.length} done</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(doneTitles.length / titles.length) * 100}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="bg-linear-to-r from-pink-400 to-rose-500 h-3 rounded-full"
            />
          </div>
          {pendingTitles.length > 0 ? (
            <p className="text-xs text-yellow-600 font-semibold mt-2">
              🔔 {pendingTitles.length} title{pendingTitles.length > 1 ? 's' : ''} still need{pendingTitles.length === 1 ? 's' : ''} your nomination!
            </p>
          ) : (
            <p className="text-xs text-green-600 font-semibold mt-2">
              🎉 You've nominated everyone! Legend.
            </p>
          )}
        </div>
      )}

      {titles.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <div className="text-5xl mb-3">⏳</div>
          <p>No approved titles yet. Nag the admin! 😤</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {/* Pending nominations first */}
          {pendingTitles.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-yellow-600 uppercase tracking-wide px-1">
                ⏳ Needs your nomination ({pendingTitles.length})
              </h2>
              {pendingTitles.map((title, i) => (
                <NominationCard
                  key={title._id}
                  title={title}
                  users={users}
                  existing={myNominations.find((n) => n.titleId._id === title._id)}
                  selected={selected}
                  submitting={submitting}
                  onSelect={(titleId, val) =>
                    setSelected((p) => ({ ...p, [titleId]: val }))
                  }
                  onSubmit={submitNomination}
                  index={i}
                  highlight
                />
              ))}
            </div>
          )}

          {/* Done nominations */}
          {doneTitles.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-green-600 uppercase tracking-wide px-1">
                ✅ Nominated ({doneTitles.length})
              </h2>
              {doneTitles.map((title, i) => (
                <NominationCard
                  key={title._id}
                  title={title}
                  users={users}
                  existing={myNominations.find((n) => n.titleId._id === title._id)}
                  selected={selected}
                  submitting={submitting}
                  onSelect={(titleId, val) =>
                    setSelected((p) => ({ ...p, [titleId]: val }))
                  }
                  onSubmit={submitNomination}
                  index={i}
                  highlight={false}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Extracted card component to keep things clean
function NominationCard({
  title,
  users,
  existing,
  selected,
  submitting,
  onSelect,
  onSubmit,
  index,
  highlight,
}: {
  title: Title;
  users: User[];
  existing?: Nomination;
  selected: Record<string, string>;
  submitting: Record<string, boolean>;
  onSelect: (titleId: string, val: string) => void;
  onSubmit: (titleId: string) => void;
  index: number;
  highlight: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className={`bg-white rounded-3xl p-6 shadow-md border-2 transition-all ${
        highlight ? 'border-yellow-300 shadow-yellow-100' : 'border-green-100'
      }`}
    >
      <div className="mb-4">
        <h2 className="text-xl font-extrabold text-gray-800">🏅 {title.titleName}</h2>
        {title.description && (
          <p className="text-sm text-gray-500 mt-0.5">{title.description}</p>
        )}
        {existing && (
          <p className="text-sm text-green-600 font-semibold mt-1">
            ✅ Currently: {existing.nomineeId.name}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <select
          value={selected[title._id] || ''}
          onChange={(e) => onSelect(title._id, e.target.value)}
          className={`flex-1 border-2 rounded-2xl px-4 py-3 focus:outline-none text-gray-700 bg-white transition-colors ${
            highlight
              ? 'border-yellow-200 focus:border-yellow-400'
              : 'border-pink-200 focus:border-pink-400'
          }`}
        >
          <option value="">-- Pick a classmate --</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name} ({u.usn})
            </option>
          ))}
        </select>
        <button
          onClick={() => onSubmit(title._id)}
          disabled={submitting[title._id]}
          className="bg-linear-to-r from-pink-500 to-rose-500 text-white font-bold px-6 py-3 rounded-2xl hover:opacity-90 transition-all disabled:opacity-50 whitespace-nowrap"
        >
          {submitting[title._id]
            ? '📤 Saving...'
            : existing
            ? '✏️ Update'
            : '🎯 Nominate!'}
        </button>
      </div>
    </motion.div>
  );
}