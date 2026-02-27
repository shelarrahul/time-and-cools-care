import { useState } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { addComplaint, bookings, complaints } from '../../store/dataStore';
import { useAuth } from '../../hooks/useAuth';

interface UserComplaintProps {
  onNavigate: (page: string) => void;
}

export default function UserComplaint({ onNavigate }: UserComplaintProps) {
  const { user } = useAuth();
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [bookingId, setBookingId] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const myBookings = bookings.filter(b => b.userId === user?.id);
  const myComplaints = complaints.filter(c => c.userId === user?.id);

  const statusColor: Record<string, string> = {
    Open: 'bg-red-100 text-red-700',
    'In Progress': 'bg-blue-100 text-blue-700',
    Resolved: 'bg-green-100 text-green-700',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    addComplaint({
      userId: user.id,
      userName: user.name,
      bookingId: bookingId || undefined,
      subject,
      description,
      status: 'Open',
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Complaint Submitted!</h2>
          <p className="text-gray-500 mb-6">Our support team will review and respond within 24 hours.</p>
          <div className="flex gap-3">
            <button onClick={() => { setSubmitted(false); setSubject(''); setDescription(''); setBookingId(''); }} className="flex-1 border border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50">New Complaint</button>
            <button onClick={() => onNavigate('user-dashboard')} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700">Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Raise a Complaint</h1>
          <p className="text-gray-500 text-sm mt-1">We're here to help. Describe your issue and we'll resolve it quickly.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" /> New Complaint
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Related Booking (Optional)</label>
                <select value={bookingId} onChange={e => setBookingId(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
                  <option value="">Select a booking (optional)</option>
                  {myBookings.map(b => (
                    <option key={b.id} value={b.id}>{b.serviceName} – {b.date}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject *</label>
                <select required value={subject} onChange={e => setSubject(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
                  <option value="">Select complaint type</option>
                  <option>Technician didn't arrive</option>
                  <option>Service quality issue</option>
                  <option>Overcharged / Billing issue</option>
                  <option>AC still not working after service</option>
                  <option>Rude behavior by technician</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description *</label>
                <textarea required value={description} onChange={e => setDescription(e.target.value)} rows={5}
                  placeholder="Please describe your issue in detail..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none" />
              </div>
              <button type="submit" className="w-full bg-red-600 text-white py-3.5 rounded-xl font-bold hover:bg-red-700 transition-colors">
                Submit Complaint
              </button>
            </form>
          </div>

          {/* My Complaints */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-5">My Complaints ({myComplaints.length})</h2>
            {myComplaints.length === 0 ? (
              <div className="text-center py-10">
                <CheckCircle className="w-10 h-10 text-green-400 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">No complaints raised. We hope everything is going smoothly!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {myComplaints.map(c => (
                  <div key={c.id} className="border border-gray-100 rounded-xl p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="font-semibold text-gray-900 text-sm">{c.subject}</div>
                      <span className={`text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap ${statusColor[c.status]}`}>{c.status}</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-2 leading-relaxed">{c.description}</p>
                    <div className="text-xs text-gray-400">Submitted: {c.createdAt}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 bg-blue-50 rounded-xl p-4 text-sm">
              <div className="font-semibold text-blue-800 mb-1">📞 Need Immediate Help?</div>
              <p className="text-blue-700 text-xs">Call us at <a href="tel:+919876543210" className="font-bold">+91 98765 43210</a> or WhatsApp us for faster resolution.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
