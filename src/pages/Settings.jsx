import { useEffect, useState } from 'react';
import api from '../services/api';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';

export default function Settings() {
  const [settings, setSettings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/admin/settings');
    setSettings(data.data.settings || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (setting) => {
    await api.put(`/admin/settings/${setting.key}`, {
      value: setting.value,
      description: setting.description,
      group: setting.group,
    });
    setMessage(`Saved ${setting.key}`);
    load();
  };

  const updateLocal = (key, raw) => {
    setSettings((prev) =>
      prev.map((s) => {
        if (s.key !== key) return s;
        let value = raw;
        if (typeof s.value === 'boolean') value = raw === 'true';
        else if (typeof s.value === 'object') {
          try {
            value = JSON.parse(raw);
          } catch {
            value = raw;
          }
        }
        return { ...s, value };
      })
    );
  };

  return (
    <div>
      <PageHeader title="Settings" subtitle="System policies and configuration" />
      {message ? <p className="mb-3 text-emerald-400">{message}</p> : null}
      {loading ? <Spinner /> : null}
      <div className="space-y-3">
        {settings.map((s) => (
          <div key={s.key} className="card p-4">
            <p className="font-semibold">{s.key}</p>
            <p className="text-xs text-white/70">{s.description}</p>
            {typeof s.value === 'boolean' ? (
              <select
                className="input mt-3 max-w-xs"
                value={String(s.value)}
                onChange={(e) => updateLocal(s.key, e.target.value)}
              >
                <option value="true">true</option>
                <option value="false">false</option>
              </select>
            ) : (
              <textarea
                className="input mt-3"
                value={typeof s.value === 'object' ? JSON.stringify(s.value, null, 2) : s.value}
                onChange={(e) => updateLocal(s.key, e.target.value)}
              />
            )}
            <button className="btn-primary mt-3" onClick={() => save(s)}>
              Save
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
