-- ============================================================
--  TIME AND COOLS CARE — MS SQL SERVER DATABASE SETUP
--  Script 04: Seed / Master Data
--  Passwords are BCrypt hashes of: admin123 / user123
-- ============================================================

USE TimeAndCoolsCare;
GO

-- ── Users ─────────────────────────────────────────────────────
INSERT INTO Users (Id, Name, Email, Phone, PasswordHash, Role, Avatar, Address, City, Pincode, JoinedDate, IsActive, ReferralCode)
VALUES
('user-admin-001', 'Admin Manager',  'admin@timeandcools.com', '+91 9876543210',
 '$2b$10$YourBCryptHashForAdmin123HereReplaceMe', 'admin', 'AM',
 'Office, Andheri East', 'Mumbai', '400069', '2022-01-01', 1, 'ADMIN001'),

('user-001', 'Raj Kumar',   'raj@example.com',   '+91 9123456789',
 '$2b$10$YourBCryptHashForUser123HereReplaceMe',  'user', 'RK',
 '123, Andheri West', 'Mumbai', '400053', '2023-06-15', 1, 'RAJ2023'),

('user-002', 'Priya Sharma', 'priya@example.com', '+91 9988776655',
 '$2b$10$YourBCryptHashForUser123HereReplaceMe',  'user', 'PS',
 '456, Bandra West', 'Mumbai', '400050', '2023-09-20', 1, 'PRIYA2023'),

('user-003', 'Amit Verma',  'amit@example.com',  '+91 9871234560',
 '$2b$10$YourBCryptHashForUser123HereReplaceMe',  'user', 'AV',
 '78, Powai', 'Mumbai', '400076', '2024-01-10', 1, 'AMIT2024');
GO

-- ── Services ──────────────────────────────────────────────────
INSERT INTO Services (Id, Name, Description, Price, Duration, Category, Icon, IsPopular, IsActive, CreatedAt)
VALUES
('s1','AC Installation',         'Professional AC installation with quality fittings and setup for all brands.', 1500, '2-3 hrs',  'Installation', N'🔧', 1, 1, '2023-01-10'),
('s2','AC Repair',               'Expert diagnosis and repair for all AC brands and models.',                     500,  '1-2 hrs',  'Repair',       N'⚙️', 1, 1, '2023-01-10'),
('s3','Gas Refill (Recharge)',   'Refrigerant gas refill/recharge for optimal cooling performance.',             1200, '1 hr',     'Gas',          N'❄️', 1, 1, '2023-01-10'),
('s4','AC Deep Cleaning',        'Complete deep cleaning of indoor and outdoor units with jet wash.',            800,  '2 hrs',    'Cleaning',     N'🧹', 0, 1, '2023-01-10'),
('s5','AC Service (General)',    'Routine maintenance and servicing for peak performance.',                       400,  '1 hr',     'Maintenance',  N'🛠️', 0, 1, '2023-01-10'),
('s6','Uninstallation & Shifting','Safe removal and professional reinstallation at your new location.',          1800, '3-4 hrs',  'Installation', N'📦', 0, 1, '2023-01-10'),
('s7','Condenser Coil Cleaning', 'Thorough cleaning of condenser coils to improve efficiency and life.',        600,  '1.5 hrs',  'Cleaning',     N'🌡️', 0, 1, '2023-02-01'),
('s8','PCB Board Repair',        'Circuit board diagnostics and repair by certified electronics technicians.',  2000, '2-3 hrs',  'Repair',       N'💡', 0, 1, '2023-02-15');
GO

-- ── AMC Plans ─────────────────────────────────────────────────
INSERT INTO AMCPlans (Id, Name, Duration, Months, Price, OriginalPrice, ServicesIncluded, IsHighlight, IsActive, CreatedAt)
VALUES
('amc3',  '3 Months Plan', '3 Months', 3,  1999, 2499, 2, 0, 1, '2023-01-10'),
('amc6',  '6 Months Plan', '6 Months', 6,  3499, 4499, 4, 1, 1, '2023-01-10'),
('amc12', '1 Year Plan',   '1 Year',  12,  5999, 7999, 8, 0, 1, '2023-01-10');
GO

-- AMC Plan Features
INSERT INTO AMCPlanFeatures (PlanId, Feature, SortOrder) VALUES
-- 3 Month Plan
('amc3', '2 Free Services',           1),
('amc3', 'Priority Support',          2),
('amc3', 'Gas Top-up Discount 10%',   3),
('amc3', 'Free Inspection',           4),
('amc3', 'WhatsApp Support',          5),
-- 6 Month Plan
('amc6', '4 Free Services',           1),
('amc6', 'Priority Support',          2),
('amc6', 'Gas Top-up Discount 20%',   3),
('amc6', 'Free Inspection',           4),
('amc6', 'WhatsApp Support',          5),
('amc6', 'Parts Discount 10%',        6),
-- 1 Year Plan
('amc12','8 Free Services',           1),
('amc12','24/7 Priority Support',     2),
('amc12','Gas Top-up Discount 30%',   3),
('amc12','Free Inspection',           4),
('amc12','WhatsApp Support',          5),
('amc12','Parts Discount 20%',        6),
('amc12','Emergency Service',         7);
GO

-- ── Technicians ───────────────────────────────────────────────
INSERT INTO Technicians (Id, Name, Phone, Email, Specialization, Status, Rating, CompletedJobs, City, JoinedDate, IsActive)
VALUES
('t1','Ravi Patel',   '+91 9111111111','ravi@timeandcools.com',  'Installation & Repair','Available', 4.8, 320,'Mumbai','2022-03-01',1),
('t2','Sunil Kumar',  '+91 9222222222','sunil@timeandcools.com', 'Gas Refill & Cleaning','Busy',      4.6, 210,'Mumbai','2022-06-15',1),
('t3','Ankit Sharma', '+91 9333333333','ankit@timeandcools.com', 'PCB & Electronics',    'Available', 4.9, 180,'Mumbai','2022-09-01',1),
('t4','Deepak Singh', '+91 9444444444','deepak@timeandcools.com','General Maintenance',  'Off Duty',  4.5, 150,'Thane', '2023-01-10',1);
GO

INSERT INTO TechnicianSkills (TechnicianId, Skill) VALUES
('t1','Split AC'),('t1','Window AC'),('t1','Cassette AC'),
('t2','Gas Refill'),('t2','Deep Cleaning'),('t2','Coil Cleaning'),
('t3','PCB Repair'),('t3','Inverter AC'),('t3','Compressor'),
('t4','Service'),('t4','Maintenance'),('t4','Inspection');
GO

-- ── Service Areas ─────────────────────────────────────────────
INSERT INTO ServiceAreas (Id, City, Area, Pincode, IsActive) VALUES
('sa1','Mumbai',     'Andheri West','400053',1),
('sa2','Mumbai',     'Andheri East','400069',1),
('sa3','Mumbai',     'Bandra',      '400050',1),
('sa4','Mumbai',     'Powai',       '400076',1),
('sa5','Mumbai',     'Goregaon',    '400063',1),
('sa6','Thane',      'Thane West',  '400601',1),
('sa7','Navi Mumbai','Vashi',       '400703',1),
('sa8','Pune',       'Baner',       '411045',0);
GO

-- ── Coupons ───────────────────────────────────────────────────
INSERT INTO Coupons (Id, Code, Description, DiscountType, DiscountValue, MinOrderValue, MaxDiscount, UsageLimit, UsedCount, ValidFrom, ValidTo, IsActive)
VALUES
('coup1','SAVE200', 'Flat ₹200 off on orders above ₹1000', 'Flat',    200, 1000, NULL, 100, 15, '2025-01-01','2025-03-31',1),
('coup2','AMC10',   '10% off on any AMC Plan',              'Percent',  10,    0,  500,  50,  8, '2025-01-01','2025-06-30',1),
('coup3','NEWUSER', 'Flat ₹100 off for new users',          'Flat',    100,  500, NULL, 200, 43, '2024-01-01','2025-12-31',1);
GO

-- ── Bookings ──────────────────────────────────────────────────
INSERT INTO Bookings
(Id, UserId, UserName, UserPhone, UserEmail, ServiceId, ServiceName, BookingDate, BookingTime,
 Address, City, Pincode, Status, Amount, DiscountAmount, FinalAmount,
 PaymentStatus, PaymentMethod, TechnicianId, TechnicianName, BookingType, Rating, Review, CreatedAt, UpdatedAt)
VALUES
('bk001','user-001','Raj Kumar',  '+91 9123456789','raj@example.com',
 's2','AC Repair','2024-12-20','10:00 AM','123, Andheri West','Mumbai','400053',
 'Completed',500,0,500,'Paid','UPI','t1','Ravi Patel','Service',5,'Excellent service!','2024-12-18','2024-12-20'),

('bk002','user-001','Raj Kumar',  '+91 9123456789','raj@example.com',
 's3','Gas Refill','2025-01-15','02:00 PM','123, Andheri West','Mumbai','400053',
 'In Progress',1200,0,1200,'Paid','Card','t2','Sunil Kumar','Service',NULL,NULL,'2025-01-10','2025-01-15'),

('bk003','user-002','Priya Sharma','+91 9988776655','priya@example.com',
 's1','AC Installation','2025-01-18','11:00 AM','456, Bandra West','Mumbai','400050',
 'Pending',1500,0,1500,'Pending','Pending',NULL,NULL,'Service',NULL,NULL,'2025-01-12','2025-01-12'),

('bk004','user-001','Raj Kumar',  '+91 9123456789','raj@example.com',
 'amc6','6 Months AMC Plan','2025-02-01','10:00 AM','123, Andheri West','Mumbai','400053',
 'Confirmed',3499,200,3299,'Paid','Net Banking',NULL,NULL,'AMC',NULL,NULL,'2025-01-20','2025-01-20'),

('bk005','user-002','Priya Sharma','+91 9988776655','priya@example.com',
 's4','AC Deep Cleaning','2025-01-25','03:00 PM','456, Bandra West','Mumbai','400050',
 'Cancelled',800,0,800,'Refunded','UPI',NULL,NULL,'Service',NULL,NULL,'2025-01-15','2025-01-16'),

('bk006','user-002','Priya Sharma','+91 9988776655','priya@example.com',
 's5','AC Service (General)','2024-11-10','09:00 AM','456, Bandra West','Mumbai','400050',
 'Completed',400,0,400,'Paid','Cash','t3','Ankit Sharma','Service',4,'Good service, on time.','2024-11-08','2024-11-10'),

('bk007','user-003','Amit Verma', '+91 9871234560','amit@example.com',
 's8','PCB Board Repair','2025-01-22','01:00 PM','78, Powai','Mumbai','400076',
 'Pending',2000,0,2000,'Pending','Pending',NULL,NULL,'Service',NULL,NULL,'2025-01-20','2025-01-20'),

('bk008','user-003','Amit Verma', '+91 9871234560','amit@example.com',
 's7','Condenser Coil Cleaning','2024-12-05','11:00 AM','78, Powai','Mumbai','400076',
 'Completed',600,0,600,'Paid','UPI','t1','Ravi Patel','Service',5,'Very thorough cleaning. Highly recommended!','2024-12-03','2024-12-05');
GO

-- ── AMC Contracts ─────────────────────────────────────────────
INSERT INTO AMCContracts
(Id, UserId, UserName, UserPhone, UserEmail, PlanId, PlanName, BookingId,
 StartDate, EndDate, Status, Amount, ServicesUsed, ServicesTotal, NextServiceDate, LastServiceDate, AutoRenew, CreatedAt)
VALUES
('amc-c1','user-001','Raj Kumar','+91 9123456789','raj@example.com',
 'amc6','6 Months Plan','bk004','2025-02-01','2025-07-31',
 'Active',3499,1,4,'2025-04-01','2025-02-01',0,'2025-01-20'),

('amc-c2','user-002','Priya Sharma','+91 9988776655','priya@example.com',
 'amc3','3 Months Plan','bk005','2024-10-01','2024-12-31',
 'Expired',1999,2,2,NULL,'2024-12-15',0,'2024-09-25');
GO

-- ── Invoices ──────────────────────────────────────────────────
INSERT INTO Invoices (Id, InvoiceNo, BookingId, UserId, UserName, UserEmail, UserPhone, UserAddress, Subtotal, Discount, Tax, Total, PaymentStatus, IssuedDate, DueDate)
VALUES
('inv1','TCC-2024-001','bk001','user-001','Raj Kumar','raj@example.com','+91 9123456789','123, Andheri West, Mumbai - 400053',500,0,0,500,'Paid','2024-12-20','2024-12-20'),
('inv2','TCC-2024-002','bk006','user-002','Priya Sharma','priya@example.com','+91 9988776655','456, Bandra West, Mumbai - 400050',400,0,0,400,'Paid','2024-11-10','2024-11-10');
GO

INSERT INTO InvoiceItems (InvoiceId, Description, Qty, Rate, Amount) VALUES
('inv1','AC Repair Service',    1, 500, 500),
('inv2','AC General Service',   1, 400, 400);
GO

-- ── Testimonials ──────────────────────────────────────────────
INSERT INTO Testimonials (Id, UserId, Name, Location, Rating, Comment, TestiDate, Avatar, IsApproved, BookingId)
VALUES
('tm1','user-003','Amit Verma',  'Powai, Mumbai', 5,'Excellent service! The technician was on time and very professional. My AC is working perfectly now. Highly recommend Time and Cools Care!','2024-12-15','AV',1,'bk008'),
('tm2','user-002','Priya Sharma','Bandra, Mumbai',5,'Very happy with the AMC plan. They reminded me before the service due date and completed the work in under an hour. Great team!',         '2024-11-20','PS',1,'bk006'),
('tm3',NULL,      'Rohit Mehta', 'Powai, Mumbai', 4,'Good service at affordable prices. The gas refill was done quickly and the cooling is much better now. Will use again.',                 '2024-12-01','RM',1,NULL),
('tm4',NULL,      'Kavya Nair',  'Thane',         5,'Booked the 1 Year AMC plan and it has been worth every rupee. Regular reminders, quick service, and very courteous staff!',             '2024-10-18','KN',1,NULL),
('tm5',NULL,      'Manoj Gupta', 'Goregaon, Mumbai',5,'Professional installation of my new split AC. Clean work, no mess. The team explained everything clearly. 5 stars!',                '2024-12-28','MG',1,NULL);
GO

-- ── Complaints ────────────────────────────────────────────────
INSERT INTO Complaints (Id, UserId, UserName, UserPhone, BookingId, Subject, Description, Status, Priority, AdminReply, CreatedAt, UpdatedAt)
VALUES
('cp1','user-001','Raj Kumar','+91 9123456789','bk002',
 'Cooling not effective after service',
 'The gas was refilled but cooling is still not optimal. Please look into this.',
 'In Progress','High',
 'We have assigned a senior technician to revisit. Will contact you shortly.',
 '2025-01-16','2025-01-17');
GO

-- ── Notifications ─────────────────────────────────────────────
INSERT INTO Notifications (Id, UserId, UserName, NotifType, Subject, Message, Status, SentAt)
VALUES
('n1','user-001','Raj Kumar',  'SMS',      'Booking Confirmed','Your booking BK001 is confirmed for 20-Dec-2024 at 10:00 AM. Technician: Ravi Patel.','Sent','2024-12-18'),
('n2','user-001','Raj Kumar',  'Email',    'Service Completed','Your AC Repair service has been completed. Invoice attached.',                         'Sent','2024-12-20'),
('n3','user-002','Priya Sharma','WhatsApp','AMC Reminder',     'Your AMC plan is expiring on 31-Dec-2024. Renew now to continue uninterrupted service.','Sent','2024-12-01');
GO

PRINT '✅ All seed data inserted successfully.';
GO
