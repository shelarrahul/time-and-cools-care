import { useState } from 'react';
import { Wind, Star, Phone, CheckCircle, ArrowRight, Award, Users, Clock, Shield, Zap, Wrench, Thermometer, Sparkles } from 'lucide-react';
import { testimonials, amcPlans, services } from '../store/dataStore';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [activeTab, setActiveTab] = useState(0);

  const serviceHighlights = services.slice(0, 4);

  const stats = [
    { icon: Users, label: 'Happy Customers', value: '10,000+', color: 'text-blue-600' },
    { icon: Award, label: 'Years Experience', value: '8+', color: 'text-green-600' },
    { icon: Wrench, label: 'Services Done', value: '50,000+', color: 'text-purple-600' },
    { icon: Star, label: 'Avg. Rating', value: '4.8★', color: 'text-yellow-500' },
  ];

  const whyUs = [
    { icon: Clock, title: 'On-Time Service', desc: 'We respect your time. Our technicians arrive within the scheduled window.' },
    { icon: Shield, title: 'Certified Technicians', desc: 'All our technicians are trained, certified, and background verified.' },
    { icon: CheckCircle, title: 'Quality Assured', desc: '90-day service warranty on all repairs and maintenance work.' },
    { icon: Zap, title: 'Quick Response', desc: 'Same-day service available for urgent repair requests.' },
    { icon: Thermometer, title: 'All AC Brands', desc: 'We service all brands: Voltas, Daikin, LG, Samsung, Hitachi & more.' },
    { icon: Sparkles, title: 'Transparent Pricing', desc: 'No hidden charges. Get upfront pricing before service begins.' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-white blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-blue-300 blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span>#1 AC Service Provider in Mumbai</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                Expert AC<br />
                <span className="text-blue-200">Repair & Care</span><br />
                Services
              </h1>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed max-w-lg">
                Professional AC installation, repair, gas refill and Annual Maintenance Contracts. Trusted by 10,000+ homes and offices across India.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('book-service')}
                  className="flex items-center gap-2 bg-white text-blue-800 px-8 py-3.5 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg"
                >
                  Book Service Now <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white/20 transition-colors"
                >
                  <Phone className="w-5 h-5" /> Call Now
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-6">
                {['Free Inspection', 'Same Day Service', 'Warranty Included'].map(t => (
                  <div key={t} className="flex items-center gap-2 text-sm text-blue-100">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-blue-400/30 to-white/10 rounded-3xl backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-2xl">
                  <div className="text-center">
                    <div className="text-8xl mb-4">❄️</div>
                    <Wind className="w-16 h-16 text-white/40 mx-auto animate-spin" style={{animationDuration:'8s'}} />
                  </div>
                </div>
                {/* Floating Cards */}
                <div className="absolute -top-4 -left-8 bg-white text-gray-800 rounded-xl p-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <div className="bg-green-100 p-1.5 rounded-lg"><CheckCircle className="w-4 h-4 text-green-600" /></div>
                    <div><div className="text-xs font-bold">Service Done</div><div className="text-xs text-gray-500">Raj Kumar</div></div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-8 bg-white text-gray-800 rounded-xl p-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <div className="bg-yellow-100 p-1.5 rounded-lg"><Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /></div>
                    <div><div className="text-xs font-bold">4.9 Rating</div><div className="text-xs text-gray-500">500+ reviews</div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-100 py-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ icon: Icon, label, value, color }) => (
              <div key={label} className="text-center">
                <div className={`text-3xl font-extrabold ${color}`}>{value}</div>
                <div className="text-sm text-gray-500 mt-1 flex items-center justify-center gap-1">
                  <Icon className="w-4 h-4" /> {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">What We Offer</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">Our AC Services</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">Complete range of AC services for homes and offices. All brands, all models.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceHighlights.map(s => (
              <div key={s.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all group border border-gray-100 hover:border-blue-200">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{s.icon}</div>
                {s.popular && <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded-full mb-2 inline-block">Popular</span>}
                <h3 className="font-bold text-gray-900 mb-2">{s.name}</h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">{s.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-blue-700 font-bold">₹{s.price.toLocaleString()}</span>
                  <button onClick={() => onNavigate('book-service')} className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">Book Now</button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button onClick={() => onNavigate('services')} className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition-colors">
              View All Services <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* AMC Plans */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Save More</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">Annual Maintenance Plans</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">Choose the plan that fits your needs. Regular servicing keeps your AC running efficiently.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {amcPlans.map(plan => (
              <div key={plan.id} className={`rounded-2xl p-8 border-2 relative transition-all hover:shadow-xl ${plan.highlight ? 'border-blue-600 bg-blue-600 text-white shadow-xl scale-105' : 'border-gray-100 bg-white shadow-sm hover:border-blue-200'}`}>
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-4 py-1.5 rounded-full">
                    ⭐ MOST POPULAR
                  </div>
                )}
                <div className={`text-sm font-semibold mb-2 ${plan.highlight ? 'text-blue-200' : 'text-blue-600'}`}>{plan.duration}</div>
                <h3 className={`text-xl font-bold mb-4 ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <div className={`text-4xl font-extrabold mb-6 ${plan.highlight ? 'text-white' : 'text-blue-700'}`}>
                  ₹{plan.price.toLocaleString()}
                  <span className={`text-sm font-normal ml-1 ${plan.highlight ? 'text-blue-200' : 'text-gray-400'}`}>/ plan</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? 'text-green-300' : 'text-green-500'}`} />
                      <span className={plan.highlight ? 'text-blue-100' : 'text-gray-600'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onNavigate('amc-plans')}
                  className={`w-full py-3 rounded-xl font-bold transition-colors ${plan.highlight ? 'bg-white text-blue-700 hover:bg-blue-50' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                >
                  Get This Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Why Us</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">Why Choose Time and Cools Care?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all hover:border-blue-200">
                <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Reviews</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">What Our Customers Say</h2>
          </div>
          <div className="flex gap-2 justify-center mb-6">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveTab(i)} className={`w-2 h-2 rounded-full transition-all ${activeTab === i ? 'bg-blue-600 w-6' : 'bg-gray-300'}`} />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map(t => (
              <div key={t.id} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-all">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">"{t.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">{t.avatar}</div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Book Your AC Service?</h2>
          <p className="text-blue-100 text-lg mb-8">Expert technicians at your doorstep. Same-day service available!</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button onClick={() => onNavigate('book-service')} className="bg-white text-blue-700 px-8 py-3.5 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg flex items-center gap-2">
              Book Service Now <ArrowRight className="w-5 h-5" />
            </button>
            <a href="tel:+919876543210" className="bg-white/10 border border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white/20 transition-colors flex items-center gap-2">
              <Phone className="w-5 h-5" /> +91 98765 43210
            </a>
          </div>
        </div>
      </section>

      {/* Contact Info Bar */}
      <section className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <Phone className="w-6 h-6 text-blue-400" />
              <div className="font-semibold">Call Us</div>
              <div className="text-gray-400 text-sm">+91 98765 43210</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Wind className="w-6 h-6 text-blue-400" />
              <div className="font-semibold">Service Hours</div>
              <div className="text-gray-400 text-sm">Mon–Sat: 8AM – 8PM</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <CheckCircle className="w-6 h-6 text-blue-400" />
              <div className="font-semibold">Service Areas</div>
              <div className="text-gray-400 text-sm">Mumbai, Thane & Navi Mumbai</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
