import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';

export default function PermissionsHub() {
  const [users, setUsers] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/admin/users', { params: { q: q || undefined, limit: 30 } });
    setUsers(data.data.users || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <PageHeader
        title="User Permissions"
        subtitle="Open any user to override package entitlements individually"
      />
      <div className="card mb-4 flex gap-3 p-4">
        <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search users" />
        <button className="btn-primary" onClick={load}>
          Search
        </button>
      </div>
      {loading ? <Spinner /> : null}
      <div className="space-y-3">
        {users.map((u) => (
          <div key={u._id} className="card flex items-center justify-between p-4">
            <div>
              <p className="font-semibold">{u.fullName}</p>
              <p className="text-sm text-white/70">{u.subscription?.package?.name || 'No package'}</p>
            </div>
            <Link className="btn-primary" to={`/users/${u._id}/permissions`}>
              Manage
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
