import { useState } from 'react';
import { Wind, Menu, X, LogOut, User, Settings, ChevronDown } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { logout } from '../../store/authStore';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { isAuthenticated, user, role } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const publicLinks = [
    { label: 'Home', page: 'home' },
    { label: 'Services', page: 'services' },
    { label: 'AMC Plans', page: 'amc-plans' },
    { label: 'Book Service', page: 'book-service' },
    { label: 'About Us', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNav = (page: string) => {
    onNavigate(page);
    setMenuOpen(false);
    setProfileOpen(false);
  };

  const handleLogout = () => {
    logout();
    onNavigate('home');
    setProfileOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => handleNav('home')} className="flex items-center gap-2 group">
            <div className="bg-blue-600 p-2 rounded-xl group-hover:bg-blue-700 transition-colors">
              <Wind className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="font-bold text-blue-800 text-sm leading-tight">Time and Cools</div>
              <div className="text-xs text-blue-500 leading-tight">Care Services</div>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {!isAuthenticated && publicLinks.map(l => (
              <button
                key={l.page}
                onClick={() => handleNav(l.page)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === l.page ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}
              >
                {l.label}
              </button>
            ))}
            {isAuthenticated && role === 'admin' && (
              <>
                <button onClick={() => handleNav('admin-dashboard')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === 'admin-dashboard' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}>Dashboard</button>
                <button onClick={() => handleNav('admin-bookings')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === 'admin-bookings' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}>Bookings</button>
                <button onClick={() => handleNav('admin-services')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === 'admin-services' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}>Services</button>
                <button onClick={() => handleNav('admin-amc')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === 'admin-amc' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}>AMC</button>
                <button onClick={() => handleNav('admin-technicians')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === 'admin-technicians' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}>Technicians</button>
                <button onClick={() => handleNav('admin-customers')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === 'admin-customers' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}>Customers</button>
                <button onClick={() => handleNav('admin-reports')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === 'admin-reports' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}>Reports</button>
              </>
            )}
            {isAuthenticated && role === 'user' && (
              <>
                <button onClick={() => handleNav('user-dashboard')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === 'user-dashboard' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}>Dashboard</button>
                <button onClick={() => handleNav('book-service')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === 'book-service' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}>Book Service</button>
                <button onClick={() => handleNav('user-bookings')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === 'user-bookings' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}>My Bookings</button>
                <button onClick={() => handleNav('amc-plans')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === 'amc-plans' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'}`}>AMC Plans</button>
              </>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center gap-2">
            {!isAuthenticated ? (
              <>
                <button onClick={() => handleNav('login')} className="px-4 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">Login</button>
                <button onClick={() => handleNav('register')} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">Register</button>
              </>
            ) : (
              <div className="relative">
                <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">{user?.avatar || user?.name?.[0]}</div>
                  <span className="text-sm font-medium text-gray-700 max-w-24 truncate">{user?.name}</span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                    <div className="px-3 py-2 border-b border-gray-100">
                      <div className="text-sm font-medium text-gray-900 truncate">{user?.name}</div>
                      <div className="text-xs text-gray-500 capitalize">{user?.role}</div>
                    </div>
                    <button onClick={() => handleNav(role === 'admin' ? 'admin-dashboard' : 'user-dashboard')} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                      <Settings className="w-4 h-4" /> Dashboard
                    </button>
                    <button onClick={() => handleNav('profile')} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                      <User className="w-4 h-4" /> Profile
                    </button>
                    <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {!isAuthenticated && publicLinks.map(l => (
              <button key={l.page} onClick={() => handleNav(l.page)} className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${currentPage === l.page ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-blue-50'}`}>{l.label}</button>
            ))}
            {isAuthenticated && role === 'admin' && (
              ['admin-dashboard','admin-bookings','admin-services','admin-amc','admin-technicians','admin-customers','admin-reports'].map(p => (
                <button key={p} onClick={() => handleNav(p)} className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium capitalize ${currentPage === p ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-blue-50'}`}>{p.replace('admin-', '').replace('-', ' ')}</button>
              ))
            )}
            {isAuthenticated && role === 'user' && (
              ['user-dashboard','book-service','user-bookings','amc-plans','profile'].map(p => (
                <button key={p} onClick={() => handleNav(p)} className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium capitalize ${currentPage === p ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-blue-50'}`}>{p.replace('user-', '').replace('-', ' ')}</button>
              ))
            )}
            <div className="pt-2 border-t border-gray-100 flex gap-2">
              {!isAuthenticated ? (
                <>
                  <button onClick={() => handleNav('login')} className="flex-1 py-2.5 text-sm font-medium text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50">Login</button>
                  <button onClick={() => handleNav('register')} className="flex-1 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">Register</button>
                </>
              ) : (
                <button onClick={handleLogout} className="w-full py-2.5 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 flex items-center justify-center gap-2">
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
