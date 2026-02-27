export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  category: string;
  icon: string;
  popular?: boolean;
}

export interface AMCPlan {
  id: string;
  name: string;
  duration: string;
  months: number;
  price: number;
  features: string[];
  servicesIncluded: number;
  highlight?: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  address: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  amount: number;
  technicianId?: string;
  technicianName?: string;
  notes?: string;
  createdAt: string;
  type: 'Service' | 'AMC';
  amcPlanId?: string;
}

export interface AMCContract {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  planId: string;
  planName: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Expired' | 'Cancelled';
  amount: number;
  servicesUsed: number;
  servicesTotal: number;
  nextServiceDate: string;
}

export interface Technician {
  id: string;
  name: string;
  phone: string;
  email: string;
  specialization: string;
  status: 'Available' | 'Busy' | 'Off Duty';
  rating: number;
  completedJobs: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface Complaint {
  id: string;
  userId: string;
  userName: string;
  bookingId?: string;
  subject: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  createdAt: string;
}

// ── SERVICES ──────────────────────────────────────────────
export let services: Service[] = [
  { id: 's1', name: 'AC Installation', description: 'Professional AC installation with quality fittings and setup.', price: 1500, duration: '2-3 hrs', category: 'Installation', icon: '🔧', popular: true },
  { id: 's2', name: 'AC Repair', description: 'Expert repair for all AC brands and models.', price: 500, duration: '1-2 hrs', category: 'Repair', icon: '⚙️', popular: true },
  { id: 's3', name: 'Gas Refill (Recharge)', description: 'Refrigerant gas refill for optimal cooling performance.', price: 1200, duration: '1 hr', category: 'Gas', icon: '❄️', popular: true },
  { id: 's4', name: 'AC Deep Cleaning', description: 'Complete deep cleaning of indoor and outdoor units.', price: 800, duration: '2 hrs', category: 'Cleaning', icon: '🧹' },
  { id: 's5', name: 'AC Service (General)', description: 'Routine maintenance and servicing for peak performance.', price: 400, duration: '1 hr', category: 'Maintenance', icon: '🛠️' },
  { id: 's6', name: 'Uninstallation & Shifting', description: 'Safe removal and reinstallation at new location.', price: 1800, duration: '3-4 hrs', category: 'Installation', icon: '📦' },
  { id: 's7', name: 'Condenser Coil Cleaning', description: 'Thorough cleaning of condenser coils to improve efficiency.', price: 600, duration: '1.5 hrs', category: 'Cleaning', icon: '🌡️' },
  { id: 's8', name: 'PCB Board Repair', description: 'Circuit board diagnostics and repair by certified technicians.', price: 2000, duration: '2-3 hrs', category: 'Repair', icon: '💡' },
];

// ── AMC PLANS ─────────────────────────────────────────────
export let amcPlans: AMCPlan[] = [
  {
    id: 'amc3', name: '3 Months Plan', duration: '3 Months', months: 3, price: 1999,
    features: ['2 Free Services', 'Priority Support', 'Gas Top-up Discount 10%', 'Free Inspection', 'WhatsApp Support'],
    servicesIncluded: 2,
  },
  {
    id: 'amc6', name: '6 Months Plan', duration: '6 Months', months: 6, price: 3499,
    features: ['4 Free Services', 'Priority Support', 'Gas Top-up Discount 20%', 'Free Inspection', 'WhatsApp Support', 'Parts Discount 10%'],
    servicesIncluded: 4, highlight: true,
  },
  {
    id: 'amc12', name: '1 Year Plan', duration: '1 Year', months: 12, price: 5999,
    features: ['8 Free Services', '24/7 Priority Support', 'Gas Top-up Discount 30%', 'Free Inspection', 'WhatsApp Support', 'Parts Discount 20%', 'Emergency Service'],
    servicesIncluded: 8,
  },
];

// ── TECHNICIANS ───────────────────────────────────────────
export let technicians: Technician[] = [
  { id: 't1', name: 'Ravi Patel', phone: '+91 9111111111', email: 'ravi@timeandcools.com', specialization: 'Installation & Repair', status: 'Available', rating: 4.8, completedJobs: 320 },
  { id: 't2', name: 'Sunil Kumar', phone: '+91 9222222222', email: 'sunil@timeandcools.com', specialization: 'Gas Refill & Cleaning', status: 'Busy', rating: 4.6, completedJobs: 210 },
  { id: 't3', name: 'Ankit Sharma', phone: '+91 9333333333', email: 'ankit@timeandcools.com', specialization: 'PCB & Electronics', status: 'Available', rating: 4.9, completedJobs: 180 },
  { id: 't4', name: 'Deepak Singh', phone: '+91 9444444444', email: 'deepak@timeandcools.com', specialization: 'General Maintenance', status: 'Off Duty', rating: 4.5, completedJobs: 150 },
];

// ── BOOKINGS ──────────────────────────────────────────────
export let bookings: Booking[] = [
  { id: 'bk001', userId: 'user-001', userName: 'Raj Kumar', userPhone: '+91 9123456789', userEmail: 'raj@example.com', serviceId: 's2', serviceName: 'AC Repair', date: '2024-12-20', time: '10:00 AM', address: '123, Andheri West, Mumbai', status: 'Completed', amount: 500, technicianId: 't1', technicianName: 'Ravi Patel', createdAt: '2024-12-18', type: 'Service' },
  { id: 'bk002', userId: 'user-001', userName: 'Raj Kumar', userPhone: '+91 9123456789', userEmail: 'raj@example.com', serviceId: 's3', serviceName: 'Gas Refill', date: '2025-01-15', time: '02:00 PM', address: '123, Andheri West, Mumbai', status: 'In Progress', amount: 1200, technicianId: 't2', technicianName: 'Sunil Kumar', createdAt: '2025-01-10', type: 'Service' },
  { id: 'bk003', userId: 'user-002', userName: 'Priya Sharma', userPhone: '+91 9988776655', userEmail: 'priya@example.com', serviceId: 's1', serviceName: 'AC Installation', date: '2025-01-18', time: '11:00 AM', address: '456, Bandra, Mumbai', status: 'Pending', amount: 1500, createdAt: '2025-01-12', type: 'Service' },
  { id: 'bk004', userId: 'user-001', userName: 'Raj Kumar', userPhone: '+91 9123456789', userEmail: 'raj@example.com', serviceId: 'amc6', serviceName: '6 Months AMC Plan', date: '2025-02-01', time: '10:00 AM', address: '123, Andheri West, Mumbai', status: 'Pending', amount: 3499, createdAt: '2025-01-20', type: 'AMC', amcPlanId: 'amc6' },
  { id: 'bk005', userId: 'user-002', userName: 'Priya Sharma', userPhone: '+91 9988776655', userEmail: 'priya@example.com', serviceId: 's4', serviceName: 'AC Deep Cleaning', date: '2025-01-25', time: '03:00 PM', address: '456, Bandra, Mumbai', status: 'Cancelled', amount: 800, createdAt: '2025-01-15', type: 'Service' },
  { id: 'bk006', userId: 'user-002', userName: 'Priya Sharma', userPhone: '+91 9988776655', userEmail: 'priya@example.com', serviceId: 's5', serviceName: 'AC Service (General)', date: '2024-11-10', time: '09:00 AM', address: '456, Bandra, Mumbai', status: 'Completed', amount: 400, technicianId: 't3', technicianName: 'Ankit Sharma', createdAt: '2024-11-08', type: 'Service' },
];

// ── AMC CONTRACTS ─────────────────────────────────────────
export let amcContracts: AMCContract[] = [
  { id: 'amc-c1', userId: 'user-001', userName: 'Raj Kumar', userPhone: '+91 9123456789', planId: 'amc6', planName: '6 Months Plan', startDate: '2024-08-01', endDate: '2025-01-31', status: 'Active', amount: 3499, servicesUsed: 3, servicesTotal: 4, nextServiceDate: '2025-01-28' },
  { id: 'amc-c2', userId: 'user-002', userName: 'Priya Sharma', userPhone: '+91 9988776655', planId: 'amc3', planName: '3 Months Plan', startDate: '2024-10-01', endDate: '2024-12-31', status: 'Expired', amount: 1999, servicesUsed: 2, servicesTotal: 2, nextServiceDate: '' },
];

// ── TESTIMONIALS ──────────────────────────────────────────
export let testimonials: Testimonial[] = [
  { id: 'tm1', name: 'Amit Verma', location: 'Andheri, Mumbai', rating: 5, comment: 'Excellent service! The technician was on time and very professional. My AC is working perfectly now. Highly recommend Time and Cools Care!', date: '2024-12-15', avatar: 'AV' },
  { id: 'tm2', name: 'Sunita Patel', location: 'Bandra, Mumbai', rating: 5, comment: 'Very happy with the AMC plan. They reminded me before the service due date and completed the work in under an hour. Great team!', date: '2024-11-20', avatar: 'SP' },
  { id: 'tm3', name: 'Rohit Mehta', location: 'Powai, Mumbai', rating: 4, comment: 'Good service at affordable prices. The gas refill was done quickly and the cooling is much better now. Will use again.', date: '2024-12-01', avatar: 'RM' },
  { id: 'tm4', name: 'Kavya Nair', location: 'Thane', rating: 5, comment: 'Booked the 1 Year AMC plan and it has been worth every rupee. Regular reminders, quick service, and very courteous staff!', date: '2024-10-18', avatar: 'KN' },
  { id: 'tm5', name: 'Manoj Gupta', location: 'Goregaon, Mumbai', rating: 5, comment: 'Professional installation of my new split AC. Clean work, no mess. The team explained everything clearly. 5 stars!', date: '2024-12-28', avatar: 'MG' },
];

// ── COMPLAINTS ────────────────────────────────────────────
export let complaints: Complaint[] = [
  { id: 'cp1', userId: 'user-001', userName: 'Raj Kumar', bookingId: 'bk002', subject: 'Cooling not effective after service', description: 'The gas was refilled but cooling is still not optimal.', status: 'In Progress', createdAt: '2025-01-16' },
];

// ── CRUD OPERATIONS ───────────────────────────────────────
export function addService(s: Omit<Service, 'id'>): Service {
  const newS: Service = { ...s, id: `s${Date.now()}` };
  services = [...services, newS];
  return newS;
}
export function updateService(id: string, s: Partial<Service>) {
  services = services.map(x => x.id === id ? { ...x, ...s } : x);
}
export function deleteService(id: string) {
  services = services.filter(x => x.id !== id);
}

export function addBooking(b: Omit<Booking, 'id' | 'createdAt'>): Booking {
  const newB: Booking = { ...b, id: `bk${Date.now()}`, createdAt: new Date().toISOString().split('T')[0] };
  bookings = [...bookings, newB];
  return newB;
}
export function updateBookingStatus(id: string, status: Booking['status'], technicianId?: string, technicianName?: string) {
  bookings = bookings.map(b => b.id === id ? { ...b, status, ...(technicianId ? { technicianId, technicianName } : {}) } : b);
}
export function deleteBooking(id: string) {
  bookings = bookings.filter(b => b.id !== id);
}

export function addAMCPlan(p: Omit<AMCPlan, 'id'>): AMCPlan {
  const newP: AMCPlan = { ...p, id: `amc${Date.now()}` };
  amcPlans = [...amcPlans, newP];
  return newP;
}
export function updateAMCPlan(id: string, p: Partial<AMCPlan>) {
  amcPlans = amcPlans.map(x => x.id === id ? { ...x, ...p } : x);
}
export function deleteAMCPlan(id: string) {
  amcPlans = amcPlans.filter(x => x.id !== id);
}

export function addComplaint(c: Omit<Complaint, 'id' | 'createdAt'>): Complaint {
  const newC: Complaint = { ...c, id: `cp${Date.now()}`, createdAt: new Date().toISOString().split('T')[0] };
  complaints = [...complaints, newC];
  return newC;
}

export function addTestimonial(t: Omit<Testimonial, 'id'>): Testimonial {
  const newT: Testimonial = { ...t, id: `tm${Date.now()}` };
  testimonials = [...testimonials, newT];
  return newT;
}
export function deleteTestimonial(id: string) {
  testimonials = testimonials.filter(t => t.id !== id);
}

export function getRevenueData() {
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
  return months.map((m, i) => ({
    month: m,
    revenue: [12000, 18000, 15000, 22000, 19000, 28000, 21000][i],
    bookings: [24, 36, 30, 44, 38, 56, 42][i],
  }));
}

export function getDashboardStats() {
  const completed = bookings.filter(b => b.status === 'Completed').length;
  const pending = bookings.filter(b => b.status === 'Pending').length;
  const inProgress = bookings.filter(b => b.status === 'In Progress').length;
  const cancelled = bookings.filter(b => b.status === 'Cancelled').length;
  const totalRevenue = bookings.filter(b => b.status === 'Completed').reduce((s, b) => s + b.amount, 0);
  const activeAMC = amcContracts.filter(a => a.status === 'Active').length;
  const expiringAMC = amcContracts.filter(a => {
    if (a.status !== 'Active') return false;
    const end = new Date(a.endDate);
    const now = new Date();
    const diff = (end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 30;
  }).length;
  return { completed, pending, inProgress, cancelled, totalRevenue, activeAMC, expiringAMC, total: bookings.length };
}
