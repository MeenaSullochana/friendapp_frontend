import { useEffect, useState } from 'react';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

function toCsv(rows) {
  const header = [
    'Call ID',
    'Caller',
    'Receiver',
    'Type',
    'Status',
    'Start',
    'End',
    'Duration',
    'Package',
    'Credits',
  ];
  const lines = rows.map((c) =>
    [
      c._id,
      c.caller?.fullName || '',
      c.receiver?.fullName || '',
      c.callType,
      c.status,
      c.startedAt || c.initiatedAt || '',
      c.endedAt || '',
      c.durationSeconds || 0,
      c.packageAtCall?.name || '',
      c.creditsCharged || 0,
    ]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(',')
  );
  return [header.join(','), ...lines].join('\n');
}

export default function Calls({ callType }) {
  const [calls, setCalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/calls', {
        params: {
          callType,
          q: q || undefined,
          from: from || undefined,
          to: to || undefined,
          status: status || undefined,
          limit: 100,
        },
      });
      setCalls(data.data.calls || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load calls');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [callType]);

  const exportCsv = () => {
    const blob = new Blob([toCsv(calls)], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${callType.toLowerCase()}-calls.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <PageHeader
        title={callType === 'AUDIO' ? 'Audio Calls' : 'Video Calls'}
        subtitle="Search, filter and export call history"
        actions={
          <button className="btn-secondary" onClick={exportCsv} disabled={!calls.length}>
            Export CSV
          </button>
        }
      />

      <div className="card mb-4 grid gap-3 p-4 md:grid-cols-5">
        <input className="input" placeholder="Search caller/receiver" value={q} onChange={(e) => setQ(e.target.value)} />
        <input className="input" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
        <input className="input" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {['INITIATED', 'RINGING', 'ONGOING', 'COMPLETED', 'REJECTED', 'MISSED', 'CANCELLED', 'FAILED'].map(
            (s) => (
              <option key={s} value={s}>
                {s}
              </option>
            )
          )}
        </select>
        <button className="btn-primary" onClick={load}>
          Apply filters
        </button>
      </div>

      {loading ? <Spinner /> : null}
      {error ? <p className="text-brand-400">{error}</p> : null}
      {!loading && !calls.length ? <EmptyState title="No calls found" /> : null}

      {!loading && calls.length ? (
        <div className="card overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-night-800/50 text-white/70">
              <tr>
                <th className="px-4 py-3">Call ID</th>
                <th className="px-4 py-3">Caller</th>
                <th className="px-4 py-3">Receiver</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Start</th>
                <th className="px-4 py-3">End</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Package</th>
                <th className="px-4 py-3">Credits</th>
              </tr>
            </thead>
            <tbody>
              {calls.map((c) => (
                <tr key={c._id} className="border-t border-white/5">
                  <td className="px-4 py-3 text-xs">{c._id}</td>
                  <td className="px-4 py-3">{c.caller?.fullName}</td>
                  <td className="px-4 py-3">{c.receiver?.fullName}</td>
                  <td className="px-4 py-3">{c.status}</td>
                  <td className="px-4 py-3">
                    {c.startedAt || c.initiatedAt
                      ? new Date(c.startedAt || c.initiatedAt).toLocaleString()
                      : '-'}
                  </td>
                  <td className="px-4 py-3">{c.endedAt ? new Date(c.endedAt).toLocaleString() : '-'}</td>
                  <td className="px-4 py-3">{c.durationSeconds || 0}s</td>
                  <td className="px-4 py-3">{c.packageAtCall?.name || '-'}</td>
                  <td className="px-4 py-3">{c.creditsCharged || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
