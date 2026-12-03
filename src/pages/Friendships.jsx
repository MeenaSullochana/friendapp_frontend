import { useEffect, useState } from 'react';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

export default function Friendships() {
  const [friendships, setFriendships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await api.get('/admin/friendships');
      setFriendships(data.data.friendships || []);
      setLoading(false);
    })();
  }, []);

  return (
    <div>
      <PageHeader title="Friend Connections" subtitle="Active friendships on the platform" />
      {loading ? <Spinner /> : null}
      {!loading && !friendships.length ? <EmptyState title="No friendships yet" /> : null}
      <div className="grid gap-3">
        {friendships.map((f) => (
          <div key={f._id} className="card p-4 text-sm">
            {(f.users || []).map((u) => u.fullName).join(' ↔ ')}
            <p className="text-xs text-white/70">Since {new Date(f.createdAt).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
