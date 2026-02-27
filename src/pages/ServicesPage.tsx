import { useState } from 'react';
import { Search, Clock, ArrowRight, Star } from 'lucide-react';
import { DB } from '../store/database';
const services = DB.services.all();

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(services.map(s => s.category)))];

  const filtered = services.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase());
    const matchesCat = category === 'All' || s.category === category;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-3">Our AC Services</h1>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">Complete range of AC services for homes & offices. Certified technicians, all brands covered.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search services..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${category === cat ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-400'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(s => (
            <div key={s.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all group overflow-hidden">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 flex items-center justify-between">
                <span className="text-4xl group-hover:scale-110 transition-transform">{s.icon}</span>
                {s.popular && (
                  <span className="flex items-center gap-1 bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded-full">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> Popular
                  </span>
                )}
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{s.category}</span>
                <h3 className="font-bold text-gray-900 mt-2 mb-1.5">{s.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xl font-extrabold text-blue-700">₹{s.price.toLocaleString()}</span>
                  <span className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Clock className="w-3.5 h-3.5" /> {s.duration}
                  </span>
                </div>
                <button
                  onClick={() => onNavigate('book-service')}
                  className="w-full bg-blue-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  Book Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500">No services found. Try a different search.</p>
          </div>
        )}

        {/* Info Bar */}
        <div className="mt-12 bg-blue-600 rounded-2xl p-6 text-white grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          {[
            { icon: '✅', label: '90-Day Service Warranty' },
            { icon: '⚡', label: 'Same Day Service Available' },
            { icon: '🏆', label: 'Certified Technicians' },
          ].map(({ icon, label }) => (
            <div key={label} className="flex items-center justify-center gap-2 font-semibold">
              <span className="text-xl">{icon}</span> {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
