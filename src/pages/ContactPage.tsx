import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '+91 98765 43210', sub: 'Mon–Sat: 8AM – 8PM', href: 'tel:+919876543210' },
    { icon: Mail, label: 'Email', value: 'info@timeandcools.com', sub: 'We reply within 24 hours', href: 'mailto:info@timeandcools.com' },
    { icon: MessageCircle, label: 'WhatsApp', value: '+91 98765 43210', sub: 'Quick chat support', href: 'https://wa.me/919876543210' },
    { icon: MapPin, label: 'Office', value: 'Andheri West, Mumbai', sub: 'Maharashtra – 400053', href: '#' },
  ];

  const serviceAreas = ['Andheri', 'Bandra', 'Juhu', 'Goregaon', 'Malad', 'Borivali', 'Thane', 'Navi Mumbai', 'Powai', 'Kurla', 'Dadar', 'Chembur'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-3">Contact Us</h1>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">Have a question or need help? We're here 6 days a week. Reach out anytime!</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Contact Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {contactInfo.map(({ icon: Icon, label, value, sub, href }) => (
            <a key={label} href={href} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 text-center hover:shadow-md hover:border-blue-200 transition-all group">
              <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-600 transition-colors">
                <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <div className="font-bold text-gray-900 text-sm mb-0.5">{label}</div>
              <div className="text-blue-600 text-sm font-medium">{value}</div>
              <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
            </a>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500">Thank you for reaching out. Our team will contact you within 24 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }} className="mt-4 text-blue-600 font-semibold hover:text-blue-800">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                    <input required type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Raj Kumar"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone *</label>
                    <input required type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 99999 99999"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject *</label>
                  <select required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
                    <option value="">Select a subject</option>
                    <option>Service Enquiry</option>
                    <option>AMC Plan Query</option>
                    <option>Complaint / Feedback</option>
                    <option>Billing Issue</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
                  <textarea required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={4} placeholder="Describe your query or issue..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none" />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Service Hours */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-blue-600" /> Service Hours</h3>
              <div className="space-y-2 text-sm">
                {[
                  { day: 'Monday – Saturday', hours: '8:00 AM – 8:00 PM', open: true },
                  { day: 'Sunday', hours: '10:00 AM – 4:00 PM', open: true },
                  { day: 'Emergency Service', hours: '24/7 (AMC customers)', open: true },
                ].map(({ day, hours, open }) => (
                  <div key={day} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                    <span className="text-gray-600">{day}</span>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">{hours}</div>
                      <div className={`text-xs ${open ? 'text-green-600' : 'text-red-500'}`}>{open ? '● Open' : '● Closed'}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Areas */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><MapPin className="w-5 h-5 text-blue-600" /> Service Areas</h3>
              <div className="flex flex-wrap gap-2">
                {serviceAreas.map(area => (
                  <span key={area} className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full">{area}</span>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-3">Don't see your area? Call us – we may still be able to help!</p>
            </div>

            {/* WhatsApp CTA */}
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="block bg-green-500 hover:bg-green-600 transition-colors text-white rounded-2xl p-6 text-center">
              <div className="text-3xl mb-2">💬</div>
              <h3 className="font-bold text-lg mb-1">Chat on WhatsApp</h3>
              <p className="text-green-100 text-sm">Click here to start a WhatsApp chat with our support team for instant assistance.</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
