import { useState, useEffect } from 'react';
import { Calendar, Download, MessageCircle } from 'lucide-react';
import { DB, subscribeDB, DBBooking } from '../../store/database';
import { useAuth } from '../../hooks/useAuth';

interface UserBookingsProps {
  onNavigate: (page: string) => void;
}

export default function UserBookings({ onNavigate }: UserBookingsProps) {
  const { user } = useAuth();
  const [filter, setFilter] = useState<string>('All');
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsub = subscribeDB(() => setTick(t => t + 1));
    return () => { unsub(); };
  }, []);

  const myBookings: DBBooking[] = DB.bookings.where(b => b.userId === user?.id);
  const filtered = filter === 'All' ? myBookings : myBookings.filter(b => b.status === filter);

  const statusColor: Record<string, string> = {
    Pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    Confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
    'In Progress': 'bg-purple-100 text-purple-700 border-purple-200',
    Completed: 'bg-green-100 text-green-700 border-green-200',
    Cancelled: 'bg-red-100 text-red-700 border-red-200',
  };

  const statusCounts: Record<string, number> = {
    All: myBookings.length,
    Pending: myBookings.filter(b => b.status === 'Pending').length,
    Confirmed: myBookings.filter(b => b.status === 'Confirmed').length,
    'In Progress': myBookings.filter(b => b.status === 'In Progress').length,
    Completed: myBookings.filter(b => b.status === 'Completed').length,
    Cancelled: myBookings.filter(b => b.status === 'Cancelled').length,
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-500 text-sm mt-1">Track all your service bookings and appointments</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 flex-wrap mb-6">
          {Object.entries(statusCounts).map(([status, count]) => (
            <button key={status} onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === status ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-400'}`}>
              {status} ({count})
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-700 mb-1">No bookings found</h3>
            <p className="text-gray-400 text-sm mb-4">You haven't made any bookings yet.</p>
            <button onClick={() => onNavigate('book-service')} className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">Book a Service</button>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map(b => (
              <div key={b.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all">
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <div className="font-bold text-gray-900 text-lg">{b.serviceName}</div>
                      <div className="text-xs text-gray-400 mt-0.5">Booking ID: #{b.id}</div>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full border ${statusColor[b.status] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>{b.status}</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                    <div>
                      <div className="text-gray-400 text-xs mb-0.5">Date & Time</div>
                      <div className="font-semibold text-gray-700">{b.date}</div>
                      <div className="text-gray-500">{b.time}</div>
                    </div>
                    <div>
                      <div className="text-gray-400 text-xs mb-0.5">Type</div>
                      <div className="font-semibold text-gray-700">{b.type}</div>
                    </div>
                    {b.technicianName && (
                      <div>
                        <div className="text-gray-400 text-xs mb-0.5">Technician</div>
                        <div className="font-semibold text-gray-700">{b.technicianName}</div>
                      </div>
                    )}
                    <div>
                      <div className="text-gray-400 text-xs mb-0.5">Amount</div>
                      <div className="font-bold text-blue-700 text-base">₹{b.finalAmount.toLocaleString('en-IN')}</div>
                      <div className="text-xs text-gray-400">{b.paymentStatus}</div>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
                    📍 {b.address}, {b.city} - {b.pincode}
                  </div>

                  {b.rating && (
                    <div className="mt-2 flex items-center gap-1">
                      {[1,2,3,4,5].map(n => (
                        <span key={n} className={`text-sm ${n <= b.rating! ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                      ))}
                      {b.review && <span className="text-xs text-gray-500 ml-1">"{b.review}"</span>}
                    </div>
                  )}
                </div>

                <div className="px-5 pb-4 flex gap-2 flex-wrap">
                  {b.status === 'Completed' && (
                    <button className="flex items-center gap-1.5 text-xs bg-green-50 text-green-700 px-3 py-1.5 rounded-lg hover:bg-green-100 transition-colors font-medium">
                      <Download className="w-3.5 h-3.5" /> Download Invoice
                    </button>
                  )}
                  <button onClick={() => onNavigate('user-complaint')} className="flex items-center gap-1.5 text-xs bg-gray-50 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                    <MessageCircle className="w-3.5 h-3.5" /> Raise Issue
                  </button>
                  {b.status === 'Pending' && (
                    <span className="flex items-center gap-1.5 text-xs text-yellow-700 bg-yellow-50 px-3 py-1.5 rounded-lg font-medium">
                      ⏳ Awaiting Confirmation
                    </span>
                  )}
                  {b.status === 'In Progress' && (
                    <span className="flex items-center gap-1.5 text-xs text-purple-700 bg-purple-50 px-3 py-1.5 rounded-lg font-medium">
                      🔧 Technician On The Way
                    </span>
                  )}
                  {b.couponCode && (
                    <span className="flex items-center gap-1.5 text-xs text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg font-medium">
                      🎟️ Coupon: {b.couponCode}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 text-center">
          <button onClick={() => onNavigate('book-service')} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">+ Book New Service</button>
        </div>
      </div>
    </div>
  );
}
