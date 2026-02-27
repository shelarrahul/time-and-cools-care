-- ============================================================
--  TIME AND COOLS CARE — MS SQL SERVER DATABASE SETUP
--  Script 03: Indexes, Constraints & Performance Tuning
-- ============================================================

USE TimeAndCoolsCare;
GO

-- ── Users ─────────────────────────────────────────────────────
CREATE INDEX IX_Users_Email       ON Users(Email);
CREATE INDEX IX_Users_Phone       ON Users(Phone);
CREATE INDEX IX_Users_Role        ON Users(Role);
CREATE INDEX IX_Users_IsActive    ON Users(IsActive);
CREATE INDEX IX_Users_ReferralCode ON Users(ReferralCode);
GO

-- ── Bookings ──────────────────────────────────────────────────
CREATE INDEX IX_Bookings_UserId        ON Bookings(UserId);
CREATE INDEX IX_Bookings_Status        ON Bookings(Status);
CREATE INDEX IX_Bookings_BookingDate   ON Bookings(BookingDate);
CREATE INDEX IX_Bookings_TechnicianId  ON Bookings(TechnicianId);
CREATE INDEX IX_Bookings_BookingType   ON Bookings(BookingType);
CREATE INDEX IX_Bookings_PaymentStatus ON Bookings(PaymentStatus);
CREATE INDEX IX_Bookings_CreatedAt     ON Bookings(CreatedAt);
-- Composite: user's bookings by status
CREATE INDEX IX_Bookings_User_Status   ON Bookings(UserId, Status);
GO

-- ── AMCContracts ──────────────────────────────────────────────
CREATE INDEX IX_AMCContracts_UserId    ON AMCContracts(UserId);
CREATE INDEX IX_AMCContracts_Status    ON AMCContracts(Status);
CREATE INDEX IX_AMCContracts_EndDate   ON AMCContracts(EndDate);
CREATE INDEX IX_AMCContracts_PlanId    ON AMCContracts(PlanId);
GO

-- ── Services ──────────────────────────────────────────────────
CREATE INDEX IX_Services_Category  ON Services(Category);
CREATE INDEX IX_Services_IsActive  ON Services(IsActive);
GO

-- ── Complaints ────────────────────────────────────────────────
CREATE INDEX IX_Complaints_UserId  ON Complaints(UserId);
CREATE INDEX IX_Complaints_Status  ON Complaints(Status);
GO

-- ── Notifications ─────────────────────────────────────────────
CREATE INDEX IX_Notifications_UserId ON Notifications(UserId);
CREATE INDEX IX_Notifications_Status ON Notifications(Status);
GO

-- ── Invoices ──────────────────────────────────────────────────
CREATE INDEX IX_Invoices_UserId     ON Invoices(UserId);
CREATE INDEX IX_Invoices_BookingId  ON Invoices(BookingId);
CREATE INDEX IX_Invoices_InvoiceNo  ON Invoices(InvoiceNo);
GO

-- ── Testimonials ──────────────────────────────────────────────
CREATE INDEX IX_Testimonials_IsApproved ON Testimonials(IsApproved);
GO

-- ── AuditLog ──────────────────────────────────────────────────
CREATE INDEX IX_AuditLog_UserId     ON AuditLog(UserId);
CREATE INDEX IX_AuditLog_Action     ON AuditLog(Action);
CREATE INDEX IX_AuditLog_CreatedAt  ON AuditLog(CreatedAt);
GO

PRINT '✅ Indexes created successfully.';
GO
