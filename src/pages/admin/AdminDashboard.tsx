import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { DB, getAdminStats, getRevenueChartData, subscribeDB } from '../../store/database';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsub = subscribeDB(() => setTick(t => t + 1));
    return () => { unsub(); };
  }, []);

  const stats = getAdminStats();
  const revenueData = getRevenueChartData();
  const recentBookings = DB.bookings.all().slice(-5).reverse();
  const allContracts = DB.amcContracts.all();
  const services = DB.services.all();

  const expiringAMC = allContracts.filter(a => {
    if (a.status !== 'Active') return false;
    const end = new Date(a.endDate);
    const now = new Date();
    const diff = (end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 30;
  });

  const statusColor: Record<string, string> = {
    Pending: 'bg-yellow-100 text-yellow-700',
    Confirmed: 'bg-blue-100 text-blue-700',
    'In Progress': 'bg-purple-100 text-purple-700',
    Completed: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
  };

  const statCards = [
    { label: 'Total Bookings', value: stats.totalBookings, icon: '📅', bg: 'bg-blue-50 text-blue-600', border: 'border-blue-100', trend: '' },
    { label: 'Pending Requests', value: stats.pending, icon: '⏳', bg: 'bg-yellow-50 text-yellow-600', border: 'border-yellow-100', trend: '' },
    { label: 'In Progress', value: stats.inProgress, icon: '🔧', bg: 'bg-purple-50 text-purple-600', border: 'border-purple-100', trend: '' },
    { label: 'Completed', value: stats.completed, icon: '✅', bg: 'bg-green-50 text-green-600', border: 'border-green-100', trend: '' },
    { label: 'Cancelled', value: stats.cancelled, icon: '❌', bg: 'bg-red-50 text-red-600', border: 'border-red-100', trend: '' },
    { label: 'Active AMC', value: stats.activeAMC, icon: '📋', bg: 'bg-indigo-50 text-indigo-600', border: 'border-indigo-100', trend: '' },
    { label: 'Expiring AMC (30d)', value: stats.expiringAMC.length, icon: '⚠️', bg: 'bg-orange-50 text-orange-600', border: 'border-orange-100', trend: stats.expiringAMC.length > 0 ? '⚠️ Urgent' : '' },
    { label: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString('en-IN')}`, icon: '💰', bg: 'bg-teal-50 text-teal-600', border: 'border-teal-100', trend: '' },
    { label: 'Total Customers', value: stats.totalCustomers, icon: '👥', bg: 'bg-cyan-50 text-cyan-600', border: 'border-cyan-100', trend: '' },
    { label: 'Technicians', value: stats.totalTechnicians, icon: '👨‍🔧', bg: 'bg-slate-50 text-slate-600', border: 'border-slate-100', trend: '' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 p-2.5 rounded-xl text-white text-xl">🛠️</div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-500">Time and Cools Care – Live Overview</p>
            </div>
          </div>

          {/* DB Badge */}
          <div className="mt-3 inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Live Data · localStorage Database · {DB.bookings.count()} Bookings · {DB.users.count()} Users
            <button onClick={() => onNavigate('admin-database')} className="ml-1 text-blue-600 font-semibold hover:underline">View DB →</button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {statCards.map(({ label, value, icon, bg, border, trend }) => (
            <div key={label} className={`bg-white rounded-2xl p-4 border ${border} shadow-sm hover:shadow-md transition-all`}>
              <div className="flex items-start justify-between mb-2">
                <div className={`p-2 rounded-xl ${bg} text-xl`}>{icon}</div>
                {trend && <span className="text-xs text-orange-500 font-semibold">{trend}</span>}
              </div>
              <div className="text-2xl font-bold text-gray-900">{value}</div>
              <div className="text-xs text-gray-500 mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-gray-900">Revenue & Bookings (Monthly)</h3>
                <p className="text-xs text-gray-500 mt-0.5">Live from localStorage database</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setChartType('bar')} className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${chartType === 'bar' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Bar</button>
                <button onClick={() => setChartType('line')} className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${chartType === 'line' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Line</button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              {chartType === 'bar' ? (
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(value, name) => [name === 'revenue' ? `₹${value}` : value, name === 'revenue' ? 'Revenue' : 'Bookings']} />
                  <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} name="revenue" />
                  <Bar dataKey="bookings" fill="#93c5fd" radius={[4, 4, 0, 0]} name="bookings" />
                </BarChart>
              ) : (
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="bookings" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Booking Status Breakdown</h3>
            <div className="space-y-4">
              {[
                { label: 'Completed', value: stats.completed, total: stats.totalBookings, color: 'bg-green-500' },
                { label: 'In Progress', value: stats.inProgress, total: stats.totalBookings, color: 'bg-purple-500' },
                { label: 'Pending', value: stats.pending, total: stats.totalBookings, color: 'bg-yellow-500' },
                { label: 'Cancelled', value: stats.cancelled, total: stats.totalBookings, color: 'bg-red-500' },
              ].map(({ label, value, total, color }) => (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-gray-600">{label}</span>
                    <span className="font-semibold text-gray-900">{value} <span className="text-gray-400 font-normal">({total > 0 ? Math.round((value / total) * 100) : 0}%)</span></span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${color} rounded-full transition-all`} style={{ width: total > 0 ? `${(value / total) * 100}%` : '0%' }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <h4 className="font-semibold text-gray-800 text-sm mb-3">Recently Added Services</h4>
              <div className="space-y-2">
                {services.slice(-3).reverse().map(s => (
                  <div key={s.id} className="flex items-center gap-2 text-sm">
                    <span className="text-xl">{s.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-800 truncate">{s.name}</div>
                      <div className="text-xs text-gray-400">₹{s.price.toLocaleString('en-IN')}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Bookings & Expiring AMC */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900">Recent Bookings</h3>
              <button onClick={() => onNavigate('admin-bookings')} className="text-xs text-blue-600 hover:text-blue-800 font-medium">View All →</button>
            </div>
            <div className="divide-y divide-gray-50">
              {recentBookings.map(b => (
                <div key={b.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{b.userName}</div>
                      <div className="text-xs text-gray-500">{b.serviceName} · {b.date}</div>
                      <div className="text-xs text-gray-400">{b.paymentMethod} · ₹{b.finalAmount.toLocaleString('en-IN')}</div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[b.status] || 'bg-gray-100 text-gray-600'}`}>{b.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900">⚠️ Expiring AMC Contracts</h3>
              <button onClick={() => onNavigate('admin-amc')} className="text-xs text-blue-600 hover:text-blue-800 font-medium">View All →</button>
            </div>
            <div className="p-4">
              {expiringAMC.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-2">✅</div>
                  <p className="text-gray-500 text-sm">No contracts expiring within 30 days!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {expiringAMC.map(a => (
                    <div key={a.id} className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900 text-sm">{a.userName}</div>
                          <div className="text-xs text-gray-500">{a.planName} · Expires: {a.endDate}</div>
                          <div className="text-xs text-gray-400">{a.userPhone}</div>
                        </div>
                        <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-medium">⚠️ Expiring</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-100">
              <h4 className="font-semibold text-gray-800 text-sm mb-3">⚡ Quick Actions</h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: '🔧 Add Service', page: 'admin-services' },
                  { label: '📋 Manage AMC', page: 'admin-amc' },
                  { label: '📊 View Reports', page: 'admin-reports' },
                  { label: '👨‍🔧 Technicians', page: 'admin-technicians' },
                  { label: '👥 Customers', page: 'admin-customers' },
                  { label: '🗄️ Database', page: 'admin-database' },
                ].map(({ label, page }) => (
                  <button key={page} onClick={() => onNavigate(page)} className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-2 rounded-lg transition-colors font-medium text-left">
                    {label} →
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
