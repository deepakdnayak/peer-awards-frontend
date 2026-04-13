import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import type { Title } from '../../types';
import Badge from '../../components/ui/Badge';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

export default function AdminTitlesPage() {
  const [titles, setTitles] = useState<Title[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    try {
      const res = await api.get('/titles/admin/all');
      setTitles(res.data);
    } catch {
      toast.error('Failed to load titles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(); }, []);

  const approve = async (id: string) => {
    try {
      await api.patch(`/titles/admin/approve/${id}`);
      toast.success('Title approved! ✅');
      fetch();
    } catch { toast.error('Failed to approve'); }
  };

  const remove = async (id: string) => {
    try {
      await api.delete(`/titles/admin/${id}`);
      toast.success('Title deleted 🗑️');
      fetch();
    } catch { toast.error('Failed to delete'); }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await api.put(`/titles/admin/${id}`, { status });
      toast.success('Status updated!');
      fetch();
    } catch { toast.error('Failed to update'); }
  };

  if (loading) return <LoadingSpinner text="Fetching all titles..." />;

  const pending = titles.filter((t) => t.status === 'pending');
  const approved = titles.filter((t) => t.status === 'approved');
  const rejected = titles.filter((t) => t.status === 'rejected');

  const TitleCard = ({ title }: { title: Title }) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white/10 rounded-2xl p-4 border border-purple-500/20 flex flex-col sm:flex-row sm:items-center gap-3"
    >
      <div className="flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-white">{title.titleName}</span>
          <Badge label={title.status} variant={title.status} />
          {!title.isActive && <Badge label="inactive" variant="rejected" />}
        </div>
        {title.description && <p className="text-sm text-purple-300 mt-0.5">{title.description}</p>}
        <p className="text-xs text-purple-400 mt-0.5">👍 {title.upvotesCount} · 👎 {title.downvotesCount}</p>
      </div>
      <div className="flex gap-2 flex-wrap">
        {title.status === 'pending' && (
          <button onClick={() => approve(title._id)} className="bg-green-500 hover:bg-green-400 text-white text-sm font-bold px-3 py-1.5 rounded-xl transition-all">
            ✅ Approve
          </button>
        )}
        {title.status !== 'rejected' && (
          <button onClick={() => updateStatus(title._id, 'rejected')} className="bg-orange-500 hover:bg-orange-400 text-white text-sm font-bold px-3 py-1.5 rounded-xl transition-all">
            ❌ Reject
          </button>
        )}
        <button onClick={() => remove(title._id)} className="bg-red-600 hover:bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-xl transition-all">
          🗑️
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-white">📋 Title Management</h1>
        <p className="text-purple-300 mt-1">Approve the good ones. Nuke the bad ones. 💣</p>
      </div>

      {[{ label: '⏳ Pending', items: pending }, { label: '✅ Approved', items: approved }, { label: '❌ Rejected', items: rejected }].map((group) => (
        group.items.length > 0 && (
          <div key={group.label}>
            <h2 className="text-lg font-bold text-purple-300 mb-3">{group.label} ({group.items.length})</h2>
            <div className="space-y-3">{group.items.map((t) => <TitleCard key={t._id} title={t} />)}</div>
          </div>
        )
      ))}
    </div>
  );
}