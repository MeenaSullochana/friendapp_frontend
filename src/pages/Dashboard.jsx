import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import Spinner from '../components/ui/Spinner';

const tick = { fontSize: 12, fill: '#9b8ec4' };
const tooltipStyle = {
  background: '#15102e',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 12,
  color: '#f8f5ff',
};

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/admin/dashboard');
        setData(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p className="text-[#ff6b8a]">{error}</p>;

  const { stats, charts } = data;

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Live platform health and monetization overview" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Users" value={stats.totalUsers} />
        <StatCard label="Active Users" value={stats.activeUsers} />
        <StatCard label="Verified Users" value={stats.verifiedUsers} />
        <StatCard label="Pending Verification" value={stats.pendingVerification} />
        <StatCard label="Interests" value={stats.totalInterests} hint={`${stats.acceptedInterests} accepted`} />
        <StatCard label="Friendships" value={stats.totalFriendships} />
        <StatCard label="Audio Calls" value={stats.totalAudioCalls} />
        <StatCard label="Video Calls" value={stats.totalVideoCalls} />
        <StatCard
          label="Call Duration"
          value={`${Math.round((stats.totalCallDuration || 0) / 60)} min`}
        />
        <StatCard label="Active Subscriptions" value={stats.activeSubscriptions} />
        <StatCard label="Subscription Revenue" value={`₹${stats.subscriptionRevenue || 0}`} />
        <StatCard label="Wallet Transactions" value={stats.walletTransactions} />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <div className="card p-5">
          <h3 className="mb-4 font-display text-xl text-white">Daily Registrations</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charts.dailyRegistrations}>
                <defs>
                  <linearGradient id="reg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff2d55" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#ff2d55" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="_id" tick={tick} />
                <YAxis allowDecimals={false} tick={tick} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="count" stroke="#ff2d55" fill="url(#reg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="mb-4 font-display text-xl text-white">Subscription Revenue</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.revenueByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="_id" tick={tick} />
                <YAxis tick={tick} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="total" fill="#e91e63" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="mb-4 font-display text-xl text-white">Monthly Registrations</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.monthlyRegistrations}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="_id" tick={tick} />
                <YAxis allowDecimals={false} tick={tick} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ color: '#c4b5e0' }} />
                <Bar dataKey="count" name="Users" fill="#9b5cff" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="mb-4 font-display text-xl text-white">Package-wise Subscribers</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={(charts.packageWise || []).map((p) => ({
                  name: p.package?.name || 'Unknown',
                  count: p.count,
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="name" tick={tick} />
                <YAxis allowDecimals={false} tick={tick} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" fill="#ff6b8a" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
