import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const { register, handleSubmit, reset } = useForm();

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/admin/notifications');
    setNotifications(data.data.notifications || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (values) => {
    await api.post('/admin/notifications', values);
    setMessage('Notification sent');
    reset();
    load();
  };

  return (
    <div>
      <PageHeader title="Notifications" subtitle="Send targeted in-app and push notifications" />
      {message ? <p className="mb-3 text-emerald-400">{message}</p> : null}
      <form className="card mb-4 grid gap-3 p-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
        <input className="input" placeholder="User ID" {...register('userId', { required: true })} />
        <input className="input" placeholder="Type" defaultValue="admin" {...register('type')} />
        <input className="input md:col-span-2" placeholder="Title" {...register('title', { required: true })} />
        <textarea className="input md:col-span-2" placeholder="Body" {...register('body', { required: true })} />
        <button className="btn-primary" type="submit">
          Send
        </button>
      </form>
      {loading ? <Spinner /> : null}
      {!loading && !notifications.length ? <EmptyState title="No notifications" /> : null}
      <div className="space-y-3">
        {notifications.map((n) => (
          <div key={n._id} className="card p-4 text-sm">
            <p className="font-semibold">{n.title}</p>
            <p className="text-white/80">{n.body}</p>
            <p className="text-xs text-white/70">
              To {n.user?.fullName || n.user?.email} · {new Date(n.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
