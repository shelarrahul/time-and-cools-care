import { Award, Users, Wrench, Star, CheckCircle } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const team = [
    { name: 'Rajesh Sharma', role: 'Founder & CEO', avatar: 'RS', exp: '15+ yrs' },
    { name: 'Amit Patel', role: 'Head of Operations', avatar: 'AP', exp: '10+ yrs' },
    { name: 'Sunita Singh', role: 'Customer Relations', avatar: 'SS', exp: '7+ yrs' },
    { name: 'Ravi Patel', role: 'Lead Technician', avatar: 'RP', exp: '12+ yrs' },
  ];

  const milestones = [
    { year: '2016', event: 'Founded Time and Cools Care in Mumbai' },
    { year: '2018', event: 'Expanded to Thane and Navi Mumbai' },
    { year: '2020', event: 'Launched AMC Plans with 1000+ subscribers' },
    { year: '2022', event: 'Crossed 5,000+ happy customers' },
    { year: '2024', event: '10,000+ customers served across Maharashtra' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-800 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm mb-4">About Us</div>
          <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">Keeping India Cool Since 2016</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto leading-relaxed">
            Time and Cools Care is India's trusted AC service provider, delivering expert repair, installation, and maintenance services to 10,000+ homes and businesses.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, value: '10,000+', label: 'Happy Customers', color: 'text-blue-600' },
              { icon: Wrench, value: '50,000+', label: 'Services Done', color: 'text-green-600' },
              { icon: Award, value: '8+', label: 'Years Experience', color: 'text-purple-600' },
              { icon: Star, value: '4.8★', label: 'Average Rating', color: 'text-yellow-500' },
            ].map(({ icon: Icon, value, label, color }) => (
              <div key={label} className="text-center">
                <Icon className={`w-8 h-8 mx-auto mb-2 ${color}`} />
                <div className={`text-3xl font-extrabold ${color}`}>{value}</div>
                <div className="text-gray-500 text-sm mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Our Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Our Story</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">A Passion for Quality AC Service</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in 2016 by Rajesh Sharma, Time and Cools Care started as a small AC repair shop in Andheri, Mumbai. With a commitment to quality and customer satisfaction, we quickly earned the trust of local residents and businesses.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Today, we serve over 10,000 customers across Mumbai, Thane, and Navi Mumbai with a team of 20+ certified technicians. Our Annual Maintenance Contract (AMC) plans have helped thousands of families keep their ACs running efficiently year-round.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe in transparency, reliability, and putting our customers first. Every service comes with a 90-day warranty and our technicians are background-verified and factory-trained.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 border border-blue-200">
            <div className="text-6xl text-center mb-4">❄️</div>
            <div className="space-y-3">
              {['All Major AC Brands Covered', 'Certified & Background-Verified Technicians', 'Transparent Pricing – No Hidden Charges', '90-Day Service Warranty', 'Same-Day Emergency Service', 'WhatsApp & Phone Support'].map(item => (
                <div key={item} className="flex items-center gap-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Our Journey</h2>
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200"></div>
            {milestones.map(({ year, event }) => (
              <div key={year} className="relative flex gap-6 mb-8">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg z-10">{year}</div>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex-1 flex items-center">
                  <p className="text-gray-700 font-medium">{event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-4">Meet Our Team</h2>
          <p className="text-gray-500 text-center mb-10">The people who keep India cool every day.</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(({ name, role, avatar, exp }) => (
              <div key={name} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-md transition-all">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">{avatar}</div>
                <h3 className="font-bold text-gray-900 mb-0.5">{name}</h3>
                <div className="text-sm text-blue-600 font-medium mb-1">{role}</div>
                <div className="text-xs text-gray-400">{exp} experience</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Ready to Experience the Difference?</h2>
          <p className="text-blue-200 mb-6">Join 10,000+ satisfied customers. Book your service today!</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button onClick={() => onNavigate('book-service')} className="bg-white text-blue-700 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">Book a Service</button>
            <button onClick={() => onNavigate('contact')} className="bg-white/10 border border-white/30 px-8 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors">Contact Us</button>
          </div>
        </div>
      </div>
    </div>
  );
}
