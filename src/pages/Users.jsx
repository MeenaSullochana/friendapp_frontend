import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/admin/users', {
        params: { page, limit: 20, q: q || undefined, status: status || undefined },
      });
      setUsers(data.data.users);
      setPagination(data.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(1);
  }, []);

  return (
    <div>
      <PageHeader title="Users" subtitle="Search, verify and manage accounts" />
      <div className="card mb-4 flex flex-col gap-3 p-4 md:flex-row">
        <input
          className="input"
          placeholder="Search name, email, mobile"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select className="input md:max-w-xs" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
        <button className="btn-primary" onClick={() => load(1)}>
          Search
        </button>
      </div>

      {loading ? <Spinner /> : null}
      {error ? <p className="text-brand-400">{error}</p> : null}
      {!loading && !users.length ? <EmptyState title="No users found" /> : null}

      {!loading && users.length ? (
        <div className="card overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-night-800/50 text-white/70">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Gender</th>
                <th className="px-4 py-3">Package</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Registered</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b border-white/5">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/20 text-brand-400">
                        {(u.fullName || 'U').slice(0, 1)}
                      </div>
                      <div>
                        <p className="font-semibold">{u.fullName || 'Unnamed'}</p>
                        <p className="text-xs text-white/70">{u._id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p>{u.mobile || '-'}</p>
                    <p className="text-white/70">{u.email || '-'}</p>
                  </td>
                  <td className="px-4 py-3 capitalize">{u.profile?.gender || '-'}</td>
                  <td className="px-4 py-3">{u.subscription?.package?.name || 'None'}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${
                        u.isBlocked
                          ? 'bg-rose-500/20 text-rose-300'
                          : u.isActive
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-white/10 text-white/80'
                      }`}
                    >
                      {u.isBlocked ? 'Blocked' : u.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3">{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <Link className="btn-secondary" to={`/users/${u._id}`}>
                        View
                      </Link>
                      <Link className="btn-secondary" to={`/users/${u._id}/permissions`}>
                        Permissions
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center justify-between px-4 py-3 text-sm">
            <span>
              Page {pagination.page} of {pagination.pages} · {pagination.total} users
            </span>
            <div className="flex gap-2">
              <button
                className="btn-secondary"
                disabled={pagination.page <= 1}
                onClick={() => load(pagination.page - 1)}
              >
                Prev
              </button>
              <button
                className="btn-secondary"
                disabled={pagination.page >= pagination.pages}
                onClick={() => load(pagination.page + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
