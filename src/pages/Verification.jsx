import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

export default function Verification() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/admin/users', { params: { verified: 'false', limit: 50 } });
    setUsers(data.data.users || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const verify = async (id) => {
    await api.put(`/admin/users/${id}/status`, { isVerified: true });
    load();
  };

  return (
    <div>
      <PageHeader title="User Verification" subtitle="Review and approve pending profiles" />
      {loading ? <Spinner /> : null}
      {!loading && !users.length ? <EmptyState title="No pending verifications" /> : null}
      <div className="space-y-3">
        {users.map((u) => (
          <div key={u._id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-semibold">{u.fullName}</p>
              <p className="text-sm text-white/70">{u.email || u.mobile}</p>
            </div>
            <div className="flex gap-2">
              <Link className="btn-secondary" to={`/users/${u._id}`}>
                Review
              </Link>
              <button className="btn-primary" onClick={() => verify(u._id)}>
                Verify
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
