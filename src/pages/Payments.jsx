import { useEffect, useState } from 'react';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await api.get('/admin/payments');
      setPayments(data.data.payments || []);
      setLoading(false);
    })();
  }, []);

  return (
    <div>
      <PageHeader title="Payments" subtitle="Razorpay orders and verification status" />
      {loading ? <Spinner /> : null}
      {!loading && !payments.length ? <EmptyState title="No payments yet" /> : null}
      {!loading && payments.length ? (
        <div className="card overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-night-800/50 text-white/70">
              <tr>
                <th className="px-4 py-3 text-left">User</th>
                <th className="px-4 py-3 text-left">Package</th>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Order ID</th>
                <th className="px-4 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id} className="border-t border-white/5">
                  <td className="px-4 py-3">{p.user?.fullName || p.user?.email}</td>
                  <td className="px-4 py-3">{p.package?.name || p.purpose}</td>
                  <td className="px-4 py-3">₹{p.amount}</td>
                  <td className="px-4 py-3 capitalize">{p.status}</td>
                  <td className="px-4 py-3 text-xs">{p.razorpayOrderId}</td>
                  <td className="px-4 py-3">{new Date(p.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
