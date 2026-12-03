import { useEffect, useState } from 'react';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

export default function ChatManagement() {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/admin/conversations');
        setConversations(data.data.conversations || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load conversations');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <PageHeader
        title="Chat Management"
        subtitle="Conversation metadata only. Message content access is audited."
      />
      {loading ? <Spinner /> : null}
      {error ? <p className="text-brand-400">{error}</p> : null}
      {!loading && !conversations.length ? <EmptyState title="No conversations" /> : null}
      {!loading && conversations.length ? (
        <div className="card overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-night-800/50 text-white/70">
              <tr>
                <th className="px-4 py-3">Participants</th>
                <th className="px-4 py-3">Messages</th>
                <th className="px-4 py-3">Report status</th>
                <th className="px-4 py-3">Updated</th>
              </tr>
            </thead>
            <tbody>
              {conversations.map((c) => (
                <tr key={c._id} className="border-t border-white/5">
                  <td className="px-4 py-3">
                    {(c.participants || []).map((p) => p.fullName || p.email).join(' · ')}
                  </td>
                  <td className="px-4 py-3">{c.messageCount}</td>
                  <td className="px-4 py-3">{c.reportStatus}</td>
                  <td className="px-4 py-3">{new Date(c.updatedAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
