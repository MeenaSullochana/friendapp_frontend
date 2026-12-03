import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

const emptyForm = {
  name: '',
  description: '',
  price: 0,
  validityDays: 30,
  interestLimitPerDay: 5,
  chatEnabled: true,
  audioCallingEnabled: false,
  videoCallingEnabled: false,
  audioCallDurationLimit: 0,
  videoCallDurationLimit: 0,
  dailyCallLimit: 0,
  monthlyCallLimit: 0,
  priorityProfileVisibility: false,
  isActive: true,
};

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { register, handleSubmit, reset } = useForm({ defaultValues: emptyForm });

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/packages');
      setPackages(data.data.packages || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load packages');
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
    const payload = {
      ...values,
      price: Number(values.price),
      validityDays: Number(values.validityDays),
      interestLimitPerDay: Number(values.interestLimitPerDay),
      audioCallDurationLimit: Number(values.audioCallDurationLimit),
      videoCallDurationLimit: Number(values.videoCallDurationLimit),
      dailyCallLimit: Number(values.dailyCallLimit),
      monthlyCallLimit: Number(values.monthlyCallLimit),
    };
    try {
      if (editing) await api.put(`/packages/${editing}`, payload);
      else await api.post('/packages', payload);
      setMessage(editing ? 'Package updated' : 'Package created');
      setEditing(null);
      reset(emptyForm);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    }
  };

  const editPackage = (pkg) => {
    setEditing(pkg._id);
    reset(pkg);
  };

  const removePackage = async (id) => {
    if (!window.confirm('Delete this package?')) return;
    try {
      await api.delete(`/packages/${id}`);
      setMessage('Package deleted');
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div>
      <PageHeader title="Subscription Packages" subtitle="Create and configure monetization tiers" />
      {message ? <p className="mb-3 text-emerald-400">{message}</p> : null}
      {error ? <p className="mb-3 text-brand-400">{error}</p> : null}

      <div className="grid gap-4 xl:grid-cols-2">
        <form className="card space-y-3 p-5" onSubmit={handleSubmit(onSubmit)}>
          <h3 className="font-display text-xl">{editing ? 'Edit Package' : 'Create Package'}</h3>
          <input className="input" placeholder="Name" {...register('name', { required: true })} />
          <textarea className="input" placeholder="Description" {...register('description')} />
          <div className="grid gap-3 sm:grid-cols-2">
            <input className="input" type="number" placeholder="Price" {...register('price')} />
            <input className="input" type="number" placeholder="Validity days" {...register('validityDays')} />
            <input className="input" type="number" placeholder="Interest/day" {...register('interestLimitPerDay')} />
            <input className="input" type="number" placeholder="Audio mins" {...register('audioCallDurationLimit')} />
            <input className="input" type="number" placeholder="Video mins" {...register('videoCallDurationLimit')} />
            <input className="input" type="number" placeholder="Daily calls" {...register('dailyCallLimit')} />
            <input className="input" type="number" placeholder="Monthly calls" {...register('monthlyCallLimit')} />
          </div>
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            {[
              'chatEnabled',
              'audioCallingEnabled',
              'videoCallingEnabled',
              'priorityProfileVisibility',
              'isActive',
            ].map((field) => (
              <label key={field} className="flex items-center gap-2">
                <input type="checkbox" {...register(field)} />
                {field}
              </label>
            ))}
          </div>
          <div className="flex gap-2">
            <button className="btn-primary" type="submit">
              {editing ? 'Update' : 'Create'}
            </button>
            {editing ? (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setEditing(null);
                  reset(emptyForm);
                }}
              >
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        <div className="space-y-3">
          {loading ? <Spinner /> : null}
          {!loading && !packages.length ? <EmptyState title="No packages" /> : null}
          {packages.map((pkg) => (
            <div key={pkg._id} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-display text-xl">{pkg.name}</h4>
                  <p className="text-sm text-white/70">{pkg.description}</p>
                  <p className="mt-2 text-sm">
                    ₹{pkg.price} · {pkg.validityDays} days · Interest {pkg.interestLimitPerDay}/day
                  </p>
                  <p className="text-xs text-white/70">
                    Chat {pkg.chatEnabled ? 'on' : 'off'} · Audio {pkg.audioCallingEnabled ? 'on' : 'off'} · Video{' '}
                    {pkg.videoCallingEnabled ? 'on' : 'off'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="btn-secondary" onClick={() => editPackage(pkg)}>
                    Edit
                  </button>
                  <button className="btn-danger" onClick={() => removePackage(pkg._id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
