import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Heart, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const { register, handleSubmit } = useForm({
    defaultValues: { email: 'admin@friendapp.com', password: 'Admin@12345' },
  });

  const onSubmit = async (values) => {
    setError('');
    try {
      await login(values.email, values.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0 bg-app-radial" />
      <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-night-500/40 blur-3xl" />

      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-night-700/60 p-8 shadow-soft backdrop-blur-xl">
        <div className="mb-2 flex items-center gap-2 text-brand-400">
          <Sparkles size={18} />
          <span className="text-xs font-semibold uppercase tracking-[0.2em]">Admin</span>
        </div>
        <p className="font-display text-4xl text-white">FriendApp</p>
        <p className="mt-2 flex items-center gap-2 text-sm text-white/80">
          <Heart size={14} className="text-brand-500" />
          Sign in to the admin control center
        </p>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" {...register('email', { required: true })} />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" {...register('password', { required: true })} />
          </div>
          {error ? <p className="text-sm text-brand-400">{error}</p> : null}
          <button className="btn-primary w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}
