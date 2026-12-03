import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';

export default function Roles() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset } = useForm();

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/admin/roles');
    setRoles(data.data.roles || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (values) => {
    await api.post('/admin/roles', {
      name: values.name,
      description: values.description,
      permissions: values.permissions
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean),
    });
    reset();
    load();
  };

  return (
    <div>
      <PageHeader title="Roles & Permissions" subtitle="Configure admin role-based access" />
      <form className="card mb-4 space-y-3 p-4" onSubmit={handleSubmit(onSubmit)}>
        <input className="input" placeholder="Role name" {...register('name', { required: true })} />
        <input className="input" placeholder="Description" {...register('description')} />
        <input
          className="input"
          placeholder="Permissions comma-separated (e.g. users.read,calls.read,*)"
          {...register('permissions', { required: true })}
        />
        <button className="btn-primary" type="submit">
          Create Role
        </button>
      </form>
      {loading ? <Spinner /> : null}
      <div className="space-y-3">
        {roles.map((role) => (
          <div key={role._id} className="card p-4">
            <p className="font-semibold">{role.name}</p>
            <p className="text-sm text-white/70">{role.description}</p>
            <p className="mt-2 text-xs">{(role.permissions || []).join(', ')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
