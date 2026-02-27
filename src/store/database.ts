/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          TIME AND COOLS CARE — LOCAL DATABASE ENGINE            ║
 * ║  Simulates a real SQL database using localStorage persistence   ║
 * ║  All data survives page refresh / browser close & reopen        ║
 * ╚══════════════════════════════════════════════════════════════════╝
 *
 * TABLES (Collections):
 *   users          → registered accounts
 *   services       → AC service catalog
 *   amc_plans      → AMC plan definitions
 *   bookings       → service/AMC bookings
 *   amc_contracts  → active AMC contracts per user
 *   technicians    → field technician profiles
 *   testimonials   → customer reviews
 *   complaints     → support complaints
 *   notifications  → SMS/email notification log
 *   invoices       → generated invoice records
 *   coupons        → discount coupon codes
 *   service_areas  → operational pin codes / areas
 */

// ─────────────────────────────────────────────────────────────────────────────
// TYPE DEFINITIONS  (mirrors a relational schema)
// ─────────────────────────────────────────────────────────────────────────────

export interface DBUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;          // stored as plain-text for demo (hash in prod)
  role: 'admin' | 'user';
  avatar: string;
  address: string;
  city: string;
  pincode: string;
  joinedDate: string;        // ISO date string
  isActive: boolean;
  referralCode: string;
  referredBy?: string;
}

export interface DBService {
  id: string;
  name: string;
  description: string;
  price: number;
  discountedPrice?: number;
  duration: string;
  category: 'Installation' | 'Repair' | 'Gas' | 'Cleaning' | 'Maintenance' | 'Other';
  icon: string;
  popular: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface DBAMCPlan {
  id: string;
  name: string;
  duration: string;
  months: number;
  price: number;
  originalPrice?: number;
  features: string[];
  servicesIncluded: number;
  highlight: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface DBBooking {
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
  city: string;
  pincode: string;
  status: 'Pending' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled';
  amount: number;
  discountAmount: number;
  finalAmount: number;
  paymentStatus: 'Pending' | 'Paid' | 'Refunded';
  paymentMethod: 'UPI' | 'Card' | 'Net Banking' | 'Cash' | 'Pending';
  technicianId?: string;
  technicianName?: string;
  notes?: string;
  adminNotes?: string;
  couponCode?: string;
  type: 'Service' | 'AMC';
  amcPlanId?: string;
  createdAt: string;
  updatedAt: string;
  rating?: number;
  review?: string;
}

export interface DBAmcContract {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  planId: string;
  planName: string;
  bookingId: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Expired' | 'Cancelled' | 'Pending';
  amount: number;
  servicesUsed: number;
  servicesTotal: number;
  nextServiceDate: string;
  lastServiceDate?: string;
  autoRenew: boolean;
  createdAt: string;
}

export interface DBTechnician {
  id: string;
  name: string;
  phone: string;
  email: string;
  specialization: string;
  status: 'Available' | 'Busy' | 'Off Duty';
  rating: number;
  completedJobs: number;
  city: string;
  joinedDate: string;
  isActive: boolean;
  skills: string[];
}

export interface DBTestimonial {
  id: string;
  userId?: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  isApproved: boolean;
  bookingId?: string;
}

export interface DBComplaint {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  bookingId?: string;
  subject: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High';
  adminReply?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DBNotification {
  id: string;
  userId: string;
  userName: string;
  type: 'SMS' | 'Email' | 'WhatsApp';
  subject: string;
  message: string;
  status: 'Sent' | 'Failed' | 'Pending';
  sentAt: string;
}

export interface DBInvoice {
  id: string;
  invoiceNo: string;
  bookingId: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  userAddress: string;
  items: { description: string; qty: number; rate: number; amount: number }[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentStatus: 'Paid' | 'Unpaid' | 'Partial';
  issuedDate: string;
  dueDate: string;
}

export interface DBCoupon {
  id: string;
  code: string;
  description: string;
  discountType: 'Flat' | 'Percent';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  usageLimit: number;
  usedCount: number;
  validFrom: string;
  validTo: string;
  isActive: boolean;
}

export interface DBServiceArea {
  id: string;
  city: string;
  area: string;
  pincode: string;
  isActive: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// SEED DATA  (inserted once on first load)
// ─────────────────────────────────────────────────────────────────────────────

const SEED_USERS: DBUser[] = [
  {
    id: 'user-admin-001',
    name: 'Admin Manager',
    email: 'admin@timeandcools.com',
    phone: '+91 9876543210',
    password: 'admin123',
    role: 'admin',
    avatar: 'AM',
    address: 'Office, Andheri East',
    city: 'Mumbai',
    pincode: '400069',
    joinedDate: '2022-01-01',
    isActive: true,
    referralCode: 'ADMIN001',
  },
  {
    id: 'user-001',
    name: 'Raj Kumar',
    email: 'raj@example.com',
    phone: '+91 9123456789',
    password: 'user123',
    role: 'user',
    avatar: 'RK',
    address: '123, Andheri West',
    city: 'Mumbai',
    pincode: '400053',
    joinedDate: '2023-06-15',
    isActive: true,
    referralCode: 'RAJ2023',
  },
  {
    id: 'user-002',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    phone: '+91 9988776655',
    password: 'user123',
    role: 'user',
    avatar: 'PS',
    address: '456, Bandra West',
    city: 'Mumbai',
    pincode: '400050',
    joinedDate: '2023-09-20',
    isActive: true,
    referralCode: 'PRIYA2023',
  },
  {
    id: 'user-003',
    name: 'Amit Verma',
    email: 'amit@example.com',
    phone: '+91 9871234560',
    password: 'user123',
    role: 'user',
    avatar: 'AV',
    address: '78, Powai',
    city: 'Mumbai',
    pincode: '400076',
    joinedDate: '2024-01-10',
    isActive: true,
    referralCode: 'AMIT2024',
  },
];

const SEED_SERVICES: DBService[] = [
  { id: 's1', name: 'AC Installation', description: 'Professional AC installation with quality fittings and setup for all brands.', price: 1500, duration: '2-3 hrs', category: 'Installation', icon: '🔧', popular: true, isActive: true, createdAt: '2023-01-10' },
  { id: 's2', name: 'AC Repair', description: 'Expert diagnosis and repair for all AC brands and models.', price: 500, duration: '1-2 hrs', category: 'Repair', icon: '⚙️', popular: true, isActive: true, createdAt: '2023-01-10' },
  { id: 's3', name: 'Gas Refill (Recharge)', description: 'Refrigerant gas refill/recharge for optimal cooling performance.', price: 1200, duration: '1 hr', category: 'Gas', icon: '❄️', popular: true, isActive: true, createdAt: '2023-01-10' },
  { id: 's4', name: 'AC Deep Cleaning', description: 'Complete deep cleaning of indoor and outdoor units with jet wash.', price: 800, duration: '2 hrs', category: 'Cleaning', icon: '🧹', popular: false, isActive: true, createdAt: '2023-01-10' },
  { id: 's5', name: 'AC Service (General)', description: 'Routine maintenance and servicing for peak performance.', price: 400, duration: '1 hr', category: 'Maintenance', icon: '🛠️', popular: false, isActive: true, createdAt: '2023-01-10' },
  { id: 's6', name: 'Uninstallation & Shifting', description: 'Safe removal and professional reinstallation at your new location.', price: 1800, duration: '3-4 hrs', category: 'Installation', icon: '📦', popular: false, isActive: true, createdAt: '2023-01-10' },
  { id: 's7', name: 'Condenser Coil Cleaning', description: 'Thorough cleaning of condenser coils to improve efficiency and life.', price: 600, duration: '1.5 hrs', category: 'Cleaning', icon: '🌡️', popular: false, isActive: true, createdAt: '2023-02-01' },
  { id: 's8', name: 'PCB Board Repair', description: 'Circuit board diagnostics and repair by certified electronics technicians.', price: 2000, duration: '2-3 hrs', category: 'Repair', icon: '💡', popular: false, isActive: true, createdAt: '2023-02-15' },
];

const SEED_AMC_PLANS: DBAMCPlan[] = [
  {
    id: 'amc3', name: '3 Months Plan', duration: '3 Months', months: 3, price: 1999, originalPrice: 2499,
    features: ['2 Free Services', 'Priority Support', 'Gas Top-up Discount 10%', 'Free Inspection', 'WhatsApp Support'],
    servicesIncluded: 2, highlight: false, isActive: true, createdAt: '2023-01-10',
  },
  {
    id: 'amc6', name: '6 Months Plan', duration: '6 Months', months: 6, price: 3499, originalPrice: 4499,
    features: ['4 Free Services', 'Priority Support', 'Gas Top-up Discount 20%', 'Free Inspection', 'WhatsApp Support', 'Parts Discount 10%'],
    servicesIncluded: 4, highlight: true, isActive: true, createdAt: '2023-01-10',
  },
  {
    id: 'amc12', name: '1 Year Plan', duration: '1 Year', months: 12, price: 5999, originalPrice: 7999,
    features: ['8 Free Services', '24/7 Priority Support', 'Gas Top-up Discount 30%', 'Free Inspection', 'WhatsApp Support', 'Parts Discount 20%', 'Emergency Service'],
    servicesIncluded: 8, highlight: false, isActive: true, createdAt: '2023-01-10',
  },
];

const SEED_TECHNICIANS: DBTechnician[] = [
  { id: 't1', name: 'Ravi Patel', phone: '+91 9111111111', email: 'ravi@timeandcools.com', specialization: 'Installation & Repair', status: 'Available', rating: 4.8, completedJobs: 320, city: 'Mumbai', joinedDate: '2022-03-01', isActive: true, skills: ['Split AC', 'Window AC', 'Cassette AC'] },
  { id: 't2', name: 'Sunil Kumar', phone: '+91 9222222222', email: 'sunil@timeandcools.com', specialization: 'Gas Refill & Cleaning', status: 'Busy', rating: 4.6, completedJobs: 210, city: 'Mumbai', joinedDate: '2022-06-15', isActive: true, skills: ['Gas Refill', 'Deep Cleaning', 'Coil Cleaning'] },
  { id: 't3', name: 'Ankit Sharma', phone: '+91 9333333333', email: 'ankit@timeandcools.com', specialization: 'PCB & Electronics', status: 'Available', rating: 4.9, completedJobs: 180, city: 'Mumbai', joinedDate: '2022-09-01', isActive: true, skills: ['PCB Repair', 'Inverter AC', 'Compressor'] },
  { id: 't4', name: 'Deepak Singh', phone: '+91 9444444444', email: 'deepak@timeandcools.com', specialization: 'General Maintenance', status: 'Off Duty', rating: 4.5, completedJobs: 150, city: 'Thane', joinedDate: '2023-01-10', isActive: true, skills: ['Service', 'Maintenance', 'Inspection'] },
];

const SEED_BOOKINGS: DBBooking[] = [
  { id: 'bk001', userId: 'user-001', userName: 'Raj Kumar', userPhone: '+91 9123456789', userEmail: 'raj@example.com', serviceId: 's2', serviceName: 'AC Repair', date: '2024-12-20', time: '10:00 AM', address: '123, Andheri West', city: 'Mumbai', pincode: '400053', status: 'Completed', amount: 500, discountAmount: 0, finalAmount: 500, paymentStatus: 'Paid', paymentMethod: 'UPI', technicianId: 't1', technicianName: 'Ravi Patel', createdAt: '2024-12-18', updatedAt: '2024-12-20', type: 'Service', rating: 5, review: 'Excellent service!' },
  { id: 'bk002', userId: 'user-001', userName: 'Raj Kumar', userPhone: '+91 9123456789', userEmail: 'raj@example.com', serviceId: 's3', serviceName: 'Gas Refill', date: '2025-01-15', time: '02:00 PM', address: '123, Andheri West', city: 'Mumbai', pincode: '400053', status: 'In Progress', amount: 1200, discountAmount: 0, finalAmount: 1200, paymentStatus: 'Paid', paymentMethod: 'Card', technicianId: 't2', technicianName: 'Sunil Kumar', createdAt: '2025-01-10', updatedAt: '2025-01-15', type: 'Service' },
  { id: 'bk003', userId: 'user-002', userName: 'Priya Sharma', userPhone: '+91 9988776655', userEmail: 'priya@example.com', serviceId: 's1', serviceName: 'AC Installation', date: '2025-01-18', time: '11:00 AM', address: '456, Bandra West', city: 'Mumbai', pincode: '400050', status: 'Pending', amount: 1500, discountAmount: 0, finalAmount: 1500, paymentStatus: 'Pending', paymentMethod: 'Pending', createdAt: '2025-01-12', updatedAt: '2025-01-12', type: 'Service' },
  { id: 'bk004', userId: 'user-001', userName: 'Raj Kumar', userPhone: '+91 9123456789', userEmail: 'raj@example.com', serviceId: 'amc6', serviceName: '6 Months AMC Plan', date: '2025-02-01', time: '10:00 AM', address: '123, Andheri West', city: 'Mumbai', pincode: '400053', status: 'Confirmed', amount: 3499, discountAmount: 200, finalAmount: 3299, paymentStatus: 'Paid', paymentMethod: 'Net Banking', couponCode: 'SAVE200', createdAt: '2025-01-20', updatedAt: '2025-01-20', type: 'AMC', amcPlanId: 'amc6' },
  { id: 'bk005', userId: 'user-002', userName: 'Priya Sharma', userPhone: '+91 9988776655', userEmail: 'priya@example.com', serviceId: 's4', serviceName: 'AC Deep Cleaning', date: '2025-01-25', time: '03:00 PM', address: '456, Bandra West', city: 'Mumbai', pincode: '400050', status: 'Cancelled', amount: 800, discountAmount: 0, finalAmount: 800, paymentStatus: 'Refunded', paymentMethod: 'UPI', createdAt: '2025-01-15', updatedAt: '2025-01-16', type: 'Service' },
  { id: 'bk006', userId: 'user-002', userName: 'Priya Sharma', userPhone: '+91 9988776655', userEmail: 'priya@example.com', serviceId: 's5', serviceName: 'AC Service (General)', date: '2024-11-10', time: '09:00 AM', address: '456, Bandra West', city: 'Mumbai', pincode: '400050', status: 'Completed', amount: 400, discountAmount: 0, finalAmount: 400, paymentStatus: 'Paid', paymentMethod: 'Cash', technicianId: 't3', technicianName: 'Ankit Sharma', createdAt: '2024-11-08', updatedAt: '2024-11-10', type: 'Service', rating: 4, review: 'Good service, on time.' },
  { id: 'bk007', userId: 'user-003', userName: 'Amit Verma', userPhone: '+91 9871234560', userEmail: 'amit@example.com', serviceId: 's8', serviceName: 'PCB Board Repair', date: '2025-01-22', time: '01:00 PM', address: '78, Powai', city: 'Mumbai', pincode: '400076', status: 'Pending', amount: 2000, discountAmount: 0, finalAmount: 2000, paymentStatus: 'Pending', paymentMethod: 'Pending', createdAt: '2025-01-20', updatedAt: '2025-01-20', type: 'Service' },
  { id: 'bk008', userId: 'user-003', userName: 'Amit Verma', userPhone: '+91 9871234560', userEmail: 'amit@example.com', serviceId: 's7', serviceName: 'Condenser Coil Cleaning', date: '2024-12-05', time: '11:00 AM', address: '78, Powai', city: 'Mumbai', pincode: '400076', status: 'Completed', amount: 600, discountAmount: 0, finalAmount: 600, paymentStatus: 'Paid', paymentMethod: 'UPI', technicianId: 't1', technicianName: 'Ravi Patel', createdAt: '2024-12-03', updatedAt: '2024-12-05', type: 'Service', rating: 5, review: 'Very thorough cleaning. Highly recommended!' },
];

const SEED_AMC_CONTRACTS: DBAmcContract[] = [
  { id: 'amc-c1', userId: 'user-001', userName: 'Raj Kumar', userPhone: '+91 9123456789', userEmail: 'raj@example.com', planId: 'amc6', planName: '6 Months Plan', bookingId: 'bk004', startDate: '2025-02-01', endDate: '2025-07-31', status: 'Active', amount: 3499, servicesUsed: 1, servicesTotal: 4, nextServiceDate: '2025-04-01', lastServiceDate: '2025-02-01', autoRenew: false, createdAt: '2025-01-20' },
  { id: 'amc-c2', userId: 'user-002', userName: 'Priya Sharma', userPhone: '+91 9988776655', userEmail: 'priya@example.com', planId: 'amc3', planName: '3 Months Plan', bookingId: 'bk005', startDate: '2024-10-01', endDate: '2024-12-31', status: 'Expired', amount: 1999, servicesUsed: 2, servicesTotal: 2, nextServiceDate: '', lastServiceDate: '2024-12-15', autoRenew: false, createdAt: '2024-09-25' },
];

const SEED_TESTIMONIALS: DBTestimonial[] = [
  { id: 'tm1', userId: 'user-003', name: 'Amit Verma', location: 'Powai, Mumbai', rating: 5, comment: 'Excellent service! The technician was on time and very professional. My AC is working perfectly now. Highly recommend Time and Cools Care!', date: '2024-12-15', avatar: 'AV', isApproved: true, bookingId: 'bk008' },
  { id: 'tm2', userId: 'user-002', name: 'Priya Sharma', location: 'Bandra, Mumbai', rating: 5, comment: 'Very happy with the AMC plan. They reminded me before the service due date and completed the work in under an hour. Great team!', date: '2024-11-20', avatar: 'PS', isApproved: true, bookingId: 'bk006' },
  { id: 'tm3', name: 'Rohit Mehta', location: 'Powai, Mumbai', rating: 4, comment: 'Good service at affordable prices. The gas refill was done quickly and the cooling is much better now. Will use again.', date: '2024-12-01', avatar: 'RM', isApproved: true },
  { id: 'tm4', name: 'Kavya Nair', location: 'Thane', rating: 5, comment: 'Booked the 1 Year AMC plan and it has been worth every rupee. Regular reminders, quick service, and very courteous staff!', date: '2024-10-18', avatar: 'KN', isApproved: true },
  { id: 'tm5', name: 'Manoj Gupta', location: 'Goregaon, Mumbai', rating: 5, comment: 'Professional installation of my new split AC. Clean work, no mess. The team explained everything clearly. 5 stars!', date: '2024-12-28', avatar: 'MG', isApproved: true },
];

const SEED_COMPLAINTS: DBComplaint[] = [
  { id: 'cp1', userId: 'user-001', userName: 'Raj Kumar', userPhone: '+91 9123456789', bookingId: 'bk002', subject: 'Cooling not effective after service', description: 'The gas was refilled but cooling is still not optimal. Please look into this.', status: 'In Progress', priority: 'High', adminReply: 'We have assigned a senior technician to revisit. Will contact you shortly.', createdAt: '2025-01-16', updatedAt: '2025-01-17' },
];

const SEED_NOTIFICATIONS: DBNotification[] = [
  { id: 'n1', userId: 'user-001', userName: 'Raj Kumar', type: 'SMS', subject: 'Booking Confirmed', message: 'Your booking BK001 is confirmed for 20-Dec-2024 at 10:00 AM. Technician: Ravi Patel.', status: 'Sent', sentAt: '2024-12-18' },
  { id: 'n2', userId: 'user-001', userName: 'Raj Kumar', type: 'Email', subject: 'Service Completed', message: 'Your AC Repair service has been completed. Invoice attached.', status: 'Sent', sentAt: '2024-12-20' },
  { id: 'n3', userId: 'user-002', userName: 'Priya Sharma', type: 'WhatsApp', subject: 'AMC Reminder', message: 'Your AMC plan is expiring on 31-Dec-2024. Renew now to continue uninterrupted service.', status: 'Sent', sentAt: '2024-12-01' },
];

const SEED_INVOICES: DBInvoice[] = [
  {
    id: 'inv1', invoiceNo: 'TCC-2024-001', bookingId: 'bk001', userId: 'user-001',
    userName: 'Raj Kumar', userEmail: 'raj@example.com', userPhone: '+91 9123456789',
    userAddress: '123, Andheri West, Mumbai - 400053',
    items: [{ description: 'AC Repair Service', qty: 1, rate: 500, amount: 500 }],
    subtotal: 500, discount: 0, tax: 0, total: 500, paymentStatus: 'Paid',
    issuedDate: '2024-12-20', dueDate: '2024-12-20',
  },
  {
    id: 'inv2', invoiceNo: 'TCC-2024-002', bookingId: 'bk006', userId: 'user-002',
    userName: 'Priya Sharma', userEmail: 'priya@example.com', userPhone: '+91 9988776655',
    userAddress: '456, Bandra West, Mumbai - 400050',
    items: [{ description: 'AC General Service', qty: 1, rate: 400, amount: 400 }],
    subtotal: 400, discount: 0, tax: 0, total: 400, paymentStatus: 'Paid',
    issuedDate: '2024-11-10', dueDate: '2024-11-10',
  },
];

const SEED_COUPONS: DBCoupon[] = [
  { id: 'coup1', code: 'SAVE200', description: 'Flat ₹200 off on orders above ₹1000', discountType: 'Flat', discountValue: 200, minOrderValue: 1000, usageLimit: 100, usedCount: 15, validFrom: '2025-01-01', validTo: '2025-03-31', isActive: true },
  { id: 'coup2', code: 'AMC10', description: '10% off on any AMC Plan', discountType: 'Percent', discountValue: 10, minOrderValue: 0, maxDiscount: 500, usageLimit: 50, usedCount: 8, validFrom: '2025-01-01', validTo: '2025-06-30', isActive: true },
  { id: 'coup3', code: 'NEWUSER', description: 'Flat ₹100 off for new users', discountType: 'Flat', discountValue: 100, minOrderValue: 500, usageLimit: 200, usedCount: 43, validFrom: '2024-01-01', validTo: '2025-12-31', isActive: true },
];

const SEED_SERVICE_AREAS: DBServiceArea[] = [
  { id: 'sa1', city: 'Mumbai', area: 'Andheri West', pincode: '400053', isActive: true },
  { id: 'sa2', city: 'Mumbai', area: 'Andheri East', pincode: '400069', isActive: true },
  { id: 'sa3', city: 'Mumbai', area: 'Bandra', pincode: '400050', isActive: true },
  { id: 'sa4', city: 'Mumbai', area: 'Powai', pincode: '400076', isActive: true },
  { id: 'sa5', city: 'Mumbai', area: 'Goregaon', pincode: '400063', isActive: true },
  { id: 'sa6', city: 'Thane', area: 'Thane West', pincode: '400601', isActive: true },
  { id: 'sa7', city: 'Navi Mumbai', area: 'Vashi', pincode: '400703', isActive: true },
  { id: 'sa8', city: 'Pune', area: 'Baner', pincode: '411045', isActive: false },
];

// ─────────────────────────────────────────────────────────────────────────────
// DATABASE ENGINE  (localStorage-backed CRUD)
// ─────────────────────────────────────────────────────────────────────────────

const PREFIX = 'tcc_db_';

function loadTable<T>(table: string, seed: T[]): T[] {
  try {
    const raw = localStorage.getItem(PREFIX + table);
    if (raw) return JSON.parse(raw) as T[];
    // First load → seed it
    localStorage.setItem(PREFIX + table, JSON.stringify(seed));
    return seed;
  } catch {
    return seed;
  }
}

function saveTable<T>(table: string, data: T[]) {
  localStorage.setItem(PREFIX + table, JSON.stringify(data));
}

// ── Listeners for reactive updates ────────────────────────────────────────────
const listeners: Set<() => void> = new Set();
export function subscribeDB(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function notify() { listeners.forEach(fn => fn()); }

// ── Generic Table Class ────────────────────────────────────────────────────────
class Table<T extends { id: string }> {
  private name: string;
  private data: T[];

  constructor(name: string, seed: T[]) {
    this.name = name;
    this.data = loadTable<T>(name, seed);
  }

  all(): T[] { return [...this.data]; }

  find(id: string): T | undefined { return this.data.find(r => r.id === id); }

  where(predicate: (r: T) => boolean): T[] { return this.data.filter(predicate); }

  insert(record: T): T {
    this.data = [...this.data, record];
    saveTable(this.name, this.data);
    notify();
    return record;
  }

  update(id: string, patch: Partial<T>): T | null {
    let updated: T | null = null;
    this.data = this.data.map(r => {
      if (r.id === id) { updated = { ...r, ...patch }; return updated; }
      return r;
    });
    saveTable(this.name, this.data);
    notify();
    return updated;
  }

  delete(id: string): boolean {
    const before = this.data.length;
    this.data = this.data.filter(r => r.id !== id);
    saveTable(this.name, this.data);
    notify();
    return this.data.length < before;
  }

  count(): number { return this.data.length; }

  /** Reload from localStorage (call after external changes) */
  reload() { this.data = loadTable<T>(this.name, []); }

  /** Wipe & re-seed (useful for "Reset Demo Data" admin function) */
  reset(seed: T[]) {
    this.data = seed;
    saveTable(this.name, seed);
    notify();
  }
}

// ── Database instance ─────────────────────────────────────────────────────────
export const DB = {
  users:         new Table<DBUser>('users', SEED_USERS),
  services:      new Table<DBService>('services', SEED_SERVICES),
  amcPlans:      new Table<DBAMCPlan>('amc_plans', SEED_AMC_PLANS),
  bookings:      new Table<DBBooking>('bookings', SEED_BOOKINGS),
  amcContracts:  new Table<DBAmcContract>('amc_contracts', SEED_AMC_CONTRACTS),
  technicians:   new Table<DBTechnician>('technicians', SEED_TECHNICIANS),
  testimonials:  new Table<DBTestimonial>('testimonials', SEED_TESTIMONIALS),
  complaints:    new Table<DBComplaint>('complaints', SEED_COMPLAINTS),
  notifications: new Table<DBNotification>('notifications', SEED_NOTIFICATIONS),
  invoices:      new Table<DBInvoice>('invoices', SEED_INVOICES),
  coupons:       new Table<DBCoupon>('coupons', SEED_COUPONS),
  serviceAreas:  new Table<DBServiceArea>('service_areas', SEED_SERVICE_AREAS),
};

// ─────────────────────────────────────────────────────────────────────────────
// HELPER / BUSINESS-LOGIC FUNCTIONS
// ─────────────────────────────────────────────────────────────────────────────

/** Generate unique ID */
export function genId(prefix = 'id'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/** Dashboard stats for admin */
export function getAdminStats() {
  const all = DB.bookings.all();
  const completed  = all.filter(b => b.status === 'Completed');
  const pending    = all.filter(b => b.status === 'Pending');
  const inProgress = all.filter(b => b.status === 'In Progress');
  const cancelled  = all.filter(b => b.status === 'Cancelled');
  const totalRevenue = completed.reduce((s, b) => s + b.finalAmount, 0);
  const contracts  = DB.amcContracts.all();
  const activeAMC  = contracts.filter(a => a.status === 'Active').length;

  const now = new Date();
  const expiringAMC = contracts.filter(a => {
    if (a.status !== 'Active') return false;
    const diff = (new Date(a.endDate).getTime() - now.getTime()) / 86400000;
    return diff >= 0 && diff <= 30;
  });

  const revenueByMonth: Record<string, number> = {};
  all.filter(b => b.status === 'Completed').forEach(b => {
    const key = b.createdAt.slice(0, 7); // YYYY-MM
    revenueByMonth[key] = (revenueByMonth[key] || 0) + b.finalAmount;
  });

  return {
    totalBookings: all.length,
    completed: completed.length,
    pending: pending.length,
    inProgress: inProgress.length,
    cancelled: cancelled.length,
    totalRevenue,
    activeAMC,
    expiringAMC,
    totalCustomers: DB.users.where(u => u.role === 'user').length,
    totalTechnicians: DB.technicians.all().length,
    revenueByMonth,
  };
}

/** Revenue chart data (last 7 months) */
export function getRevenueChartData() {
  const result: { month: string; revenue: number; bookings: number }[] = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = d.toISOString().slice(0, 7);
    const monthLabel = d.toLocaleString('en-IN', { month: 'short' });
    const monthBookings = DB.bookings.where(b => b.createdAt.startsWith(key));
    const revenue = monthBookings.filter(b => b.status === 'Completed').reduce((s, b) => s + b.finalAmount, 0);
    result.push({ month: monthLabel, revenue, bookings: monthBookings.length });
  }
  return result;
}

/** User-specific stats */
export function getUserStats(userId: string) {
  const myBookings = DB.bookings.where(b => b.userId === userId);
  const myContract = DB.amcContracts.where(a => a.userId === userId && a.status === 'Active')[0];
  const completed  = myBookings.filter(b => b.status === 'Completed').length;
  const pending    = myBookings.filter(b => b.status === 'Pending' || b.status === 'In Progress').length;
  const totalSpent = myBookings.filter(b => b.status === 'Completed').reduce((s, b) => s + b.finalAmount, 0);
  return { myBookings, myContract, completed, pending, totalSpent };
}

/** Validate & apply coupon */
export function applyCoupon(code: string, orderAmount: number): { valid: boolean; discount: number; message: string } {
  const coupon = DB.coupons.where(c => c.code === code && c.isActive)[0];
  if (!coupon) return { valid: false, discount: 0, message: 'Invalid coupon code.' };
  const now = new Date().toISOString().split('T')[0];
  if (now < coupon.validFrom || now > coupon.validTo) return { valid: false, discount: 0, message: 'Coupon has expired.' };
  if (coupon.usedCount >= coupon.usageLimit) return { valid: false, discount: 0, message: 'Coupon usage limit reached.' };
  if (orderAmount < coupon.minOrderValue) return { valid: false, discount: 0, message: `Minimum order ₹${coupon.minOrderValue} required.` };
  let discount = coupon.discountType === 'Flat' ? coupon.discountValue : (orderAmount * coupon.discountValue) / 100;
  if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
  return { valid: true, discount, message: `Coupon applied! ₹${discount} discount.` };
}

/** Reset ALL tables to seed data */
export function resetDatabase() {
  DB.users.reset(SEED_USERS);
  DB.services.reset(SEED_SERVICES);
  DB.amcPlans.reset(SEED_AMC_PLANS);
  DB.bookings.reset(SEED_BOOKINGS);
  DB.amcContracts.reset(SEED_AMC_CONTRACTS);
  DB.technicians.reset(SEED_TECHNICIANS);
  DB.testimonials.reset(SEED_TESTIMONIALS);
  DB.complaints.reset(SEED_COMPLAINTS);
  DB.notifications.reset(SEED_NOTIFICATIONS);
  DB.invoices.reset(SEED_INVOICES);
  DB.coupons.reset(SEED_COUPONS);
  DB.serviceAreas.reset(SEED_SERVICE_AREAS);
}
