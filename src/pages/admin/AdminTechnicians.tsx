import { useState, useEffect } from 'react';
import { DB, genId, subscribeDB } from '../../store/database';
import type { DBTechnician } from '../../store/database';

export default function AdminTechnicians() {
  const [, setTick] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', specialization: '', city: 'Mumbai', skills: '' });

  useEffect(() => {
    const unsub = subscribeDB(() => setTick(t => t + 1));
    return () => { unsub(); };
  }, []);

  const technicians = DB.technicians.all();

  const statusColor: Record<DBTechnician['status'], string> = {
    Available: 'bg-green-100 text-green-700',
    Busy: 'bg-yellow-100 text-yellow-700',
    'Off Duty': 'bg-gray-100 text-gray-500',
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const skillsArr = form.skills.split(',').map(s => s.trim()).filter(Boolean);
    if (editId) {
      DB.technicians.update(editId, { ...form, skills: skillsArr });
    } else {
      DB.technicians.insert({
        id: genId('t'), name: form.name, phone: form.phone, email: form.email,
        specialization: form.specialization, status: 'Available', rating: 4.5,
        completedJobs: 0, city: form.city, joinedDate: new Date().toISOString().split('T')[0],
        isActive: true, skills: skillsArr,
      });
    }
    setShowForm(false);
    setEditId(null);
    setForm({ name: '', phone: '', email: '', specialization: '', city: 'Mumbai', skills: '' });
  }

  function handleEdit(t: DBTechnician) {
    setEditId(t.id);
    setForm({ name: t.name, phone: t.phone, email: t.email, specialization: t.specialization, city: t.city, skills: t.skills.join(', ') });
    setShowForm(true);
  }

  function toggleStatus(t: DBTechnician) {
    const statuses: DBTechnician['status'][] = ['Available', 'Busy', 'Off Duty'];
    const next = statuses[(statuses.indexOf(t.status) + 1) % statuses.length];
    DB.technicians.update(t.id, { status: next });
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">👨‍🔧 Technician Management</h1>
            <p className="text-gray-500 text-sm mt-1">{technicians.length} technicians registered</p>
          </div>
          <button onClick={() => { setShowForm(true); setEditId(null); setForm({ name: '', phone: '', email: '', specialization: '', city: 'Mumbai', skills: '' }); }}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2">
            ➕ Add Technician
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total', value: technicians.length, bg: 'bg-blue-50 text-blue-700' },
            { label: 'Available', value: technicians.filter(t => t.status === 'Available').length, bg: 'bg-green-50 text-green-700' },
            { label: 'Busy', value: technicians.filter(t => t.status === 'Busy').length, bg: 'bg-yellow-50 text-yellow-700' },
            { label: 'Off Duty', value: technicians.filter(t => t.status === 'Off Duty').length, bg: 'bg-gray-50 text-gray-600' },
          ].map(s => (
            <div key={s.label} className={`${s.bg} rounded-2xl p-5 border border-opacity-20`}>
              <div className="text-3xl font-bold">{s.value}</div>
              <div className="text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
          {technicians.map(t => (
            <div key={t.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {t.name.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{t.name}</h3>
                    <div className="text-xs text-gray-500 mt-0.5">🔧 {t.specialization}</div>
                    <div className="text-xs text-gray-400">📍 {t.city}</div>
                  </div>
                </div>
                <button onClick={() => toggleStatus(t)} className={`text-xs px-2.5 py-1 rounded-full font-semibold cursor-pointer ${statusColor[t.status]}`}>
                  {t.status}
                </button>
              </div>

              <div className="flex gap-2 mb-4 flex-wrap">
                {t.skills.map(sk => (
                  <span key={sk} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{sk}</span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <div className="font-bold text-gray-900">{t.completedJobs}</div>
                  <div className="text-xs text-gray-500">Jobs Done</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <div className="font-bold text-yellow-600">⭐ {t.rating}</div>
                  <div className="text-xs text-gray-500">Rating</div>
                </div>
              </div>

              <div className="space-y-1.5 text-sm text-gray-600 mb-4">
                <div>📞 {t.phone}</div>
                <div>✉️ {t.email}</div>
                <div className="text-xs text-gray-400">Joined: {t.joinedDate}</div>
              </div>

              <div className="flex gap-2">
                <button onClick={() => handleEdit(t)} className="flex-1 border border-blue-200 text-blue-600 py-2 rounded-xl text-sm font-semibold hover:bg-blue-50 transition-colors">
                  ✏️ Edit
                </button>
                <button onClick={() => DB.technicians.delete(t.id)} className="flex-1 border border-red-200 text-red-600 py-2 rounded-xl text-sm font-semibold hover:bg-red-50 transition-colors">
                  🗑️ Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-xs text-gray-400 mt-4 text-center">
          Data stored in localStorage · Table: <span className="font-mono">tcc_db_technicians</span>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold text-gray-900">{editId ? 'Edit Technician' : 'Add Technician'}</h3>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { label: 'Full Name', key: 'name', placeholder: 'Ravi Patel' },
                { label: 'Phone', key: 'phone', placeholder: '+91 9XXXXXXXXX' },
                { label: 'Email', key: 'email', placeholder: 'tech@timeandcools.com' },
                { label: 'Specialization', key: 'specialization', placeholder: 'Installation & Repair' },
                { label: 'City', key: 'city', placeholder: 'Mumbai' },
                { label: 'Skills (comma separated)', key: 'skills', placeholder: 'Split AC, Window AC, Gas Refill' },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                  <input
                    type="text" placeholder={f.placeholder} required
                    value={form[f.key as keyof typeof form]}
                    onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 border border-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50">Cancel</button>
                <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700">{editId ? 'Update' : 'Add'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
