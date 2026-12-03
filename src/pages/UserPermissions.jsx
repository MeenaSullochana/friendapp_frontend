import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';

const Toggle = ({ checked, onChange, label }) => (
  <label className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3">
    <span className="text-sm font-medium">{label}</span>
    <input type="checkbox" className="h-5 w-5" checked={!!checked} onChange={onChange} />
  </label>
);

export default function UserPermissions() {
  const { id } = useParams();
  const [permissions, setPermissions] = useState(null);
  const [effective, setEffective] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/admin/users/${id}/permissions`);
      setPermissions(data.data.permissions);
      setEffective(data.data.effective);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load permissions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const setField = (key, value) => setPermissions((prev) => ({ ...prev, [key]: value }));

  const save = async () => {
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const payload = {
        permissionOverrideEnabled: permissions.permissionOverrideEnabled,
        chatEnabled: permissions.chatEnabled,
        audioCallEnabled: permissions.audioCallEnabled,
        videoCallEnabled: permissions.videoCallEnabled,
        interestEnabled: permissions.interestEnabled,
        customAudioDurationLimit: permissions.customAudioDurationLimit,
        customVideoDurationLimit: permissions.customVideoDurationLimit,
        customDailyCallLimit: permissions.customDailyCallLimit,
        customMonthlyCallLimit: permissions.customMonthlyCallLimit,
        adminRemarks: permissions.adminRemarks,
      };
      const { data } = await api.put(`/admin/users/${id}/permissions`, payload);
      setPermissions(data.data.permissions);
      setEffective(data.data.effective);
      setMessage('Permissions saved. Authorization updates immediately.');
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const reset = async () => {
    setSaving(true);
    try {
      const { data } = await api.post(`/admin/users/${id}/permissions/reset`);
      setPermissions(data.data.permissions);
      setEffective(data.data.effective);
      setMessage('Reset to package permissions');
    } catch (err) {
      setError(err.response?.data?.message || 'Reset failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner />;
  if (!permissions) return <p className="text-brand-400">{error || 'Not found'}</p>;

  return (
    <div>
      <PageHeader
        title="Individual Permissions"
        subtitle={`User ${id}`}
        actions={
          <Link className="btn-secondary" to={`/users/${id}`}>
            Back to user
          </Link>
        }
      />

      {message ? <p className="mb-3 text-emerald-400">{message}</p> : null}
      {error ? <p className="mb-3 text-brand-400">{error}</p> : null}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card space-y-4 p-5">
          <h3 className="font-display text-xl">Package Permissions</h3>
          <div className="grid gap-2 text-sm">
            <p>Package: {effective?.package?.name || 'Free / none'}</p>
            <p>Chat: {effective?.package ? (effective.package.chatEnabled ? 'Yes' : 'No') : 'Default'}</p>
            <p>Audio: {effective?.package ? (effective.package.audioCallingEnabled ? 'Yes' : 'No') : 'Default'}</p>
            <p>Video: {effective?.package ? (effective.package.videoCallingEnabled ? 'Yes' : 'No') : 'Default'}</p>
          </div>
          <h3 className="pt-2 font-display text-xl">Effective Now</h3>
          <div className="grid gap-2 text-sm">
            <p>Chat: {effective?.chatEnabled ? 'Enabled' : 'Disabled'}</p>
            <p>Audio: {effective?.audioCallEnabled ? 'Enabled' : 'Disabled'}</p>
            <p>Video: {effective?.videoCallEnabled ? 'Enabled' : 'Disabled'}</p>
            <p>Interest: {effective?.interestEnabled ? 'Enabled' : 'Disabled'}</p>
          </div>
        </div>

        <div className="card space-y-4 p-5">
          <Toggle
            label="Enable individual override"
            checked={permissions.permissionOverrideEnabled}
            onChange={(e) => setField('permissionOverrideEnabled', e.target.checked)}
          />
          <Toggle
            label="Chat"
            checked={permissions.chatEnabled ?? effective?.chatEnabled}
            onChange={(e) => setField('chatEnabled', e.target.checked)}
          />
          <Toggle
            label="Audio call"
            checked={permissions.audioCallEnabled ?? effective?.audioCallEnabled}
            onChange={(e) => setField('audioCallEnabled', e.target.checked)}
          />
          <Toggle
            label="Video call"
            checked={permissions.videoCallEnabled ?? effective?.videoCallEnabled}
            onChange={(e) => setField('videoCallEnabled', e.target.checked)}
          />
          <Toggle
            label="Express interest"
            checked={permissions.interestEnabled ?? effective?.interestEnabled}
            onChange={(e) => setField('interestEnabled', e.target.checked)}
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label">Max audio duration (min)</label>
              <input
                className="input"
                type="number"
                value={permissions.customAudioDurationLimit ?? ''}
                onChange={(e) =>
                  setField('customAudioDurationLimit', e.target.value === '' ? null : Number(e.target.value))
                }
              />
            </div>
            <div>
              <label className="label">Max video duration (min)</label>
              <input
                className="input"
                type="number"
                value={permissions.customVideoDurationLimit ?? ''}
                onChange={(e) =>
                  setField('customVideoDurationLimit', e.target.value === '' ? null : Number(e.target.value))
                }
              />
            </div>
            <div>
              <label className="label">Daily call limit</label>
              <input
                className="input"
                type="number"
                value={permissions.customDailyCallLimit ?? ''}
                onChange={(e) =>
                  setField('customDailyCallLimit', e.target.value === '' ? null : Number(e.target.value))
                }
              />
            </div>
            <div>
              <label className="label">Monthly call limit</label>
              <input
                className="input"
                type="number"
                value={permissions.customMonthlyCallLimit ?? ''}
                onChange={(e) =>
                  setField('customMonthlyCallLimit', e.target.value === '' ? null : Number(e.target.value))
                }
              />
            </div>
          </div>

          <div>
            <label className="label">Admin remarks</label>
            <textarea
              className="input min-h-24"
              value={permissions.adminRemarks || ''}
              onChange={(e) => setField('adminRemarks', e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button className="btn-primary" disabled={saving} onClick={save}>
              {saving ? 'Saving...' : 'Save changes'}
            </button>
            <button className="btn-secondary" disabled={saving} onClick={reset}>
              Reset to package permissions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
