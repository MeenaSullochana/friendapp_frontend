import { useEffect, useState } from 'react';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

export default function Interests() {
  const [interests, setInterests] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/interests', {
        params: { status: status || undefined },
      });
      setInterests(data.data.interests || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <PageHeader title="User Interests" subtitle="Monitor interest requests across the platform" />
      <div className="card mb-4 flex gap-3 p-4">
        <select className="input max-w-xs" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <button className="btn-primary" onClick={load}>
          Filter
        </button>
      </div>
      {loading ? <Spinner /> : null}
      {!loading && !interests.length ? <EmptyState title="No interests" /> : null}
      {!loading && interests.length ? (
        <div className="card overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-night-800/50 text-white/70">
              <tr>
                <th className="px-4 py-3 text-left">From</th>
                <th className="px-4 py-3 text-left">To</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {interests.map((i) => (
                <tr key={i._id} className="border-t border-white/5">
                  <td className="px-4 py-3">{i.fromUser?.fullName}</td>
                  <td className="px-4 py-3">{i.toUser?.fullName}</td>
                  <td className="px-4 py-3 capitalize">{i.status}</td>
                  <td className="px-4 py-3">{new Date(i.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
