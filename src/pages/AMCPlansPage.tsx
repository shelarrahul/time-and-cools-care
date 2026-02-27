import { CheckCircle, Star, ArrowRight, Shield, Clock, Phone } from 'lucide-react';
import { amcPlans } from '../store/dataStore';
import { useAuth } from '../hooks/useAuth';

interface AMCPlansPageProps {
  onNavigate: (page: string) => void;
}

export default function AMCPlansPage({ onNavigate }: AMCPlansPageProps) {
  const { isAuthenticated } = useAuth();

  const handleSelect = () => {
    if (isAuthenticated) {
      onNavigate('book-service');
    } else {
      onNavigate('login');
    }
  };

  const faqs = [
    { q: 'What is an AMC Plan?', a: 'Annual Maintenance Contract (AMC) is a service plan where we provide scheduled maintenance, priority support, and discounts throughout the plan period.' },
    { q: 'Can I upgrade my plan?', a: 'Yes, you can upgrade your plan anytime. The remaining value from your current plan will be adjusted in the new plan pricing.' },
    { q: 'Are parts included in AMC?', a: 'AMC covers labor charges for scheduled services. Parts are billed separately, but AMC customers get exclusive discounts on parts.' },
    { q: 'How do I claim my free services?', a: 'Simply book a service from your dashboard and select "Use AMC Service". Our team will be at your doorstep at the scheduled time.' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">Save Big</span>
          <h1 className="text-4xl font-bold mb-3">Annual Maintenance Contracts</h1>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">Choose the best plan for your AC and enjoy regular servicing, priority support, and exclusive discounts.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {amcPlans.map(plan => (
            <div key={plan.id} className={`rounded-2xl overflow-hidden border-2 transition-all hover:shadow-2xl relative ${plan.highlight ? 'border-blue-600 shadow-xl scale-105' : 'border-gray-200 shadow-sm bg-white'}`}>
              {plan.highlight && (
                <div className="bg-blue-600 text-white text-center py-2 text-sm font-bold flex items-center justify-center gap-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> MOST POPULAR
                </div>
              )}
              <div className={`p-8 ${plan.highlight ? 'bg-gradient-to-br from-blue-600 to-blue-800 text-white' : 'bg-white'}`}>
                <div className={`text-sm font-semibold mb-1 ${plan.highlight ? 'text-blue-200' : 'text-blue-600'}`}>{plan.duration} Plan</div>
                <h2 className={`text-2xl font-bold mb-2 ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h2>
                <div className={`text-5xl font-extrabold mb-1 ${plan.highlight ? 'text-white' : 'text-blue-700'}`}>
                  ₹{plan.price.toLocaleString()}
                </div>
                <div className={`text-sm mb-6 ${plan.highlight ? 'text-blue-200' : 'text-gray-500'}`}>
                  one-time payment · {plan.servicesIncluded} free services
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <CheckCircle className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? 'text-green-300' : 'text-green-500'}`} />
                      <span className={plan.highlight ? 'text-blue-100' : 'text-gray-600'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={handleSelect}
                  className={`w-full py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 ${plan.highlight ? 'bg-white text-blue-700 hover:bg-blue-50' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">All Plans Include</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Service Warranty', desc: '90-day guarantee on all service work done under AMC.' },
              { icon: Clock, title: 'Priority Booking', desc: 'AMC customers get priority scheduling and faster response.' },
              { icon: Phone, title: 'WhatsApp Support', desc: 'Dedicated WhatsApp channel for quick support and queries.' },
              { icon: Star, title: 'Certified Technicians', desc: 'Only background-verified, certified technicians assigned.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {faqs.map(({ q, a }) => (
              <div key={q} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-2">{q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Not sure which plan to choose?</h2>
          <p className="text-blue-200 mb-6">Call us and our team will help you select the best plan for your AC type and usage.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:+919876543210" className="bg-white text-blue-700 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center gap-2">
              <Phone className="w-5 h-5" /> Call: +91 98765 43210
            </a>
            <button onClick={() => onNavigate('contact')} className="bg-white/10 border border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
