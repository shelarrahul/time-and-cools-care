import { useState, useEffect } from 'react';
import { DB } from '../../store/database';
import { subscribeDB } from '../../store/database';

export default function AdminCustomers() {
  const [search, setSearch] = useState('');
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsub = subscribeDB(() => setTick(t => t + 1));
    return () => { unsub(); };
  }, []);

  const customers = DB.users.where(u => u.role === 'user');
  const allBookings = DB.bookings.all();

  const filtered = customers.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.phone.includes(search) ||
    u.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">👥 Customers</h1>
            <p className="text-gray-500 text-sm mt-1">{filtered.length} registered customers</p>
          </div>
          <input
            type="text"
            placeholder="🔍 Search by name, email, phone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm w-full sm:w-72 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Customers', value: customers.length, icon: '👥', color: 'blue' },
            { label: 'Active Today', value: customers.filter(u => u.isActive).length, icon: '✅', color: 'green' },
            { label: 'With AMC', value: DB.amcContracts.where(a => a.status === 'Active').length, icon: '📋', color: 'purple' },
            { label: 'New This Month', value: customers.filter(u => u.joinedDate?.startsWith(new Date().toISOString().slice(0,7))).length, icon: '🆕', color: 'cyan' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Customer', 'Contact', 'City', 'Joined', 'Bookings', 'Spent', 'AMC Status', 'Status'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.length === 0 ? (
                  <tr><td colSpan={8} className="px-6 py-12 text-center text-gray-400">No customers found</td></tr>
                ) : filtered.map(customer => {
                  const myBookings = allBookings.filter(b => b.userId === customer.id);
                  const spent = myBookings.filter(b => b.status === 'Completed').reduce((s, b) => s + b.finalAmount, 0);
                  const amc = DB.amcContracts.where(a => a.userId === customer.id && a.status === 'Active')[0];
                  return (
                    <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {customer.avatar}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">{customer.name}</div>
                            <div className="text-xs text-gray-400">{customer.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-gray-700">{customer.email}</div>
                        <div className="text-xs text-gray-400">{customer.phone}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{customer.city || '—'}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{customer.joinedDate}</td>
                      <td className="px-4 py-3">
                        <span className="font-bold text-blue-700">{myBookings.length}</span>
                        <span className="text-gray-400 text-xs ml-1">bookings</span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-green-700">₹{spent.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3">
                        {amc ? (
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">{amc.planName}</span>
                        ) : (
                          <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded-full text-xs">No AMC</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${customer.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                          {customer.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="text-xs text-gray-400 mt-4 text-center">
          Data stored in localStorage · Table: <span className="font-mono">tcc_db_users</span>
        </div>
      </div>
    </div>
  );
}
