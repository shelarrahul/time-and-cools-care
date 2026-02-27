import { Calendar, FileText, AlertCircle, RefreshCw, Star, ArrowRight, CheckCircle, Clock } from 'lucide-react';
import { bookings, amcContracts, amcPlans } from '../../store/dataStore';
import { useAuth } from '../../hooks/useAuth';

interface UserDashboardProps {
  onNavigate: (page: string) => void;
}

export default function UserDashboard({ onNavigate }: UserDashboardProps) {
  const { user } = useAuth();
  const myBookings = bookings.filter(b => b.userId === user?.id);
  const myAMC = amcContracts.find(a => a.userId === user?.id && a.status === 'Active');
  const myAMCPlan = myAMC ? amcPlans.find(p => p.id === myAMC.planId) : null;

  const statusColor: Record<string, string> = {
    Pending: 'bg-yellow-100 text-yellow-700',
    'In Progress': 'bg-blue-100 text-blue-700',
    Completed: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
  };

  const recentBookings = myBookings.slice(-4).reverse();

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 mb-6 text-white">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold backdrop-blur-sm">
              {user?.avatar}
            </div>
            <div>
              <h1 className="text-xl font-bold">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
              <p className="text-blue-200 text-sm mt-0.5">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Bookings', value: myBookings.length, icon: Calendar, color: 'text-blue-600 bg-blue-50' },
            { label: 'Completed', value: myBookings.filter(b => b.status === 'Completed').length, icon: CheckCircle, color: 'text-green-600 bg-green-50' },
            { label: 'Pending', value: myBookings.filter(b => b.status === 'Pending').length, icon: Clock, color: 'text-yellow-600 bg-yellow-50' },
            { label: 'AMC Services Left', value: myAMC ? myAMC.servicesTotal - myAMC.servicesUsed : 0, icon: Star, color: 'text-purple-600 bg-purple-50' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${color}`}><Icon className="w-4 h-4" /></div>
              <div className="text-2xl font-bold text-gray-900">{value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* AMC Plan Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" /> My AMC Plan
              </h3>
              {myAMC && myAMCPlan ? (
                <div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-blue-800 text-lg">{myAMC.planName}</span>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">✓ Active</span>
                    </div>
                    <div className="text-sm text-blue-700 mb-3">Valid: {myAMC.startDate} → {myAMC.endDate}</div>
                    <div className="mb-2">
                      <div className="flex justify-between text-xs text-blue-700 mb-1">
                        <span>Services Used</span>
                        <span>{myAMC.servicesUsed}/{myAMC.servicesTotal}</span>
                      </div>
                      <div className="h-2.5 bg-blue-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${(myAMC.servicesUsed / myAMC.servicesTotal) * 100}%` }} />
                      </div>
                    </div>
                    {myAMC.nextServiceDate && (
                      <div className="text-xs text-blue-600 mt-2 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> Next Service: {myAMC.nextServiceDate}
                      </div>
                    )}
                  </div>
                  <button onClick={() => onNavigate('amc-plans')} className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">
                    <RefreshCw className="w-4 h-4" /> Renew Plan
                  </button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-3">❄️</div>
                  <p className="text-gray-500 text-sm mb-4">No active AMC plan. Subscribe to enjoy regular servicing and discounts!</p>
                  <button onClick={() => onNavigate('amc-plans')} className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors mx-auto">
                    View AMC Plans <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Book Service', icon: '🔧', page: 'book-service', color: 'bg-blue-50 hover:bg-blue-100 text-blue-700' },
                { label: 'My Bookings', icon: '📋', page: 'user-bookings', color: 'bg-green-50 hover:bg-green-100 text-green-700' },
                { label: 'AMC Plans', icon: '⭐', page: 'amc-plans', color: 'bg-purple-50 hover:bg-purple-100 text-purple-700' },
                { label: 'Raise Complaint', icon: '🚨', page: 'user-complaint', color: 'bg-red-50 hover:bg-red-100 text-red-700' },
              ].map(({ label, icon, page, color }) => (
                <button key={page} onClick={() => onNavigate(page)} className={`${color} rounded-xl p-4 text-left transition-colors font-medium text-sm`}>
                  <div className="text-2xl mb-2">{icon}</div>
                  <div>{label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900">Recent Bookings</h3>
              <button onClick={() => onNavigate('user-bookings')} className="text-xs text-blue-600 hover:text-blue-800 font-medium">View All →</button>
            </div>
            {recentBookings.length === 0 ? (
              <div className="p-8 text-center">
                <Calendar className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">No bookings yet.</p>
                <button onClick={() => onNavigate('book-service')} className="mt-3 text-blue-600 text-sm font-medium hover:text-blue-800">Book your first service →</button>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {recentBookings.map(b => (
                  <div key={b.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{b.serviceName}</div>
                      <div className="text-xs text-gray-500">{b.date} · {b.time}</div>
                      {b.technicianName && <div className="text-xs text-blue-600 mt-0.5">Tech: {b.technicianName}</div>}
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[b.status]}`}>{b.status}</span>
                      <div className="text-xs text-gray-500 mt-1">₹{b.amount.toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Promo Banner */}
        {!myAMC && (
          <div className="mt-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <AlertCircle className="w-4 h-4 text-yellow-300" />
                  <span className="font-bold">Save up to 30% on services!</span>
                </div>
                <p className="text-blue-100 text-sm">Subscribe to our Annual Maintenance Contract (AMC) plan and get priority service, discounts and regular maintenance.</p>
              </div>
              <button onClick={() => onNavigate('amc-plans')} className="bg-white text-blue-700 px-6 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap hover:bg-blue-50 transition-colors flex-shrink-0">
                Explore Plans
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
