import { useState, useEffect } from 'react';
import { subscribe, getAuth, logout } from './store/authStore';
import Navbar from './components/shared/Navbar';
import Footer from './components/shared/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AMCPlansPage from './pages/AMCPlansPage';
import BookServicePage from './pages/BookServicePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminBookings from './pages/admin/AdminBookings';
import AdminServices from './pages/admin/AdminServices';
import AdminAMC from './pages/admin/AdminAMC';
import AdminTechnicians from './pages/admin/AdminTechnicians';
import AdminReports from './pages/admin/AdminReports';
import AdminCustomers from './pages/admin/AdminCustomers';
import AdminDatabase from './pages/admin/AdminDatabase';
import UserDashboard from './pages/user/UserDashboard';
import UserBookings from './pages/user/UserBookings';
import UserComplaint from './pages/user/UserComplaint';

type Page =
  | 'home' | 'services' | 'amc-plans' | 'book-service' | 'about' | 'contact'
  | 'login' | 'register'
  | 'admin-dashboard' | 'admin-bookings' | 'admin-services' | 'admin-amc'
  | 'admin-technicians' | 'admin-customers' | 'admin-reports' | 'admin-database'
  | 'user-dashboard' | 'user-bookings' | 'user-complaint' | 'profile';

export function App() {
  const [page, setPage] = useState<Page>('home');
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsub = subscribe(() => setTick(t => t + 1));
    return unsub;
  }, []);

  const auth = getAuth();

  const navigate = (p: string) => {
    const adminPages = ['admin-dashboard', 'admin-bookings', 'admin-services', 'admin-amc',
      'admin-technicians', 'admin-customers', 'admin-reports', 'admin-database'];
    const userPages = ['user-dashboard', 'user-bookings', 'user-complaint', 'profile'];

    if (adminPages.includes(p)) {
      if (!auth.isAuthenticated) { setPage('login'); return; }
      if (auth.role !== 'admin') { setPage('user-dashboard'); return; }
    }
    if (userPages.includes(p)) {
      if (!auth.isAuthenticated) { setPage('login'); return; }
      if (auth.role !== 'user') { setPage('admin-dashboard'); return; }
    }

    setPage(p as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auto-redirect after login/logout
  useEffect(() => {
    if (auth.isAuthenticated) {
      if (page === 'login' || page === 'register') {
        setPage(auth.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
      }
    } else {
      const protectedPages = [
        'admin-dashboard', 'admin-bookings', 'admin-services', 'admin-amc',
        'admin-technicians', 'admin-customers', 'admin-reports', 'admin-database',
        'user-dashboard', 'user-bookings', 'user-complaint', 'profile',
      ];
      if (protectedPages.includes(page)) setPage('login');
    }
  }, [auth.isAuthenticated, auth.role]);

  const showFooter = !['login', 'register'].includes(page) && !page.startsWith('admin-');

  const renderPage = () => {
    switch (page) {
      case 'home':             return <HomePage onNavigate={navigate} />;
      case 'services':         return <ServicesPage onNavigate={navigate} />;
      case 'amc-plans':        return <AMCPlansPage onNavigate={navigate} />;
      case 'book-service':     return <BookServicePage onNavigate={navigate} />;
      case 'about':            return <AboutPage onNavigate={navigate} />;
      case 'contact':          return <ContactPage />;
      case 'login':            return <LoginPage onNavigate={navigate} />;
      case 'register':         return <RegisterPage onNavigate={navigate} />;
      // Admin
      case 'admin-dashboard':  return <AdminDashboard onNavigate={navigate} />;
      case 'admin-bookings':   return <AdminBookings />;
      case 'admin-services':   return <AdminServices />;
      case 'admin-amc':        return <AdminAMC />;

      case 'admin-technicians':return <AdminTechnicians />;
      case 'admin-customers':  return <AdminCustomers />;
      case 'admin-reports':    return <AdminReports />;
      case 'admin-database':   return <AdminDatabase />;
      // User
      case 'user-dashboard':   return <UserDashboard onNavigate={navigate} />;
      case 'user-bookings':    return <UserBookings onNavigate={navigate} />;
      case 'user-complaint':   return <UserComplaint onNavigate={navigate} />;
      case 'profile':          return <ProfilePage onNavigate={navigate} />;
      default:                 return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar currentPage={page} onNavigate={navigate} />
      <main className="flex-1">
        {renderPage()}
      </main>
      {showFooter && <Footer onNavigate={navigate} />}

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-2xl transition-all hover:scale-110 z-50"
        title="Chat on WhatsApp"
      >
        💬
      </a>
    </div>
  );
}

// ── Inline Profile Page ────────────────────────────────────────────────────────
function ProfilePage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const auth = getAuth();
  const user = auth.user;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h1>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex items-center gap-5 mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {user.avatar}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <div className="text-blue-600 font-medium capitalize">{user.role}</div>
              <div className="text-sm text-gray-500 mt-0.5">Member since {user.joinedDate}</div>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { label: 'Email Address', value: user.email, icon: '📧' },
              { label: 'Phone Number', value: user.phone, icon: '📱' },
              { label: 'City', value: user.city || 'Not provided', icon: '🏙️' },
              { label: 'Address', value: user.address || 'Not provided', icon: '📍' },
            ].map(({ label, value, icon }) => (
              <div key={label} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <span className="text-xl">{icon}</span>
                <div>
                  <div className="text-xs text-gray-400 font-medium">{label}</div>
                  <div className="text-gray-900 font-semibold mt-0.5">{value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-8">
            <button
              onClick={() => onNavigate(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard')}
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              Go to Dashboard
            </button>
            <button
              onClick={() => { logout(); onNavigate('home'); }}
              className="flex-1 border border-red-200 text-red-600 py-3 rounded-xl font-bold hover:bg-red-50 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
