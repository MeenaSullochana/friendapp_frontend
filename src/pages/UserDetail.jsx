import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';

export default function UserDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [packages, setPackages] = useState([]);
  const [packageId, setPackageId] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const [userRes, pkgRes] = await Promise.all([
        api.get(`/admin/users/${id}`),
        api.get('/packages'),
      ]);
      setData(userRes.data.data);
      setPackages(pkgRes.data.data.packages || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load user');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const updateStatus = async (payload) => {
    setMessage('');
    try {
      await api.put(`/admin/users/${id}/status`, payload);
      setMessage('User status updated');
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  const assignPackage = async () => {
    if (!packageId) return;
    try {
      await api.post(`/admin/users/${id}/assign-package`, { packageId });
      setMessage('Package assigned');
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Assign failed');
    }
  };

  if (loading) return <Spinner />;
  if (error && !data) return <p className="text-brand-400">{error}</p>;

  const { user, profile, effective, subscription } = data;

  return (
    <div>
      <PageHeader
        title={user.fullName || 'User'}
        subtitle={user.email || user.mobile}
        actions={
          <Link className="btn-primary" to={`/users/${id}/permissions`}>
            Manage Permissions
          </Link>
        }
      />

      {message ? <p className="mb-3 text-emerald-400">{message}</p> : null}
      {error ? <p className="mb-3 text-brand-400">{error}</p> : null}

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card space-y-3 p-5 lg:col-span-2">
          <h3 className="font-display text-xl">Profile</h3>
          <div className="grid gap-3 sm:grid-cols-2 text-sm">
            <p><span className="text-white/70">User ID:</span> {user._id}</p>
            <p><span className="text-white/70">Gender:</span> {profile?.gender || '-'}</p>
            <p><span className="text-white/70">Age:</span> {profile?.age || '-'}</p>
            <p><span className="text-white/70">Occupation:</span> {profile?.occupation || '-'}</p>
            <p className="sm:col-span-2"><span className="text-white/70">About:</span> {profile?.aboutMe || '-'}</p>
            <p className="sm:col-span-2"><span className="text-white/70">Interests:</span> {(profile?.interests || []).join(', ') || '-'}</p>
          </div>
        </div>

        <div className="card space-y-3 p-5">
          <h3 className="font-display text-xl">Actions</h3>
          <button className="btn-secondary w-full" onClick={() => updateStatus({ isVerified: true })}>
            Verify Profile
          </button>
          <button
            className="btn-secondary w-full"
            onClick={() => updateStatus({ isActive: !user.isActive })}
          >
            {user.isActive ? 'Deactivate' : 'Activate'}
          </button>
          <button
            className="btn-danger w-full"
            onClick={() => updateStatus({ isBlocked: !user.isBlocked, blockReason: 'Admin action' })}
          >
            {user.isBlocked ? 'Unblock' : 'Block'}
          </button>
          <div className="pt-2">
            <label className="label">Assign Package</label>
            <select className="input" value={packageId} onChange={(e) => setPackageId(e.target.value)}>
              <option value="">Select package</option>
              {packages.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name} · ₹{p.price}
                </option>
              ))}
            </select>
            <button className="btn-primary mt-2 w-full" onClick={assignPackage}>
              Assign
            </button>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-display text-xl">Subscription</h3>
          <p className="mt-2 text-sm">{subscription?.package?.name || 'No active package'}</p>
          {subscription?.endDate ? (
            <p className="text-xs text-white/70">
              Expires {new Date(subscription.endDate).toLocaleDateString()}
            </p>
          ) : null}
        </div>

        <div className="card p-5 lg:col-span-2">
          <h3 className="font-display text-xl">Effective Permissions</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
            <p>Chat: {effective?.chatEnabled ? 'Enabled' : 'Disabled'}</p>
            <p>Audio: {effective?.audioCallEnabled ? 'Enabled' : 'Disabled'}</p>
            <p>Video: {effective?.videoCallEnabled ? 'Enabled' : 'Disabled'}</p>
            <p>Interest: {effective?.interestEnabled ? 'Enabled' : 'Disabled'}</p>
            <p>Audio limit: {effective?.audioCallDurationLimit || 0} min</p>
            <p>Video limit: {effective?.videoCallDurationLimit || 0} min</p>
          </div>
        </div>
      </div>
    </div>
  );
}
