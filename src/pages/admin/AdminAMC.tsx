import { useState, useEffect } from 'react';
import { DB, genId, subscribeDB } from '../../store/database';
import type { DBAMCPlan } from '../../store/database';

type FormData = { name: string; duration: string; months: number; price: number; originalPrice: number; features: string[]; servicesIncluded: number; highlight: boolean; };
const emptyForm: FormData = { name: '', duration: '', months: 3, price: 0, originalPrice: 0, features: [], servicesIncluded: 2, highlight: false };

export default function AdminAMC() {
  const [tab, setTab] = useState<'plans' | 'contracts'>('plans');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [featInput, setFeatInput] = useState('');
  const [msg, setMsg] = useState('');
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsub = subscribeDB(() => setTick(t => t + 1));
    return () => { unsub(); };
  }, []);

  const amcPlans = DB.amcPlans.all();
  const amcContracts = DB.amcContracts.all();

  const openAdd = () => { setForm(emptyForm); setFeatInput(''); setEditId(null); setShowForm(true); };
  const openEdit = (p: DBAMCPlan) => {
    setForm({ name: p.name, duration: p.duration, months: p.months, price: p.price, originalPrice: p.originalPrice || 0, features: [...p.features], servicesIncluded: p.servicesIncluded, highlight: p.highlight });
    setFeatInput(''); setEditId(p.id); setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      DB.amcPlans.update(editId, { ...form });
      setMsg('✅ AMC Plan updated!');
    } else {
      DB.amcPlans.insert({ id: genId('amc'), isActive: true, createdAt: new Date().toISOString().split('T')[0], ...form });
      setMsg('✅ AMC Plan added!');
    }
    setShowForm(false);
    setTimeout(() => setMsg(''), 3000);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this AMC plan?')) {
      DB.amcPlans.delete(id);
      setMsg('🗑️ AMC Plan deleted.');
      setTimeout(() => setMsg(''), 3000);
    }
  };

  const addFeature = () => {
    if (featInput.trim()) { setForm(f => ({ ...f, features: [...f.features, featInput.trim()] })); setFeatInput(''); }
  };
  const removeFeature = (i: number) => setForm(f => ({ ...f, features: f.features.filter((_, idx) => idx !== i) }));

  const statusColor: Record<string, string> = {
    Active: 'bg-green-100 text-green-700',
    Expired: 'bg-red-100 text-red-700',
    Cancelled: 'bg-gray-100 text-gray-600',
    Pending: 'bg-yellow-100 text-yellow-700',
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">📋 AMC Management</h1>
            <p className="text-gray-500 text-sm mt-1">Manage plans and customer contracts.</p>
          </div>
          {tab === 'plans' && (
            <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm">
              ➕ Add Plan
            </button>
          )}
        </div>

        {msg && <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm">{msg}</div>}

        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
          <button onClick={() => setTab('plans')} className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${tab === 'plans' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-600 hover:text-gray-800'}`}>
            AMC Plans ({amcPlans.length})
          </button>
          <button onClick={() => setTab('contracts')} className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${tab === 'contracts' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-600 hover:text-gray-800'}`}>
            Contracts ({amcContracts.length})
          </button>
        </div>

        {tab === 'plans' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {amcPlans.map(p => (
              <div key={p.id} className={`bg-white rounded-2xl p-6 shadow-sm border-2 relative transition-all hover:shadow-md ${p.highlight ? 'border-blue-500' : 'border-gray-100'}`}>
                {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">POPULAR</div>}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-sm text-blue-600 font-semibold">{p.duration}</div>
                    <h3 className="font-bold text-gray-900 text-lg">{p.name}</h3>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(p)} className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">✏️</button>
                    <button onClick={() => handleDelete(p.id)} className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">🗑️</button>
                  </div>
                </div>
                {p.originalPrice && p.originalPrice > p.price && (
                  <div className="text-sm text-gray-400 line-through">₹{p.originalPrice.toLocaleString('en-IN')}</div>
                )}
                <div className="text-3xl font-extrabold text-blue-700 mb-2">₹{p.price.toLocaleString('en-IN')}</div>
                <div className="text-sm text-gray-500 mb-3">✅ {p.servicesIncluded} Free Services Included</div>
                <ul className="space-y-2">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-green-500">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <div className="text-xs text-gray-300 mt-3">ID: {p.id}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'contracts' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {['Customer', 'Plan', 'Start', 'End', 'Services Used', 'Next Service', 'Amount', 'Status'].map(h => (
                      <th key={h} className="text-left px-4 py-3 font-semibold text-gray-600 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {amcContracts.map(c => (
                    <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">{c.userName}</div>
                        <div className="text-xs text-gray-400">{c.userPhone}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{c.planName}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{c.startDate}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{c.endDate}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(c.servicesUsed / c.servicesTotal) * 100}%` }} />
                          </div>
                          <span className="text-xs text-gray-500">{c.servicesUsed}/{c.servicesTotal}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-600">{c.nextServiceDate || '—'}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">₹{c.amount.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[c.status]}`}>{c.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="text-xs text-gray-400 mt-4 text-center">
          Data stored in localStorage · Tables: <span className="font-mono">tcc_db_amc_plans</span> · <span className="font-mono">tcc_db_amc_contracts</span>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
              <h3 className="font-bold text-gray-900 mb-5 text-lg">{editId ? 'Edit AMC Plan' : 'Add AMC Plan'}</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Plan Name *</label>
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. 6 Months Plan" className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Duration Label *</label>
                    <input required value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} placeholder="e.g. 6 Months" className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Months *</label>
                    <input required type="number" min="1" value={form.months} onChange={e => setForm({ ...form, months: +e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (₹) *</label>
                    <input required type="number" min="0" value={form.price} onChange={e => setForm({ ...form, price: +e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">MRP (₹)</label>
                    <input type="number" min="0" value={form.originalPrice} onChange={e => setForm({ ...form, originalPrice: +e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Services</label>
                    <input type="number" min="1" value={form.servicesIncluded} onChange={e => setForm({ ...form, servicesIncluded: +e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
                  <input type="checkbox" checked={!!form.highlight} onChange={e => setForm({ ...form, highlight: e.target.checked })} className="w-4 h-4 text-blue-600 rounded" />
                  Mark as Popular / Highlighted
                </label>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Features</label>
                  <div className="flex gap-2 mb-2">
                    <input value={featInput} onChange={e => setFeatInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addFeature(); } }} placeholder="Type a feature and press Enter" className="flex-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <button type="button" onClick={addFeature} className="px-3 py-2.5 bg-blue-600 text-white rounded-xl text-sm hover:bg-blue-700 transition-colors">Add</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {form.features.map((f, i) => (
                      <span key={i} className="bg-blue-50 text-blue-700 text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
                        {f} <button type="button" onClick={() => removeFeature(i)} className="hover:text-red-500 transition-colors">×</button>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="submit" className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors">{editId ? 'Update' : 'Add Plan'}</button>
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
