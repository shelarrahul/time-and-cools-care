-- ============================================================
--  TIME AND COOLS CARE — MS SQL SERVER DATABASE SETUP
--  Script 09: Ready-to-Use API Queries
--  Copy-paste these directly into your Node.js / ASP.NET Core
-- ============================================================

USE TimeAndCoolsCare;
GO

-- ════════════════════════════════════════════════════════════
-- 🔐 AUTHENTICATION
-- ════════════════════════════════════════════════════════════

-- Get user by email (for login)
-- Used in: POST /api/auth/login
SELECT Id, Name, Email, Phone, PasswordHash, Role, Avatar, City, IsActive
FROM Users WHERE Email = @Email AND IsActive = 1;

-- Register new user
-- Used in: POST /api/auth/register
EXEC usp_RegisterUser
    @Id='user-new-001', @Name='Test User', @Email='test@example.com',
    @Phone='+91 9000000000', @PasswordHash='$2b$10$hashed...';

-- Update LastLoginAt
-- Used in: POST /api/auth/login (after success)
UPDATE Users SET LastLoginAt = GETUTCDATE() WHERE Id = @UserId;


-- ════════════════════════════════════════════════════════════
-- 📋 SERVICES
-- ════════════════════════════════════════════════════════════

-- Get all active services
-- Used in: GET /api/services
SELECT * FROM Services WHERE IsActive = 1 ORDER BY IsPopular DESC, Name;

-- Get service by ID
-- Used in: GET /api/services/:id
SELECT * FROM Services WHERE Id = @ServiceId;

-- Add new service (Admin)
-- Used in: POST /api/admin/services
INSERT INTO Services (Id, Name, Description, Price, DiscountedPrice, Duration, Category, Icon, IsPopular, IsActive, CreatedAt)
VALUES (@Id, @Name, @Description, @Price, @DiscountedPrice, @Duration, @Category, @Icon, @IsPopular, 1, GETUTCDATE());

-- Update service (Admin)
-- Used in: PUT /api/admin/services/:id
UPDATE Services SET
    Name=@Name, Description=@Description, Price=@Price,
    DiscountedPrice=@DiscountedPrice, Duration=@Duration,
    Category=@Category, IsPopular=@IsPopular, IsActive=@IsActive,
    UpdatedAt=GETUTCDATE()
WHERE Id=@Id;

-- Delete service (soft delete)
-- Used in: DELETE /api/admin/services/:id
UPDATE Services SET IsActive=0, UpdatedAt=GETUTCDATE() WHERE Id=@Id;


-- ════════════════════════════════════════════════════════════
-- 📋 AMC PLANS
-- ════════════════════════════════════════════════════════════

-- Get all AMC plans with features
-- Used in: GET /api/amc-plans
SELECT p.*, STRING_AGG(f.Feature, '||') AS Features
FROM AMCPlans p
LEFT JOIN AMCPlanFeatures f ON p.Id = f.PlanId
WHERE p.IsActive = 1
GROUP BY p.Id, p.Name, p.Duration, p.Months, p.Price, p.OriginalPrice,
         p.ServicesIncluded, p.IsHighlight, p.IsActive, p.CreatedAt, p.UpdatedAt
ORDER BY p.Months;

-- Get AMC plan by ID
-- Used in: GET /api/amc-plans/:id
SELECT p.*, f.Feature
FROM AMCPlans p
LEFT JOIN AMCPlanFeatures f ON p.Id = f.PlanId
WHERE p.Id = @PlanId
ORDER BY f.SortOrder;


-- ════════════════════════════════════════════════════════════
-- 📅 BOOKINGS
-- ════════════════════════════════════════════════════════════

-- Create booking
-- Used in: POST /api/bookings
EXEC usp_CreateBooking
    @Id='bk-new-001', @UserId='user-001', @ServiceId='s2',
    @ServiceName='AC Repair', @BookingDate='2025-03-01', @BookingTime='10:00 AM',
    @Address='123, Test Street', @City='Mumbai', @Pincode='400001',
    @Amount=500, @DiscountAmount=0, @PaymentMethod='UPI', @BookingType='Service';

-- Get all bookings (Admin)
-- Used in: GET /api/admin/bookings?status=Pending&from=2025-01-01&to=2025-03-31
SELECT * FROM vw_BookingDetails
WHERE (@Status IS NULL OR Status = @Status)
  AND (@FromDate IS NULL OR CAST(CreatedAt AS DATE) >= @FromDate)
  AND (@ToDate   IS NULL OR CAST(CreatedAt AS DATE) <= @ToDate)
ORDER BY CreatedAt DESC;

-- Get user's bookings
-- Used in: GET /api/user/bookings
SELECT * FROM vw_BookingDetails
WHERE UserId = @UserId
ORDER BY CreatedAt DESC;

-- Update booking status (Admin)
-- Used in: PUT /api/admin/bookings/:id/status
EXEC usp_UpdateBookingStatus
    @BookingId='bk001', @Status='Completed',
    @TechnicianId='t1', @AdminNotes='Work done successfully.', @UpdatedBy='user-admin-001';

-- Cancel booking (User)
-- Used in: PUT /api/user/bookings/:id/cancel
UPDATE Bookings SET
    Status='Cancelled', PaymentStatus=CASE WHEN PaymentStatus='Paid' THEN 'Refunded' ELSE PaymentStatus END,
    UpdatedAt=GETUTCDATE()
WHERE Id=@BookingId AND UserId=@UserId AND Status IN ('Pending','Confirmed');

-- Submit review
-- Used in: PUT /api/user/bookings/:id/review
UPDATE Bookings SET Rating=@Rating, Review=@Review, UpdatedAt=GETUTCDATE()
WHERE Id=@BookingId AND UserId=@UserId AND Status='Completed' AND Rating IS NULL;


-- ════════════════════════════════════════════════════════════
-- 🛡️ AMC CONTRACTS
-- ════════════════════════════════════════════════════════════

-- Get user's AMC contracts
-- Used in: GET /api/user/amc
SELECT ac.*, p.Duration, p.Price AS PlanPrice
FROM AMCContracts ac
JOIN AMCPlans p ON ac.PlanId = p.Id
WHERE ac.UserId = @UserId
ORDER BY ac.CreatedAt DESC;

-- Get all AMC contracts (Admin)
-- Used in: GET /api/admin/amc-contracts
SELECT * FROM vw_ExpiringAMCContracts
UNION ALL
SELECT ac.Id,ac.UserId,ac.UserName,ac.UserPhone,ac.UserEmail,ac.PlanId,ac.PlanName,
       ac.StartDate,ac.EndDate,
       DATEDIFF(DAY,GETDATE(),ac.EndDate),
       ac.Amount,ac.ServicesUsed,ac.ServicesTotal,ac.NextServiceDate,ac.Status,
       u.Address,u.City,u.Pincode
FROM AMCContracts ac
JOIN Users u ON ac.UserId=u.Id
WHERE ac.Status NOT IN ('Active') OR DATEDIFF(DAY,GETDATE(),ac.EndDate) > 30
ORDER BY Status,EndDate;

-- Create AMC contract after booking
-- Used in: POST /api/user/amc (internally called after AMC booking)
EXEC usp_CreateAMCContract @Id='amc-new-001', @UserId='user-001', @PlanId='amc6', @BookingId='bk004';

-- Renew AMC
-- Used in: POST /api/user/amc/:id/renew
EXEC usp_RenewAMCContract @ContractId='amc-c2', @NewPlanId='amc6';


-- ════════════════════════════════════════════════════════════
-- 👨‍🔧 TECHNICIANS
-- ════════════════════════════════════════════════════════════

-- Get all technicians
-- Used in: GET /api/admin/technicians
SELECT t.*, STRING_AGG(s.Skill, ', ') AS Skills
FROM Technicians t
LEFT JOIN TechnicianSkills s ON t.Id = s.TechnicianId
GROUP BY t.Id,t.Name,t.Phone,t.Email,t.Specialization,t.Status,
         t.Rating,t.CompletedJobs,t.City,t.JoinedDate,t.IsActive,t.CreatedAt,t.UpdatedAt
ORDER BY t.Status,t.Rating DESC;

-- Get available technicians
-- Used in: GET /api/admin/technicians?status=Available
SELECT * FROM Technicians WHERE Status='Available' AND IsActive=1 ORDER BY Rating DESC;

-- Update technician status
-- Used in: PUT /api/admin/technicians/:id/status
UPDATE Technicians SET Status=@Status, UpdatedAt=GETUTCDATE() WHERE Id=@Id;


-- ════════════════════════════════════════════════════════════
-- 👥 CUSTOMERS
-- ════════════════════════════════════════════════════════════

-- Get all customers (Admin)
-- Used in: GET /api/admin/customers
SELECT * FROM vw_CustomerSummary ORDER BY JoinedDate DESC;

-- Get customer detail with bookings
-- Used in: GET /api/admin/customers/:id
SELECT u.Id,u.Name,u.Email,u.Phone,u.City,u.Address,u.JoinedDate,u.IsActive
FROM Users u WHERE u.Id=@UserId;

SELECT * FROM vw_BookingDetails WHERE UserId=@UserId ORDER BY CreatedAt DESC;

-- Deactivate customer
-- Used in: PUT /api/admin/customers/:id/deactivate
UPDATE Users SET IsActive=0, UpdatedAt=GETUTCDATE() WHERE Id=@UserId AND Role='user';


-- ════════════════════════════════════════════════════════════
-- 📊 DASHBOARD & REPORTS
-- ════════════════════════════════════════════════════════════

-- Admin dashboard
-- Used in: GET /api/admin/dashboard
EXEC usp_GetAdminDashboard @FilterMonths=12;

-- User dashboard
-- Used in: GET /api/user/dashboard
EXEC usp_GetUserDashboard @UserId='user-001';

-- Revenue report
-- Used in: GET /api/admin/reports/revenue
EXEC usp_GenerateReport @ReportType='Revenue', @FromDate='2025-01-01', @ToDate='2025-12-31';

-- Bookings report
EXEC usp_GenerateReport @ReportType='Bookings', @FromDate='2025-01-01', @ToDate='2025-03-31';

-- Technician performance report
EXEC usp_GenerateReport @ReportType='Technicians';

-- Service popularity report
EXEC usp_GenerateReport @ReportType='Services';


-- ════════════════════════════════════════════════════════════
-- 🏷️ COUPONS
-- ════════════════════════════════════════════════════════════

-- Validate and apply coupon
-- Used in: POST /api/coupons/validate
EXEC usp_ApplyCoupon @Code='SAVE200', @OrderAmount=1500;

-- Get all coupons (Admin)
-- Used in: GET /api/admin/coupons
SELECT * FROM Coupons ORDER BY IsActive DESC, ValidTo;

-- Add coupon
-- Used in: POST /api/admin/coupons
INSERT INTO Coupons (Id,Code,Description,DiscountType,DiscountValue,MinOrderValue,MaxDiscount,UsageLimit,ValidFrom,ValidTo,IsActive)
VALUES (@Id,@Code,@Desc,@Type,@Value,@MinOrder,@MaxDisc,@Limit,@From,@To,1);


-- ════════════════════════════════════════════════════════════
-- 📣 COMPLAINTS
-- ════════════════════════════════════════════════════════════

-- Submit complaint
-- Used in: POST /api/user/complaints
EXEC usp_SubmitComplaint
    @Id='cp-new-001', @UserId='user-001', @BookingId='bk002',
    @Subject='Cooling issue', @Description='AC not cooling properly.', @Priority='High';

-- Get all complaints (Admin)
-- Used in: GET /api/admin/complaints
SELECT c.*, b.ServiceName, b.BookingDate
FROM Complaints c
LEFT JOIN Bookings b ON c.BookingId=b.Id
ORDER BY c.Priority DESC, c.CreatedAt;

-- Reply to complaint (Admin)
-- Used in: PUT /api/admin/complaints/:id/reply
UPDATE Complaints SET
    AdminReply=@Reply, Status='In Progress', UpdatedAt=GETUTCDATE()
WHERE Id=@ComplaintId;

-- Get user's complaints
-- Used in: GET /api/user/complaints
SELECT c.*, b.ServiceName FROM Complaints c
LEFT JOIN Bookings b ON c.BookingId=b.Id
WHERE c.UserId=@UserId ORDER BY c.CreatedAt DESC;


-- ════════════════════════════════════════════════════════════
-- 📜 INVOICES
-- ════════════════════════════════════════════════════════════

-- Get invoices for user
-- Used in: GET /api/user/invoices
SELECT i.*, ii.Description,ii.Qty,ii.Rate,ii.Amount AS ItemAmount
FROM Invoices i
JOIN InvoiceItems ii ON i.Id=ii.InvoiceId
WHERE i.UserId=@UserId ORDER BY i.IssuedDate DESC;

-- Get invoice by ID
-- Used in: GET /api/invoices/:id
SELECT i.*,ii.Description,ii.Qty,ii.Rate,ii.Amount AS ItemAmount
FROM Invoices i
JOIN InvoiceItems ii ON i.Id=ii.InvoiceId
WHERE i.Id=@InvoiceId;


-- ════════════════════════════════════════════════════════════
-- ⭐ TESTIMONIALS
-- ════════════════════════════════════════════════════════════

-- Get approved testimonials (Public)
-- Used in: GET /api/testimonials
SELECT * FROM Testimonials WHERE IsApproved=1 ORDER BY TestiDate DESC;

-- Approve testimonial (Admin)
-- Used in: PUT /api/admin/testimonials/:id/approve
UPDATE Testimonials SET IsApproved=1 WHERE Id=@Id;

-- Delete testimonial (Admin)
-- Used in: DELETE /api/admin/testimonials/:id
DELETE FROM Testimonials WHERE Id=@Id;


-- ════════════════════════════════════════════════════════════
-- 🗺️ SERVICE AREAS
-- ════════════════════════════════════════════════════════════

-- Get active service areas
-- Used in: GET /api/service-areas
SELECT * FROM ServiceAreas WHERE IsActive=1 ORDER BY City,Area;

-- Check if pincode is serviceable
-- Used in: GET /api/service-areas/check?pincode=400053
SELECT Id,City,Area,IsActive FROM ServiceAreas WHERE Pincode=@Pincode;


-- ════════════════════════════════════════════════════════════
-- 📊 USEFUL ANALYTICS QUERIES
-- ════════════════════════════════════════════════════════════

-- Monthly revenue trend (last 12 months)
SELECT TOP 12
    FORMAT(CreatedAt,'MMM yyyy') AS Month,
    COUNT(*) AS Bookings,
    SUM(CASE WHEN Status='Completed' THEN FinalAmount ELSE 0 END) AS Revenue
FROM Bookings
WHERE CreatedAt >= DATEADD(MONTH,-12,GETDATE())
GROUP BY FORMAT(CreatedAt,'MMM yyyy'), YEAR(CreatedAt), MONTH(CreatedAt)
ORDER BY YEAR(CreatedAt) DESC, MONTH(CreatedAt) DESC;

-- Top 5 services by revenue
SELECT TOP 5 ServiceName, COUNT(*) AS Bookings,
    SUM(FinalAmount) AS Revenue
FROM Bookings WHERE Status='Completed'
GROUP BY ServiceName ORDER BY Revenue DESC;

-- Customer lifetime value
SELECT TOP 10 UserName, UserEmail,
    COUNT(*) AS TotalBookings,
    SUM(FinalAmount) AS TotalSpent
FROM Bookings WHERE Status='Completed'
GROUP BY UserId, UserName, UserEmail
ORDER BY TotalSpent DESC;

-- Technician workload
SELECT TechnicianName,
    COUNT(*) AS Assigned,
    COUNT(CASE WHEN Status='Completed' THEN 1 END) AS Done,
    AVG(CAST(Rating AS FLOAT)) AS AvgRating
FROM Bookings WHERE TechnicianId IS NOT NULL
GROUP BY TechnicianId, TechnicianName
ORDER BY Assigned DESC;

-- AMC plan popularity
SELECT p.Name AS Plan, COUNT(ac.Id) AS Contracts,
    SUM(ac.Amount) AS Revenue,
    COUNT(CASE WHEN ac.Status='Active' THEN 1 END) AS Active
FROM AMCContracts ac
JOIN AMCPlans p ON ac.PlanId=p.Id
GROUP BY ac.PlanId, p.Name
ORDER BY Contracts DESC;

PRINT '✅ API query reference script loaded.';
GO
