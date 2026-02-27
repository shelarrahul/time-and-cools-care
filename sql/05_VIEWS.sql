-- ============================================================
--  TIME AND COOLS CARE — MS SQL SERVER DATABASE SETUP
--  Script 05: Views (for Admin Dashboard, Reports, etc.)
-- ============================================================

USE TimeAndCoolsCare;
GO

-- ── vw_AdminDashboard ─────────────────────────────────────────
-- Single-row summary for admin home page
CREATE OR ALTER VIEW vw_AdminDashboard AS
SELECT
    (SELECT COUNT(*) FROM Bookings)                                         AS TotalBookings,
    (SELECT COUNT(*) FROM Bookings WHERE Status = 'Pending')               AS PendingBookings,
    (SELECT COUNT(*) FROM Bookings WHERE Status = 'In Progress')           AS InProgressBookings,
    (SELECT COUNT(*) FROM Bookings WHERE Status = 'Completed')             AS CompletedBookings,
    (SELECT COUNT(*) FROM Bookings WHERE Status = 'Cancelled')             AS CancelledBookings,
    (SELECT ISNULL(SUM(FinalAmount),0) FROM Bookings WHERE Status='Completed') AS TotalRevenue,
    (SELECT COUNT(*) FROM AMCContracts WHERE Status = 'Active')            AS ActiveAMCContracts,
    (SELECT COUNT(*) FROM AMCContracts WHERE Status = 'Active'
        AND DATEDIFF(DAY, GETDATE(), EndDate) BETWEEN 0 AND 30)           AS ExpiringAMCIn30Days,
    (SELECT COUNT(*) FROM Users WHERE Role = 'user' AND IsActive = 1)     AS TotalCustomers,
    (SELECT COUNT(*) FROM Technicians WHERE IsActive = 1)                  AS TotalTechnicians,
    (SELECT COUNT(*) FROM Complaints WHERE Status IN ('Open','In Progress')) AS OpenComplaints;
GO

-- ── vw_BookingDetails ─────────────────────────────────────────
CREATE OR ALTER VIEW vw_BookingDetails AS
SELECT
    b.Id, b.UserId, b.UserName, b.UserPhone, b.UserEmail,
    b.ServiceId, b.ServiceName,
    b.BookingDate, b.BookingTime,
    b.Address, b.City, b.Pincode,
    b.Status, b.Amount, b.DiscountAmount, b.FinalAmount,
    b.PaymentStatus, b.PaymentMethod,
    b.TechnicianId, b.TechnicianName,
    b.BookingType, b.AMCPlanId,
    b.Notes, b.AdminNotes, b.CouponCode,
    b.Rating, b.Review,
    b.CreatedAt, b.UpdatedAt,
    s.Category          AS ServiceCategory,
    s.Duration          AS ServiceDuration,
    t.Phone             AS TechnicianPhone,
    t.Rating            AS TechnicianRating,
    u.City              AS UserCity
FROM Bookings b
LEFT JOIN Services   s ON b.ServiceId    = s.Id
LEFT JOIN Technicians t ON b.TechnicianId = t.Id
LEFT JOIN Users       u ON b.UserId       = u.Id;
GO

-- ── vw_RevenueByMonth ─────────────────────────────────────────
CREATE OR ALTER VIEW vw_RevenueByMonth AS
SELECT
    YEAR(CreatedAt)             AS YearNum,
    MONTH(CreatedAt)            AS MonthNum,
    DATENAME(MONTH, CreatedAt)  AS MonthName,
    FORMAT(CreatedAt,'yyyy-MM') AS YearMonth,
    COUNT(*)                    AS TotalBookings,
    SUM(FinalAmount)            AS TotalRevenue,
    SUM(CASE WHEN Status='Completed' THEN FinalAmount ELSE 0 END) AS CollectedRevenue,
    COUNT(CASE WHEN Status='Completed'  THEN 1 END) AS Completed,
    COUNT(CASE WHEN Status='Pending'    THEN 1 END) AS Pending,
    COUNT(CASE WHEN Status='Cancelled'  THEN 1 END) AS Cancelled
FROM Bookings
GROUP BY YEAR(CreatedAt), MONTH(CreatedAt),
         DATENAME(MONTH, CreatedAt), FORMAT(CreatedAt,'yyyy-MM');
GO

-- ── vw_ExpiringAMCContracts ───────────────────────────────────
CREATE OR ALTER VIEW vw_ExpiringAMCContracts AS
SELECT
    a.Id, a.UserId, a.UserName, a.UserPhone, a.UserEmail,
    a.PlanId, a.PlanName,
    a.StartDate, a.EndDate,
    DATEDIFF(DAY, GETDATE(), a.EndDate) AS DaysRemaining,
    a.Amount, a.ServicesUsed, a.ServicesTotal,
    a.NextServiceDate, a.Status,
    u.Address, u.City, u.Pincode
FROM AMCContracts a
JOIN Users u ON a.UserId = u.Id
WHERE a.Status = 'Active'
  AND DATEDIFF(DAY, GETDATE(), a.EndDate) BETWEEN 0 AND 30;
GO

-- ── vw_TechnicianPerformance ──────────────────────────────────
CREATE OR ALTER VIEW vw_TechnicianPerformance AS
SELECT
    t.Id, t.Name, t.Phone, t.Specialization, t.Status,
    t.Rating AS ProfileRating, t.CompletedJobs,
    COUNT(b.Id)                                        AS TotalAssigned,
    COUNT(CASE WHEN b.Status='Completed'  THEN 1 END)  AS Completed,
    COUNT(CASE WHEN b.Status='In Progress' THEN 1 END) AS InProgress,
    AVG(CAST(b.Rating AS FLOAT))                       AS AvgBookingRating,
    ISNULL(SUM(CASE WHEN b.Status='Completed' THEN b.FinalAmount END), 0) AS RevenueGenerated
FROM Technicians t
LEFT JOIN Bookings b ON t.Id = b.TechnicianId
GROUP BY t.Id, t.Name, t.Phone, t.Specialization,
         t.Status, t.Rating, t.CompletedJobs;
GO

-- ── vw_CustomerSummary ────────────────────────────────────────
CREATE OR ALTER VIEW vw_CustomerSummary AS
SELECT
    u.Id, u.Name, u.Email, u.Phone, u.City, u.JoinedDate, u.IsActive,
    COUNT(DISTINCT b.Id)                                           AS TotalBookings,
    COUNT(CASE WHEN b.Status='Completed' THEN 1 END)              AS CompletedBookings,
    ISNULL(SUM(CASE WHEN b.Status='Completed' THEN b.FinalAmount END),0) AS TotalSpent,
    MAX(b.CreatedAt)                                              AS LastBookingDate,
    (SELECT TOP 1 Status FROM AMCContracts WHERE UserId = u.Id
     ORDER BY CreatedAt DESC)                                     AS LatestAMCStatus
FROM Users u
LEFT JOIN Bookings b ON u.Id = b.UserId
WHERE u.Role = 'user'
GROUP BY u.Id, u.Name, u.Email, u.Phone, u.City, u.JoinedDate, u.IsActive;
GO

-- ── vw_ServicePopularity ──────────────────────────────────────
CREATE OR ALTER VIEW vw_ServicePopularity AS
SELECT
    s.Id, s.Name, s.Category, s.Price, s.IsActive,
    COUNT(b.Id)                                                   AS TotalBookings,
    COUNT(CASE WHEN b.Status='Completed' THEN 1 END)             AS CompletedBookings,
    ISNULL(AVG(CAST(b.Rating AS FLOAT)),0)                       AS AvgRating,
    ISNULL(SUM(CASE WHEN b.Status='Completed' THEN b.FinalAmount END),0) AS TotalRevenue
FROM Services s
LEFT JOIN Bookings b ON s.Id = b.ServiceId
GROUP BY s.Id, s.Name, s.Category, s.Price, s.IsActive;
GO

PRINT '✅ All views created successfully.';
GO
