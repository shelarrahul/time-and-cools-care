import { useState, useEffect } from 'react';
import { Search, Filter, ChevronDown, FileText, Edit2, Trash2 } from 'lucide-react';
import { DB, subscribeDB, DBBooking } from '../../store/database';

interface Props { onNavigate?: (p: string) => void; }

export default function AdminBookings({ onNavigate: _onNavigate }: Props) {
  const [filter, setFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<DBBooking['status']>('Pending');
  const [techId, setTechId] = useState('');
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsub = subscribeDB(() => setTick(t => t + 1));
    return () => { unsub(); };
  }, []);

  const statuses = ['All', 'Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'];
  const allBookings = DB.bookings.all();
  const allTechs = DB.technicians.all();

  const filtered = allBookings.filter(b => {
    const matchStatus = filter === 'All' || b.status === filter;
    const q = search.toLowerCase();
    const matchSearch = !q || b.userName.toLowerCase().includes(q) || b.serviceName.toLowerCase().includes(q) || b.id.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const handleUpdateStatus = (id: string) => {
    const tech = allTechs.find(t => t.id === techId);
    DB.bookings.update(id, {
      status: newStatus,
      technicianId: techId || undefined,
      technicianName: tech?.name,
      updatedAt: new Date().toISOString().split('T')[0],
    });
    setEditId(null);
    setTechId('');
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this booking?')) {
      DB.bookings.delete(id);
    }
  };

  const statusColor: Record<string, string> = {
    Pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    Confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
    'In Progress': 'bg-purple-100 text-purple-700 border-purple-200',
    Completed: 'bg-green-100 text-green-700 border-green-200',
    Cancelled: 'bg-red-100 text-red-700 border-red-200',
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Manage Bookings</h1>
          <p className="text-gray-500 text-sm mt-1">View, update and manage all customer bookings — {allBookings.length} total.</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex flex-wrap gap-3">
            <div className="flex-1 min-w-64 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, service, ID..." className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <div className="flex gap-1.5 flex-wrap">
                {statuses.map(s => (
                  <button key={s} onClick={() => setFilter(s)} className={`px-3 py-2 text-xs rounded-lg font-medium transition-colors border ${filter === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200 hover:bg-blue-50'}`}>{s}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Booking ID</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Customer</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Service</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Date & Time</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Technician</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Amount</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.length === 0 ? (
                  <tr><td colSpan={8} className="text-center py-12 text-gray-400">No bookings found.</td></tr>
                ) : filtered.map(b => (
                  <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-gray-500">{b.id}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{b.userName}</div>
                      <div className="text-xs text-gray-400">{b.userPhone}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-800">{b.serviceName}</div>
                      <div className="text-xs text-gray-400">{b.type}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{b.date}<br />{b.time}</td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{b.technicianName || <span className="text-orange-500">Unassigned</span>}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900">₹{b.finalAmount.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium border ${statusColor[b.status] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>{b.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button onClick={() => { setEditId(b.id); setNewStatus(b.status); setTechId(b.technicianId || ''); }} className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors" title="Update Status">
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleDelete(b.id)} className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors" title="Delete">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors" title="Invoice">
                          <FileText className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Edit Modal */}
        {editId && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Edit2 className="w-4 h-4 text-blue-600" /> Update Booking</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">New Status</label>
                  <div className="relative">
                    <select value={newStatus} onChange={e => setNewStatus(e.target.value as DBBooking['status'])} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none">
                      {['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Assign Technician</label>
                  <div className="relative">
                    <select value={techId} onChange={e => setTechId(e.target.value)} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none">
                      <option value="">-- Select Technician --</option>
                      {allTechs.filter(t => t.status !== 'Off Duty').map(t => (
                        <option key={t.id} value={t.id}>{t.name} ({t.status})</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => handleUpdateStatus(editId)} className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors">Update</button>
                <button onClick={() => setEditId(null)} className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition-colors">Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
