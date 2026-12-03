import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

export default function Wallet() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { userId: '', amount: 100, description: '', action: 'credit' },
  });

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/wallet/transactions', { params: { limit: 50 } });
      setTransactions(data.data.transactions || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (values) => {
    setMessage('');
    setError('');
    try {
      const endpoint = values.action === 'debit' ? '/admin/wallet/debit' : '/admin/wallet/credit';
      await api.post(endpoint, {
        userId: values.userId,
        amount: Number(values.amount),
        description: values.description,
      });
      setMessage(`Wallet ${values.action} successful`);
      reset({ ...values, amount: 100, description: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Wallet action failed');
    }
  };

  return (
    <div>
      <PageHeader title="Wallet Management" subtitle="Credit, debit and audit wallet ledger" />
      {message ? <p className="mb-3 text-emerald-400">{message}</p> : null}
      {error ? <p className="mb-3 text-brand-400">{error}</p> : null}

      <form className="card mb-4 grid gap-3 p-4 md:grid-cols-5" onSubmit={handleSubmit(onSubmit)}>
        <input className="input md:col-span-2" placeholder="User ID" {...register('userId', { required: true })} />
        <input className="input" type="number" placeholder="Amount" {...register('amount', { required: true })} />
        <select className="input" {...register('action')}>
          <option value="credit">Credit</option>
          <option value="debit">Debit</option>
        </select>
        <button className="btn-primary" type="submit">
          Submit
        </button>
        <input className="input md:col-span-5" placeholder="Description" {...register('description')} />
      </form>

      {loading ? <Spinner /> : null}
      {!loading && !transactions.length ? <EmptyState title="No wallet transactions" /> : null}
      {!loading && transactions.length ? (
        <div className="card overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-night-800/50 text-white/70">
              <tr>
                <th className="px-4 py-3 text-left">Reference</th>
                <th className="px-4 py-3 text-left">User</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Balance After</th>
                <th className="px-4 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t._id} className="border-t border-white/5">
                  <td className="px-4 py-3 text-xs">{t.reference}</td>
                  <td className="px-4 py-3 text-xs">{t.user}</td>
                  <td className="px-4 py-3 capitalize">{t.type}</td>
                  <td className="px-4 py-3">{t.category}</td>
                  <td className="px-4 py-3">₹{t.amount}</td>
                  <td className="px-4 py-3">₹{t.balanceAfter}</td>
                  <td className="px-4 py-3">{new Date(t.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
