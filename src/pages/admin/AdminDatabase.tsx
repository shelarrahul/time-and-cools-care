import { useState, useEffect } from 'react';
import { DB, resetDatabase, subscribeDB } from '../../store/database';

type TableName =
  | 'users' | 'services' | 'amc_plans' | 'bookings' | 'amc_contracts'
  | 'technicians' | 'testimonials' | 'complaints' | 'notifications'
  | 'invoices' | 'coupons' | 'service_areas';

const TABLE_META: { key: TableName; label: string; icon: string; color: string }[] = [
  { key: 'users',         label: 'Users',           icon: '👥', color: 'blue' },
  { key: 'services',      label: 'Services',         icon: '🔧', color: 'cyan' },
  { key: 'amc_plans',     label: 'AMC Plans',        icon: '📋', color: 'purple' },
  { key: 'bookings',      label: 'Bookings',         icon: '📅', color: 'green' },
  { key: 'amc_contracts', label: 'AMC Contracts',    icon: '📄', color: 'teal' },
  { key: 'technicians',   label: 'Technicians',      icon: '👨‍🔧', color: 'orange' },
  { key: 'testimonials',  label: 'Testimonials',     icon: '⭐', color: 'yellow' },
  { key: 'complaints',    label: 'Complaints',       icon: '🚨', color: 'red' },
  { key: 'notifications', label: 'Notifications',    icon: '🔔', color: 'indigo' },
  { key: 'invoices',      label: 'Invoices',         icon: '🧾', color: 'emerald' },
  { key: 'coupons',       label: 'Coupons',          icon: '🎫', color: 'pink' },
  { key: 'service_areas', label: 'Service Areas',    icon: '📍', color: 'slate' },
];

function getTableData(table: TableName) {
  switch (table) {
    case 'users':         return DB.users.all() as object[];
    case 'services':      return DB.services.all() as object[];
    case 'amc_plans':     return DB.amcPlans.all() as object[];
    case 'bookings':      return DB.bookings.all() as object[];
    case 'amc_contracts': return DB.amcContracts.all() as object[];
    case 'technicians':   return DB.technicians.all() as object[];
    case 'testimonials':  return DB.testimonials.all() as object[];
    case 'complaints':    return DB.complaints.all() as object[];
    case 'notifications': return DB.notifications.all() as object[];
    case 'invoices':      return DB.invoices.all() as object[];
    case 'coupons':       return DB.coupons.all() as object[];
    case 'service_areas': return DB.serviceAreas.all() as object[];
    default: return [];
  }
}

function getTableCount(table: TableName) {
  return getTableData(table).length;
}

const colorMap: Record<string, string> = {
  blue:    'bg-blue-100 text-blue-700 border-blue-200',
  cyan:    'bg-cyan-100 text-cyan-700 border-cyan-200',
  purple:  'bg-purple-100 text-purple-700 border-purple-200',
  green:   'bg-green-100 text-green-700 border-green-200',
  teal:    'bg-teal-100 text-teal-700 border-teal-200',
  orange:  'bg-orange-100 text-orange-700 border-orange-200',
  yellow:  'bg-yellow-100 text-yellow-700 border-yellow-200',
  red:     'bg-red-100 text-red-700 border-red-200',
  indigo:  'bg-indigo-100 text-indigo-700 border-indigo-200',
  emerald: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  pink:    'bg-pink-100 text-pink-700 border-pink-200',
  slate:   'bg-slate-100 text-slate-700 border-slate-200',
};

export default function AdminDatabase() {
  const [activeTable, setActiveTable] = useState<TableName>('users');
  const [search, setSearch] = useState('');
  const [tick, setTick] = useState(0);
  const [showReset, setShowReset] = useState(false);
  const [selectedRow, setSelectedRow] = useState<object | null>(null);
  const [storageUsed, setStorageUsed] = useState('');

  useEffect(() => {
    const unsub = subscribeDB(() => setTick(t => t + 1));
    return () => { unsub(); };
  }, []);

  useEffect(() => {
    // Calculate localStorage usage
    let total = 0;
    for (const key in localStorage) {
      if (key.startsWith('tcc_db_')) {
        total += (localStorage.getItem(key) || '').length * 2; // UTF-16
      }
    }
    setStorageUsed((total / 1024).toFixed(2) + ' KB');
  }, [tick]);

  const data = getTableData(activeTable);
  const filtered = data.filter(row =>
    JSON.stringify(row).toLowerCase().includes(search.toLowerCase())
  );

  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  function formatCell(value: unknown): string {
    if (value === null || value === undefined) return '—';
    if (typeof value === 'boolean') return value ? '✅ Yes' : '❌ No';
    if (Array.isArray(value)) return `[${value.length} items]`;
    if (typeof value === 'object') return JSON.stringify(value).slice(0, 60) + '...';
    return String(value);
  }

  function handleReset() {
    resetDatabase();
    setShowReset(false);
    setTick(t => t + 1);
  }

  function exportJSON() {
    const exportData: Record<string, object[]> = {};
    TABLE_META.forEach(t => { exportData[t.key] = getTableData(t.key); });
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timeandcools_db_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportTableCSV() {
    if (!data.length) return;
    const cols = Object.keys(data[0]);
    const rows = [cols.join(','), ...data.map(row =>
      cols.map(c => {
        const val = (row as Record<string, unknown>)[c];
        if (Array.isArray(val)) return `"${val.join('; ')}"`;
        return `"${String(val ?? '').replace(/"/g, '""')}"`;
      }).join(',')
    )];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeTable}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white px-6 py-6">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                🗄️ Database Viewer
              </h1>
              <p className="text-blue-200 text-sm mt-1">
                Time and Cools Care — localStorage Persistence Engine &nbsp;|&nbsp;
                Storage Used: <span className="font-bold text-white">{storageUsed}</span>
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button onClick={exportJSON} className="bg-white/20 hover:bg-white/30 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-1">
                📥 Export All (JSON)
              </button>
              <button onClick={exportTableCSV} className="bg-white/20 hover:bg-white/30 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-1">
                📊 Export Table (CSV)
              </button>
              <button onClick={() => setShowReset(true)} className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-1">
                🔄 Reset to Seed Data
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-6">
        {/* Table Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          {TABLE_META.map(t => (
            <button
              key={t.key}
              onClick={() => { setActiveTable(t.key); setSearch(''); setSelectedRow(null); }}
              className={`p-3 rounded-xl border-2 text-left transition-all ${
                activeTable === t.key
                  ? 'border-blue-500 bg-blue-50 shadow-md scale-105'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm'
              }`}
            >
              <div className="text-2xl mb-1">{t.icon}</div>
              <div className="text-xs font-bold text-gray-800">{t.label}</div>
              <div className={`text-xs font-semibold mt-1 px-2 py-0.5 rounded-full inline-block border ${colorMap[t.color]}`}>
                {getTableCount(t.key)} rows
              </div>
            </button>
          ))}
        </div>

        {/* Schema Info */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                {TABLE_META.find(t => t.key === activeTable)?.icon}
                <span className="font-mono text-blue-700">{activeTable}</span>
                <span className="text-sm text-gray-400 font-normal">({filtered.length} / {data.length} records)</span>
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Columns ({columns.length}): {columns.join(', ')}
              </p>
            </div>
            <input
              type="text"
              placeholder="🔍 Search rows..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-bold text-gray-500 uppercase">#</th>
                  {columns.map(col => (
                    <th key={col} className="px-3 py-3 text-left text-xs font-bold text-gray-500 uppercase whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length + 1} className="px-6 py-12 text-center text-gray-400">
                      No records found
                    </td>
                  </tr>
                ) : (
                  filtered.map((row, idx) => (
                    <tr
                      key={idx}
                      onClick={() => setSelectedRow(row)}
                      className={`border-b border-gray-100 cursor-pointer transition-colors ${
                        selectedRow === row ? 'bg-blue-50' : 'hover:bg-gray-50'
                      }`}
                    >
                      <td className="px-3 py-2.5 text-gray-400 font-mono text-xs">{idx + 1}</td>
                      {columns.map(col => {
                        const val = (row as Record<string, unknown>)[col];
                        const display = formatCell(val);
                        const isPassword = col === 'password';
                        const isStatus = col === 'status' || col === 'paymentStatus';
                        const isBoolean = typeof val === 'boolean';
                        const isPrice = col === 'price' || col === 'amount' || col === 'total' || col === 'finalAmount';
                        return (
                          <td key={col} className="px-3 py-2.5 whitespace-nowrap max-w-[180px] truncate">
                            {isPassword ? (
                              <span className="text-gray-300 italic text-xs">••••••••</span>
                            ) : isStatus ? (
                              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                display === 'Active' || display === 'Paid' || display === 'Completed' || display === 'Sent'
                                  ? 'bg-green-100 text-green-700'
                                  : display === 'Pending'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : display === 'Cancelled' || display === 'Refunded' || display === 'Failed'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-gray-100 text-gray-600'
                              }`}>{display}</span>
                            ) : isBoolean ? (
                              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${val ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                {val ? 'Yes' : 'No'}
                              </span>
                            ) : isPrice ? (
                              <span className="font-semibold text-green-700">₹{Number(val).toLocaleString('en-IN')}</span>
                            ) : (
                              <span className="text-gray-700">{display}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Row Detail Panel */}
        {selectedRow && (
          <div className="mt-4 bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900 text-lg">📝 Row Details</h3>
              <button onClick={() => setSelectedRow(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {Object.entries(selectedRow).map(([key, val]) => (
                <div key={key} className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs font-bold text-gray-400 uppercase mb-1">{key}</div>
                  <div className="text-sm text-gray-800 font-medium break-all">
                    {key === 'password' ? '••••••••' :
                     Array.isArray(val) ? (
                       <ul className="list-disc list-inside space-y-0.5">
                         {(val as string[]).map((item, i) => <li key={i}>{String(item)}</li>)}
                       </ul>
                     ) : typeof val === 'object' && val !== null ? (
                       <pre className="text-xs overflow-auto">{JSON.stringify(val, null, 2)}</pre>
                     ) : (
                       String(val ?? '—')
                     )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DB Info Card */}
        <div className="mt-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-100 p-5">
          <h3 className="font-bold text-blue-900 mb-3 text-lg">📚 Database Architecture</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            {[
              { label: '🗄️ Storage Engine', value: 'localStorage (Browser)', desc: 'Data persists across page reloads & browser restarts' },
              { label: '📦 Total Tables', value: '12 Tables', desc: 'users, services, bookings, AMC, technicians + more' },
              { label: '💾 Storage Used', value: storageUsed, desc: 'of the 5–10 MB localStorage limit' },
              { label: '🔑 Primary Keys', value: 'UUID Strings', desc: 'Auto-generated unique IDs for all records' },
              { label: '🔄 Reactivity', value: 'Pub/Sub Pattern', desc: 'All components auto-update on data change' },
              { label: '🚀 Prod Recommendation', value: 'MySQL / PostgreSQL', desc: 'Replace DB class with REST API / Prisma ORM' },
            ].map(item => (
              <div key={item.label} className="bg-white rounded-lg p-3 border border-blue-100">
                <div className="font-bold text-blue-800 text-xs uppercase">{item.label}</div>
                <div className="text-gray-900 font-semibold mt-1">{item.value}</div>
                <div className="text-gray-500 text-xs mt-0.5">{item.desc}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-white rounded-lg p-4 border border-blue-100">
            <div className="font-bold text-blue-900 mb-2 text-sm">🔗 Production API Endpoints (Suggested)</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {[
                'GET /api/users', 'POST /api/users/register', 'POST /api/auth/login',
                'GET /api/services', 'POST /api/services', 'PUT /api/services/:id',
                'GET /api/bookings', 'POST /api/bookings', 'PUT /api/bookings/:id/status',
                'GET /api/amc-plans', 'GET /api/amc-contracts/:userId',
                'GET /api/dashboard/stats', 'GET /api/reports/revenue',
              ].map(ep => (
                <div key={ep} className="font-mono text-xs text-cyan-700 bg-cyan-50 px-2 py-1 rounded">{ep}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reset Confirm Modal */}
      {showReset && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="text-4xl mb-3 text-center">⚠️</div>
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Reset Database?</h3>
            <p className="text-gray-500 text-center text-sm mb-6">
              This will delete ALL current data and restore the original seed data.
              All new bookings, users, and changes will be lost permanently.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowReset(false)} className="flex-1 border border-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button onClick={handleReset} className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition-colors">
                Yes, Reset All Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
