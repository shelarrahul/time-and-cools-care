import { useState, useEffect } from 'react';
import { DB, genId, subscribeDB } from '../../store/database';
import type { DBService } from '../../store/database';

const CATEGORIES: DBService['category'][] = ['Installation', 'Repair', 'Gas', 'Cleaning', 'Maintenance', 'Other'];
const ICONS = ['🔧', '⚙️', '❄️', '🧹', '🛠️', '📦', '🌡️', '💡', '🔩', '⭐'];

type FormData = { name: string; description: string; price: number; duration: string; category: DBService['category']; icon: string; popular: boolean; };
const emptyForm: FormData = { name: '', description: '', price: 0, duration: '', category: 'Repair', icon: '🔧', popular: false };

export default function AdminServices() {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [search, setSearch] = useState('');
  const [, setTick] = useState(0);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const unsub = subscribeDB(() => setTick(t => t + 1));
    return () => { unsub(); };
  }, []);

  const services = DB.services.all();
  const filtered = services.filter(s =>
    !search || s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm(emptyForm); setEditId(null); setShowForm(true); };
  const openEdit = (s: DBService) => {
    setForm({ name: s.name, description: s.description, price: s.price, duration: s.duration, category: s.category, icon: s.icon, popular: s.popular });
    setEditId(s.id);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      DB.services.update(editId, { ...form });
      setMsg('✅ Service updated successfully!');
    } else {
      DB.services.insert({ id: genId('s'), isActive: true, createdAt: new Date().toISOString().split('T')[0], ...form });
      setMsg('✅ Service added successfully!');
    }
    setShowForm(false);
    setTimeout(() => setMsg(''), 3000);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this service?')) {
      DB.services.delete(id);
      setMsg('🗑️ Service deleted.');
      setTimeout(() => setMsg(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">🔧 Manage Services</h1>
            <p className="text-gray-500 text-sm mt-1">{services.length} services in catalog</p>
          </div>
          <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm">
            ➕ Add Service
          </button>
        </div>

        {msg && <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm">{msg}</div>}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search services..."
            className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(s => (
            <div key={s.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{s.icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">{s.name}</h3>
                    <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{s.category}</span>
                    {s.popular && <span className="ml-1 text-xs text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">Popular</span>}
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(s)} className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">✏️</button>
                  <button onClick={() => handleDelete(s.id)} className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">🗑️</button>
                </div>
              </div>
              <p className="text-gray-500 text-xs mb-3 leading-relaxed">{s.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-blue-700">₹{s.price.toLocaleString('en-IN')}</span>
                <span className="text-gray-400 text-xs">⏱ {s.duration}</span>
              </div>
              <div className="text-xs text-gray-300 mt-2">ID: {s.id}</div>
            </div>
          ))}
        </div>

        <div className="text-xs text-gray-400 mt-4 text-center">
          Data stored in localStorage · Table: <span className="font-mono">tcc_db_services</span>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
              <h3 className="font-bold text-gray-900 mb-5 text-lg">{editId ? 'Edit Service' : 'Add New Service'}</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Service Name *</label>
                  <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. AC Deep Cleaning" className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Description *</label>
                  <textarea required rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Service description..." className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (₹) *</label>
                    <input required type="number" min="0" value={form.price} onChange={e => setForm({ ...form, price: +e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Duration *</label>
                    <input required value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} placeholder="e.g. 2 hrs" className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value as DBService['category'] })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Icon</label>
                  <div className="flex flex-wrap gap-2">
                    {ICONS.map(ic => (
                      <button type="button" key={ic} onClick={() => setForm({ ...form, icon: ic })} className={`text-2xl p-2 rounded-xl border-2 transition-all ${form.icon === ic ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}>{ic}</button>
                    ))}
                  </div>
                </div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
                  <input type="checkbox" checked={form.popular} onChange={e => setForm({ ...form, popular: e.target.checked })} className="w-4 h-4 text-blue-600 rounded" />
                  Mark as Popular Service
                </label>
                <div className="flex gap-3 pt-2">
                  <button type="submit" className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors">{editId ? 'Update' : 'Add Service'}</button>
                  <button type="button" onClick={() => setShowForm(false)} className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition-colors">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
