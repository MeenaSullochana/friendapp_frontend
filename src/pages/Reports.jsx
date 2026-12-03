import { useEffect, useState } from 'react';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/admin/reports');
    setReports(data.data.reports || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const resolve = async (id, status) => {
    await api.put(`/admin/reports/${id}`, {
      status,
      resolutionNote: status === 'resolved' ? 'Resolved by admin' : 'Dismissed by admin',
    });
    setMessage(`Report marked as ${status}`);
    load();
  };

  return (
    <div>
      <PageHeader title="Reports & Complaints" subtitle="Review reported users, messages and complaints" />
      {message ? <p className="mb-3 text-emerald-400">{message}</p> : null}
      {loading ? <Spinner /> : null}
      {!loading && !reports.length ? <EmptyState title="No reports" /> : null}
      <div className="space-y-3">
        {reports.map((r) => (
          <div key={r._id} className="card p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold capitalize">
                  {r.type} · {r.status}
                </p>
                <p className="text-sm text-white/80">{r.reason}</p>
                <p className="text-xs text-white/70">
                  By {r.reporter?.fullName} against {r.reportedUser?.fullName || 'N/A'}
                </p>
              </div>
              <div className="flex gap-2">
                <button className="btn-primary" onClick={() => resolve(r._id, 'resolved')}>
                  Resolve
                </button>
                <button className="btn-secondary" onClick={() => resolve(r._id, 'dismissed')}>
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
