-- ============================================================
--  TIME AND COOLS CARE — MS SQL SERVER DATABASE SETUP
--  Script 06: Stored Procedures
-- ============================================================

USE TimeAndCoolsCare;
GO

-- ============================================================
-- SP: usp_RegisterUser
-- ============================================================
CREATE OR ALTER PROCEDURE usp_RegisterUser
    @Id           NVARCHAR(50),
    @Name         NVARCHAR(150),
    @Email        NVARCHAR(200),
    @Phone        NVARCHAR(20),
    @PasswordHash NVARCHAR(500),
    @Address      NVARCHAR(300)  = NULL,
    @City         NVARCHAR(100)  = NULL,
    @Pincode      NVARCHAR(10)   = NULL,
    @ReferralCode NVARCHAR(20)   = NULL,
    @ReferredBy   NVARCHAR(20)   = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (SELECT 1 FROM Users WHERE Email = @Email)
    BEGIN
        SELECT -1 AS Result, 'Email already registered.' AS Message;
        RETURN;
    END
    INSERT INTO Users (Id, Name, Email, Phone, PasswordHash, Role, Avatar, Address, City, Pincode, ReferralCode, ReferredBy)
    VALUES (
        @Id, @Name, @Email, @Phone, @PasswordHash, 'user',
        UPPER(LEFT(@Name,1)) + UPPER(SUBSTRING(@Name, CHARINDEX(' ',@Name+' ')+1, 1)),
        @Address, @City, @Pincode,
        ISNULL(@ReferralCode, UPPER(LEFT(@Name,3)) + CAST(YEAR(GETDATE()) AS NVARCHAR(4))),
        @ReferredBy
    );
    SELECT 1 AS Result, 'Registration successful.' AS Message, @Id AS UserId;
END
GO

-- ============================================================
-- SP: usp_LoginUser
-- ============================================================
CREATE OR ALTER PROCEDURE usp_LoginUser
    @Email NVARCHAR(200)
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Id, Name, Email, Phone, PasswordHash, Role, Avatar, City, IsActive
    FROM Users
    WHERE Email = @Email AND IsActive = 1;
    -- NOTE: Password comparison (BCrypt) is done in application layer
END
GO

-- ============================================================
-- SP: usp_CreateBooking
-- ============================================================
CREATE OR ALTER PROCEDURE usp_CreateBooking
    @Id            NVARCHAR(50),
    @UserId        NVARCHAR(50),
    @ServiceId     NVARCHAR(50)   = NULL,
    @ServiceName   NVARCHAR(200),
    @BookingDate   DATE,
    @BookingTime   NVARCHAR(20),
    @Address       NVARCHAR(300),
    @City          NVARCHAR(100)  = NULL,
    @Pincode       NVARCHAR(10)   = NULL,
    @Amount        DECIMAL(10,2),
    @DiscountAmount DECIMAL(10,2) = 0,
    @PaymentMethod NVARCHAR(20)   = 'Pending',
    @CouponCode    NVARCHAR(50)   = NULL,
    @Notes         NVARCHAR(1000) = NULL,
    @BookingType   NVARCHAR(10)   = 'Service',
    @AMCPlanId     NVARCHAR(50)   = NULL
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @UserName  NVARCHAR(150), @UserPhone NVARCHAR(20), @UserEmail NVARCHAR(200);
    SELECT @UserName = Name, @UserPhone = Phone, @UserEmail = Email FROM Users WHERE Id = @UserId;

    IF @UserName IS NULL
    BEGIN
        SELECT -1 AS Result, 'User not found.' AS Message; RETURN;
    END

    DECLARE @FinalAmount DECIMAL(10,2) = @Amount - @DiscountAmount;
    DECLARE @PayStatus NVARCHAR(20) = CASE WHEN @PaymentMethod = 'Pending' THEN 'Pending' ELSE 'Paid' END;

    INSERT INTO Bookings
        (Id, UserId, UserName, UserPhone, UserEmail, ServiceId, ServiceName,
         BookingDate, BookingTime, Address, City, Pincode,
         Status, Amount, DiscountAmount, FinalAmount, PaymentStatus, PaymentMethod,
         CouponCode, Notes, BookingType, AMCPlanId)
    VALUES
        (@Id, @UserId, @UserName, @UserPhone, @UserEmail, @ServiceId, @ServiceName,
         @BookingDate, @BookingTime, @Address, @City, @Pincode,
         'Pending', @Amount, @DiscountAmount, @FinalAmount, @PayStatus, @PaymentMethod,
         @CouponCode, @Notes, @BookingType, @AMCPlanId);

    -- Increment coupon usage
    IF @CouponCode IS NOT NULL
        UPDATE Coupons SET UsedCount = UsedCount + 1 WHERE Code = @CouponCode;

    SELECT 1 AS Result, 'Booking created successfully.' AS Message, @Id AS BookingId;
END
GO

-- ============================================================
-- SP: usp_UpdateBookingStatus
-- ============================================================
CREATE OR ALTER PROCEDURE usp_UpdateBookingStatus
    @BookingId      NVARCHAR(50),
    @Status         NVARCHAR(20),
    @TechnicianId   NVARCHAR(50)   = NULL,
    @AdminNotes     NVARCHAR(1000) = NULL,
    @UpdatedBy      NVARCHAR(50)   = NULL
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @OldStatus NVARCHAR(20), @TechName NVARCHAR(150);

    SELECT @OldStatus = Status FROM Bookings WHERE Id = @BookingId;
    IF @OldStatus IS NULL
    BEGIN SELECT -1 AS Result, 'Booking not found.' AS Message; RETURN; END

    IF @TechnicianId IS NOT NULL
        SELECT @TechName = Name FROM Technicians WHERE Id = @TechnicianId;

    UPDATE Bookings SET
        Status        = @Status,
        TechnicianId  = ISNULL(@TechnicianId, TechnicianId),
        TechnicianName= ISNULL(@TechName, TechnicianName),
        AdminNotes    = ISNULL(@AdminNotes, AdminNotes),
        UpdatedAt     = GETUTCDATE()
    WHERE Id = @BookingId;

    -- Update technician status if assigned
    IF @TechnicianId IS NOT NULL AND @Status = 'In Progress'
        UPDATE Technicians SET Status = 'Busy' WHERE Id = @TechnicianId;
    IF @Status IN ('Completed','Cancelled') AND @TechnicianId IS NOT NULL
        UPDATE Technicians SET Status = 'Available',
            CompletedJobs = CompletedJobs + CASE WHEN @Status='Completed' THEN 1 ELSE 0 END
        WHERE Id = @TechnicianId;

    -- Auto-generate invoice on completion
    IF @Status = 'Completed'
    BEGIN
        DECLARE @InvId NVARCHAR(50) = 'inv-' + CONVERT(NVARCHAR(20), GETUTCDATE(), 112) + '-' + LEFT(@BookingId,5);
        DECLARE @InvNo NVARCHAR(50) = 'TCC-' + CONVERT(NVARCHAR(4), YEAR(GETDATE())) + '-' + RIGHT('000' + CAST((SELECT COUNT(*)+1 FROM Invoices) AS NVARCHAR(10)),4);
        DECLARE @UserId NVARCHAR(50), @UName NVARCHAR(150), @UEmail NVARCHAR(200),
                @UPhone NVARCHAR(20), @UAddr NVARCHAR(300), @SvcName NVARCHAR(200), @FinalAmt DECIMAL(10,2);
        SELECT @UserId=UserId,@UName=UserName,@UEmail=UserEmail,@UPhone=UserPhone,
               @SvcName=ServiceName,@FinalAmt=FinalAmount
        FROM Bookings WHERE Id=@BookingId;
        SELECT @UAddr = ISNULL(Address,'') + ', ' + ISNULL(City,'') + ' - ' + ISNULL(Pincode,'')
        FROM Users WHERE Id=@UserId;

        IF NOT EXISTS (SELECT 1 FROM Invoices WHERE BookingId=@BookingId)
        BEGIN
            INSERT INTO Invoices (Id,InvoiceNo,BookingId,UserId,UserName,UserEmail,UserPhone,UserAddress,
                Subtotal,Discount,Tax,Total,PaymentStatus,IssuedDate,DueDate)
            SELECT @InvId,@InvNo,@BookingId,@UserId,@UName,@UEmail,@UPhone,@UAddr,
                @FinalAmt,0,0,@FinalAmt,'Paid',CAST(GETDATE() AS DATE),CAST(GETDATE() AS DATE);

            INSERT INTO InvoiceItems (InvoiceId,Description,Qty,Rate,Amount)
            VALUES (@InvId, @SvcName, 1, @FinalAmt, @FinalAmt);
        END
    END

    -- Audit log
    INSERT INTO AuditLog (UserId,UserName,Action,TableName,RecordId,OldValue,NewValue)
    SELECT @UpdatedBy, (SELECT Name FROM Users WHERE Id=@UpdatedBy),
           'UpdateBookingStatus','Bookings',@BookingId,@OldStatus,@Status;

    SELECT 1 AS Result, 'Booking status updated.' AS Message;
END
GO

-- ============================================================
-- SP: usp_CreateAMCContract
-- ============================================================
CREATE OR ALTER PROCEDURE usp_CreateAMCContract
    @Id        NVARCHAR(50),
    @UserId    NVARCHAR(50),
    @PlanId    NVARCHAR(50),
    @BookingId NVARCHAR(50) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @UName NVARCHAR(150),@UPhone NVARCHAR(20),@UEmail NVARCHAR(200);
    DECLARE @PName NVARCHAR(150),@Months INT,@Price DECIMAL(10,2),@SvcTotal INT;
    DECLARE @StartDate DATE = CAST(GETDATE() AS DATE);
    DECLARE @EndDate DATE;

    SELECT @UName=Name,@UPhone=Phone,@UEmail=Email FROM Users WHERE Id=@UserId;
    SELECT @PName=Name,@Months=Months,@Price=Price,@SvcTotal=ServicesIncluded FROM AMCPlans WHERE Id=@PlanId;

    IF @UName IS NULL OR @PName IS NULL
    BEGIN SELECT -1 AS Result,'User or Plan not found.' AS Message; RETURN; END

    SET @EndDate = DATEADD(MONTH,@Months,@StartDate);

    INSERT INTO AMCContracts
        (Id,UserId,UserName,UserPhone,UserEmail,PlanId,PlanName,BookingId,
         StartDate,EndDate,Status,Amount,ServicesUsed,ServicesTotal,
         NextServiceDate,AutoRenew)
    VALUES
        (@Id,@UserId,@UName,@UPhone,@UEmail,@PlanId,@PName,@BookingId,
         @StartDate,@EndDate,'Active',@Price,0,@SvcTotal,
         DATEADD(MONTH,1,@StartDate),0);

    SELECT 1 AS Result,'AMC Contract created.' AS Message,@Id AS ContractId,@EndDate AS EndDate;
END
GO

-- ============================================================
-- SP: usp_RenewAMCContract
-- ============================================================
CREATE OR ALTER PROCEDURE usp_RenewAMCContract
    @ContractId NVARCHAR(50),
    @NewPlanId  NVARCHAR(50) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @UserId NVARCHAR(50),@OldPlanId NVARCHAR(50),@OldEndDate DATE;
    SELECT @UserId=UserId,@OldPlanId=PlanId,@OldEndDate=EndDate FROM AMCContracts WHERE Id=@ContractId;

    IF @UserId IS NULL
    BEGIN SELECT -1 AS Result,'Contract not found.' AS Message; RETURN; END

    DECLARE @PlanId NVARCHAR(50) = ISNULL(@NewPlanId,@OldPlanId);
    DECLARE @NewId NVARCHAR(50) = 'amc-renew-'+LEFT(NEWID(),8);

    EXEC usp_CreateAMCContract @NewId,@UserId,@PlanId,NULL;

    -- Mark old as Expired
    UPDATE AMCContracts SET Status='Expired',UpdatedAt=GETUTCDATE() WHERE Id=@ContractId;

    SELECT 1 AS Result,'AMC Contract renewed.' AS Message,@NewId AS NewContractId;
END
GO

-- ============================================================
-- SP: usp_GetAdminDashboard
-- ============================================================
CREATE OR ALTER PROCEDURE usp_GetAdminDashboard
    @FilterMonths INT = 12
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @FromDate DATE = DATEADD(MONTH,-@FilterMonths,GETDATE());

    -- Dashboard summary
    SELECT * FROM vw_AdminDashboard;

    -- Recent bookings (last 10)
    SELECT TOP 10 * FROM vw_BookingDetails
    WHERE CreatedAt >= @FromDate
    ORDER BY CreatedAt DESC;

    -- Expiring AMC contracts
    SELECT * FROM vw_ExpiringAMCContracts ORDER BY DaysRemaining;

    -- Revenue by month (last 12 months)
    SELECT * FROM vw_RevenueByMonth
    WHERE YearNum*100+MonthNum >= YEAR(DATEADD(MONTH,-12,GETDATE()))*100+MONTH(DATEADD(MONTH,-12,GETDATE()))
    ORDER BY YearNum,MonthNum;

    -- Recent services
    SELECT TOP 5 * FROM Services ORDER BY CreatedAt DESC;
END
GO

-- ============================================================
-- SP: usp_GetUserDashboard
-- ============================================================
CREATE OR ALTER PROCEDURE usp_GetUserDashboard
    @UserId NVARCHAR(50)
AS
BEGIN
    SET NOCOUNT ON;

    -- User profile
    SELECT Id,Name,Email,Phone,City,JoinedDate,ReferralCode FROM Users WHERE Id=@UserId;

    -- User stats
    SELECT
        COUNT(*)                                                                  AS TotalBookings,
        COUNT(CASE WHEN Status='Completed' THEN 1 END)                           AS Completed,
        COUNT(CASE WHEN Status IN ('Pending','In Progress','Confirmed') THEN 1 END) AS Active,
        ISNULL(SUM(CASE WHEN Status='Completed' THEN FinalAmount END),0)         AS TotalSpent
    FROM Bookings WHERE UserId=@UserId;

    -- Active AMC
    SELECT TOP 1 * FROM AMCContracts
    WHERE UserId=@UserId AND Status='Active'
    ORDER BY CreatedAt DESC;

    -- Recent bookings
    SELECT TOP 5 * FROM vw_BookingDetails
    WHERE UserId=@UserId
    ORDER BY CreatedAt DESC;
END
GO

-- ============================================================
-- SP: usp_SubmitComplaint
-- ============================================================
CREATE OR ALTER PROCEDURE usp_SubmitComplaint
    @Id          NVARCHAR(50),
    @UserId      NVARCHAR(50),
    @BookingId   NVARCHAR(50)   = NULL,
    @Subject     NVARCHAR(300),
    @Description NVARCHAR(2000),
    @Priority    NVARCHAR(10)   = 'Medium'
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @UName NVARCHAR(150),@UPhone NVARCHAR(20);
    SELECT @UName=Name,@UPhone=Phone FROM Users WHERE Id=@UserId;

    INSERT INTO Complaints (Id,UserId,UserName,UserPhone,BookingId,Subject,Description,Status,Priority)
    VALUES (@Id,@UserId,@UName,@UPhone,@BookingId,@Subject,@Description,'Open',@Priority);

    SELECT 1 AS Result,'Complaint submitted successfully.' AS Message,@Id AS ComplaintId;
END
GO

-- ============================================================
-- SP: usp_ApplyCoupon
-- ============================================================
CREATE OR ALTER PROCEDURE usp_ApplyCoupon
    @Code        NVARCHAR(50),
    @OrderAmount DECIMAL(10,2)
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @C TABLE (Id NVARCHAR(50),DiscountType NVARCHAR(10),DiscountValue DECIMAL(10,2),
                      MinOrderValue DECIMAL(10,2),MaxDiscount DECIMAL(10,2),
                      UsageLimit INT,UsedCount INT,ValidFrom DATE,ValidTo DATE);
    INSERT INTO @C SELECT Id,DiscountType,DiscountValue,MinOrderValue,MaxDiscount,
        UsageLimit,UsedCount,ValidFrom,ValidTo
    FROM Coupons WHERE Code=@Code AND IsActive=1;

    IF NOT EXISTS (SELECT 1 FROM @C)
    BEGIN SELECT 0 AS Valid,0 AS Discount,'Invalid coupon code.' AS Message; RETURN; END

    DECLARE @Today DATE=CAST(GETDATE() AS DATE);
    DECLARE @DType NVARCHAR(10),@DVal DECIMAL(10,2),@MinOrd DECIMAL(10,2),
            @MaxDisc DECIMAL(10,2),@ULimit INT,@UCount INT,@VFrom DATE,@VTo DATE;
    SELECT @DType=DiscountType,@DVal=DiscountValue,@MinOrd=MinOrderValue,
           @MaxDisc=MaxDiscount,@ULimit=UsageLimit,@UCount=UsedCount,
           @VFrom=ValidFrom,@VTo=ValidTo FROM @C;

    IF @Today < @VFrom OR @Today > @VTo
    BEGIN SELECT 0,0,'Coupon has expired.'; RETURN; END
    IF @UCount >= @ULimit
    BEGIN SELECT 0,0,'Coupon usage limit reached.'; RETURN; END
    IF @OrderAmount < @MinOrd
    BEGIN SELECT 0,0,'Minimum order ₹'+CAST(@MinOrd AS NVARCHAR(20))+' required.'; RETURN; END

    DECLARE @Discount DECIMAL(10,2) =
        CASE @DType WHEN 'Flat' THEN @DVal
        ELSE ROUND(@OrderAmount * @DVal / 100, 2) END;
    IF @MaxDisc IS NOT NULL SET @Discount = CASE WHEN @Discount > @MaxDisc THEN @MaxDisc ELSE @Discount END;

    SELECT 1 AS Valid, @Discount AS Discount,
           'Coupon applied! ₹'+CAST(@Discount AS NVARCHAR(20))+' discount.' AS Message;
END
GO

-- ============================================================
-- SP: usp_GenerateReport
-- ============================================================
CREATE OR ALTER PROCEDURE usp_GenerateReport
    @ReportType  NVARCHAR(50),   -- 'Revenue','Bookings','Technicians','Services','AMC','Customers'
    @FromDate    DATE = NULL,
    @ToDate      DATE = NULL,
    @FilterValue NVARCHAR(100) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    SET @FromDate = ISNULL(@FromDate, DATEADD(MONTH,-12,GETDATE()));
    SET @ToDate   = ISNULL(@ToDate, GETDATE());

    IF @ReportType = 'Revenue'
        SELECT * FROM vw_RevenueByMonth ORDER BY YearNum,MonthNum;
    ELSE IF @ReportType = 'Bookings'
        SELECT * FROM vw_BookingDetails
        WHERE CAST(CreatedAt AS DATE) BETWEEN @FromDate AND @ToDate
        ORDER BY CreatedAt DESC;
    ELSE IF @ReportType = 'Technicians'
        SELECT * FROM vw_TechnicianPerformance ORDER BY Completed DESC;
    ELSE IF @ReportType = 'Services'
        SELECT * FROM vw_ServicePopularity ORDER BY TotalBookings DESC;
    ELSE IF @ReportType = 'AMC'
        SELECT ac.*,p.Duration,p.Price AS PlanPrice
        FROM AMCContracts ac
        JOIN AMCPlans p ON ac.PlanId=p.Id
        WHERE CAST(ac.CreatedAt AS DATE) BETWEEN @FromDate AND @ToDate
        ORDER BY ac.CreatedAt DESC;
    ELSE IF @ReportType = 'Customers'
        SELECT * FROM vw_CustomerSummary ORDER BY TotalSpent DESC;
END
GO

-- ============================================================
-- SP: usp_ExpireAMCContracts  (run daily via SQL Agent Job)
-- ============================================================
CREATE OR ALTER PROCEDURE usp_ExpireAMCContracts
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @Today DATE = CAST(GETDATE() AS DATE);
    DECLARE @Count INT;

    UPDATE AMCContracts SET Status='Expired',UpdatedAt=GETUTCDATE()
    WHERE Status='Active' AND EndDate < @Today;
    SET @Count = @@ROWCOUNT;

    -- Log expiry notifications
    INSERT INTO Notifications (Id,UserId,UserName,NotifType,Subject,Message,Status,SentAt)
    SELECT
        'notif-exp-'+LEFT(NEWID(),8),
        ac.UserId, ac.UserName,
        'SMS',
        'AMC Plan Expired',
        'Your '+ac.PlanName+' AMC plan expired on '+CONVERT(NVARCHAR(20),ac.EndDate,105)+'. Renew now!',
        'Pending',
        GETUTCDATE()
    FROM AMCContracts ac
    WHERE ac.Status='Expired'
      AND CAST(ac.UpdatedAt AS DATE)=@Today;

    SELECT @Count AS ExpiredCount,'AMC expiry check complete.' AS Message;
END
GO

-- ============================================================
-- SP: usp_SendAMCReminders  (run daily — 7 days before expiry)
-- ============================================================
CREATE OR ALTER PROCEDURE usp_SendAMCReminders
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @ReminderDate DATE = DATEADD(DAY,7,CAST(GETDATE() AS DATE));

    INSERT INTO Notifications (Id,UserId,UserName,NotifType,Subject,Message,Status,SentAt)
    SELECT
        'notif-rem-'+LEFT(NEWID(),8),
        ac.UserId, ac.UserName,
        'SMS',
        'AMC Expiry Reminder',
        'Your '+ac.PlanName+' expires on '+CONVERT(NVARCHAR(20),ac.EndDate,105)+'. Renew in 7 days!',
        'Pending',
        GETUTCDATE()
    FROM AMCContracts ac
    WHERE ac.Status='Active' AND ac.EndDate=@ReminderDate;

    SELECT @@ROWCOUNT AS RemindersSent;
END
GO

PRINT '✅ All stored procedures created successfully.';
GO
