import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';

export default function Admins() {
  const [admins, setAdmins] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset } = useForm();

  const load = async () => {
    setLoading(true);
    const [a, r] = await Promise.all([api.get('/admin/admins'), api.get('/admin/roles')]);
    setAdmins(a.data.data.admins || []);
    setRoles(r.data.data.roles || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (values) => {
    await api.post('/admin/admins', values);
    reset();
    load();
  };

  return (
    <div>
      <PageHeader title="Admin Users" subtitle="Manage admin accounts" />
      <form className="card mb-4 grid gap-3 p-4 md:grid-cols-4" onSubmit={handleSubmit(onSubmit)}>
        <input className="input" placeholder="Name" {...register('name', { required: true })} />
        <input className="input" placeholder="Email" type="email" {...register('email', { required: true })} />
        <input className="input" placeholder="Password" type="password" {...register('password', { required: true })} />
        <select className="input" {...register('role')}>
          <option value="">Role</option>
          {roles.map((role) => (
            <option key={role._id} value={role._id}>
              {role.name}
            </option>
          ))}
        </select>
        <button className="btn-primary md:col-span-4" type="submit">
          Create Admin
        </button>
      </form>
      {loading ? <Spinner /> : null}
      <div className="space-y-3">
        {admins.map((a) => (
          <div key={a._id} className="card flex justify-between p-4 text-sm">
            <div>
              <p className="font-semibold">{a.name}</p>
              <p className="text-white/70">{a.email}</p>
            </div>
            <p>{a.isSuperAdmin ? 'Super Admin' : a.role?.name || 'No role'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
