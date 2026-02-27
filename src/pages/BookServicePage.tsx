import { useState } from 'react';
import { CheckCircle, Calendar, Clock, MapPin, ArrowRight, Phone } from 'lucide-react';
import { services, amcPlans, addBooking } from '../store/dataStore';
import { useAuth } from '../hooks/useAuth';

interface BookServicePageProps {
  onNavigate: (page: string) => void;
}

export default function BookServicePage({ onNavigate }: BookServicePageProps) {
  const { user, isAuthenticated } = useAuth();
  const [step, setStep] = useState(1);
  const [bookingType, setBookingType] = useState<'Service' | 'AMC'>('Service');
  const [selectedService, setSelectedService] = useState('');
  const [selectedAMC, setSelectedAMC] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState(user?.address || '');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [booked, setBooked] = useState(false);

  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

  const selectedServiceObj = services.find(s => s.id === selectedService);
  const selectedAMCObj = amcPlans.find(p => p.id === selectedAMC);
  const amount = bookingType === 'Service' ? (selectedServiceObj?.price || 0) : (selectedAMCObj?.price || 0);

  const handleSubmit = () => {
    if (!isAuthenticated || !user) {
      onNavigate('login');
      return;
    }
    const serviceId = bookingType === 'Service' ? selectedService : selectedAMC;
    const serviceName = bookingType === 'Service' ? (selectedServiceObj?.name || '') : (selectedAMCObj?.name || '');
    addBooking({
      userId: user.id,
      userName: user.name,
      userPhone: user.phone,
      userEmail: user.email,
      serviceId,
      serviceName,
      date,
      time,
      address,
      status: 'Pending',
      amount,
      notes,
      type: bookingType,
      amcPlanId: bookingType === 'AMC' ? selectedAMC : undefined,
    });
    setBooked(true);
  };

  if (booked) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed! 🎉</h2>
          <p className="text-gray-500 mb-6">Your service has been booked successfully. Our team will contact you shortly to confirm the appointment.</p>
          <div className="bg-gray-50 rounded-2xl p-4 mb-6 text-sm text-left space-y-2">
            <div className="flex justify-between"><span className="text-gray-500">Service</span><span className="font-semibold">{bookingType === 'Service' ? selectedServiceObj?.name : selectedAMCObj?.name}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Date</span><span className="font-semibold">{date}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Time</span><span className="font-semibold">{time}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Amount</span><span className="font-bold text-blue-700">₹{amount.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Payment</span><span className="font-semibold">{paymentMethod}</span></div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => onNavigate('user-bookings')} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">View Bookings</button>
            <button onClick={() => { setBooked(false); setStep(1); setSelectedService(''); setSelectedAMC(''); setDate(''); setTime(''); }} className="flex-1 border border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">Book Another</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-2">Book a Service</h1>
          <p className="text-blue-200">Quick and easy booking in just a few steps.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>{s}</div>
              {s < 3 && <div className={`w-12 h-1 rounded-full transition-colors ${step > s ? 'bg-blue-600' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-500 mb-8 px-4">
          <span className={step === 1 ? 'text-blue-600 font-semibold' : ''}>Choose Service</span>
          <span className={step === 2 ? 'text-blue-600 font-semibold' : ''}>Schedule & Address</span>
          <span className={step === 3 ? 'text-blue-600 font-semibold' : ''}>Review & Pay</span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8">
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">What service do you need?</h2>
              <div className="flex gap-3 mb-6">
                {(['Service', 'AMC'] as const).map(t => (
                  <button key={t} onClick={() => setBookingType(t)} className={`flex-1 py-2.5 rounded-xl font-semibold border-2 transition-colors ${bookingType === t ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 hover:border-blue-300'}`}>{t === 'AMC' ? '⭐ AMC Plan' : '🔧 One-Time Service'}</button>
                ))}
              </div>

              {bookingType === 'Service' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {services.map(s => (
                    <button key={s.id} onClick={() => setSelectedService(s.id)} className={`p-4 rounded-xl border-2 text-left transition-all ${selectedService === s.id ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-blue-200'}`}>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{s.icon}</span>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">{s.name}</div>
                          <div className="text-xs text-gray-500">{s.duration} · ₹{s.price.toLocaleString()}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {amcPlans.map(p => (
                    <button key={p.id} onClick={() => setSelectedAMC(p.id)} className={`w-full p-4 rounded-xl border-2 text-left transition-all ${selectedAMC === p.id ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-blue-200'}`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-bold text-gray-900">{p.name}</div>
                          <div className="text-xs text-gray-500 mt-0.5">{p.servicesIncluded} free services · {p.duration}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-extrabold text-blue-700">₹{p.price.toLocaleString()}</div>
                          {p.highlight && <span className="text-xs bg-yellow-100 text-yellow-700 font-bold px-2 py-0.5 rounded-full">Best Value</span>}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <button
                onClick={() => setStep(2)}
                disabled={bookingType === 'Service' ? !selectedService : !selectedAMC}
                className="mt-6 w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Schedule & Address</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5"><Calendar className="w-4 h-4 text-blue-600" /> Select Date</label>
                  <input type="date" value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5"><Clock className="w-4 h-4 text-blue-600" /> Select Time Slot</label>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map(t => (
                      <button key={t} onClick={() => setTime(t)} className={`py-2 rounded-xl text-sm font-medium border-2 transition-colors ${time === t ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-100 text-gray-600 hover:border-blue-200'}`}>{t}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5"><MapPin className="w-4 h-4 text-blue-600" /> Service Address</label>
                  <textarea value={address} onChange={e => setAddress(e.target.value)} rows={3} placeholder="Enter full address with landmark..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Special Notes (Optional)</label>
                  <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="Any specific issues or instructions..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(1)} className="flex-1 border border-gray-200 text-gray-700 py-3.5 rounded-xl font-semibold hover:bg-gray-50 transition-colors">Back</button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!date || !time || !address}
                  className="flex-1 bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Review & Payment</h2>
              <div className="bg-gray-50 rounded-2xl p-5 mb-6 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Service</span><span className="font-semibold">{bookingType === 'Service' ? selectedServiceObj?.name : selectedAMCObj?.name}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Type</span><span className="font-semibold">{bookingType}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Date & Time</span><span className="font-semibold">{date} · {time}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Address</span><span className="font-semibold text-right max-w-xs">{address}</span></div>
                <div className="border-t border-gray-200 pt-3 flex justify-between text-base">
                  <span className="font-bold text-gray-900">Total Amount</span>
                  <span className="font-extrabold text-blue-700 text-lg">₹{amount.toLocaleString()}</span>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Payment Method</h3>
                <div className="grid grid-cols-3 gap-3">
                  {['UPI', 'Card', 'Net Banking'].map(p => (
                    <button key={p} onClick={() => setPaymentMethod(p)} className={`py-3 rounded-xl text-sm font-semibold border-2 transition-colors ${paymentMethod === p ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 hover:border-blue-300'}`}>{p}</button>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-3 flex items-center gap-1.5">🔒 Secured by 256-bit SSL encryption. Your payment data is safe.</p>
              </div>

              {!isAuthenticated && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-4 text-sm text-yellow-800">
                  ⚠️ Please <button onClick={() => onNavigate('login')} className="font-bold underline">login or register</button> to complete booking.
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 border border-gray-200 text-gray-700 py-3.5 rounded-xl font-semibold hover:bg-gray-50 transition-colors">Back</button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-green-600 text-white py-3.5 rounded-xl font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" /> Confirm Booking
                </button>
              </div>

              <div className="mt-4 text-center">
                <a href="tel:+919876543210" className="text-sm text-gray-500 flex items-center justify-center gap-1.5 hover:text-blue-600">
                  <Phone className="w-4 h-4" /> Prefer to call? +91 98765 43210
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
