-- ============================================================
--  TIME AND COOLS CARE — MS SQL SERVER DATABASE SETUP
--  Script 02: Create All Tables
--  Run AFTER 01_CREATE_DATABASE.sql
-- ============================================================

USE TimeAndCoolsCare;
GO

-- ============================================================
-- TABLE: Users
-- ============================================================
CREATE TABLE Users (
    Id              NVARCHAR(50)    NOT NULL PRIMARY KEY,
    Name            NVARCHAR(150)   NOT NULL,
    Email           NVARCHAR(200)   NOT NULL UNIQUE,
    Phone           NVARCHAR(20)    NOT NULL,
    PasswordHash    NVARCHAR(500)   NOT NULL,  -- BCrypt hash
    Role            NVARCHAR(10)    NOT NULL DEFAULT 'user'
                        CHECK (Role IN ('admin','user')),
    Avatar          NVARCHAR(10)    NULL,
    Address         NVARCHAR(300)   NULL,
    City            NVARCHAR(100)   NULL,
    Pincode         NVARCHAR(10)    NULL,
    JoinedDate      DATE            NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    IsActive        BIT             NOT NULL DEFAULT 1,
    ReferralCode    NVARCHAR(20)    NULL UNIQUE,
    ReferredBy      NVARCHAR(20)    NULL,
    LastLoginAt     DATETIME2       NULL,
    CreatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: Services
-- ============================================================
CREATE TABLE Services (
    Id              NVARCHAR(50)    NOT NULL PRIMARY KEY,
    Name            NVARCHAR(200)   NOT NULL,
    Description     NVARCHAR(1000)  NULL,
    Price           DECIMAL(10,2)   NOT NULL,
    DiscountedPrice DECIMAL(10,2)   NULL,
    Duration        NVARCHAR(50)    NULL,
    Category        NVARCHAR(50)    NOT NULL
                        CHECK (Category IN ('Installation','Repair','Gas','Cleaning','Maintenance','Other')),
    Icon            NVARCHAR(10)    NULL,
    IsPopular       BIT             NOT NULL DEFAULT 0,
    IsActive        BIT             NOT NULL DEFAULT 1,
    CreatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: AMCPlans
-- ============================================================
CREATE TABLE AMCPlans (
    Id                  NVARCHAR(50)    NOT NULL PRIMARY KEY,
    Name                NVARCHAR(150)   NOT NULL,
    Duration            NVARCHAR(50)    NOT NULL,
    Months              INT             NOT NULL,
    Price               DECIMAL(10,2)   NOT NULL,
    OriginalPrice       DECIMAL(10,2)   NULL,
    ServicesIncluded    INT             NOT NULL DEFAULT 0,
    IsHighlight         BIT             NOT NULL DEFAULT 0,
    IsActive            BIT             NOT NULL DEFAULT 1,
    CreatedAt           DATETIME2       NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt           DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: AMCPlanFeatures
-- ============================================================
CREATE TABLE AMCPlanFeatures (
    Id          INT             NOT NULL IDENTITY(1,1) PRIMARY KEY,
    PlanId      NVARCHAR(50)    NOT NULL REFERENCES AMCPlans(Id) ON DELETE CASCADE,
    Feature     NVARCHAR(300)   NOT NULL,
    SortOrder   INT             NOT NULL DEFAULT 0
);
GO

-- ============================================================
-- TABLE: Technicians
-- ============================================================
CREATE TABLE Technicians (
    Id              NVARCHAR(50)    NOT NULL PRIMARY KEY,
    Name            NVARCHAR(150)   NOT NULL,
    Phone           NVARCHAR(20)    NOT NULL,
    Email           NVARCHAR(200)   NULL,
    Specialization  NVARCHAR(200)   NULL,
    Status          NVARCHAR(20)    NOT NULL DEFAULT 'Available'
                        CHECK (Status IN ('Available','Busy','Off Duty')),
    Rating          DECIMAL(3,2)    NOT NULL DEFAULT 0.0,
    CompletedJobs   INT             NOT NULL DEFAULT 0,
    City            NVARCHAR(100)   NULL,
    JoinedDate      DATE            NULL,
    IsActive        BIT             NOT NULL DEFAULT 1,
    CreatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: TechnicianSkills
-- ============================================================
CREATE TABLE TechnicianSkills (
    Id              INT             NOT NULL IDENTITY(1,1) PRIMARY KEY,
    TechnicianId    NVARCHAR(50)    NOT NULL REFERENCES Technicians(Id) ON DELETE CASCADE,
    Skill           NVARCHAR(100)   NOT NULL
);
GO

-- ============================================================
-- TABLE: ServiceAreas
-- ============================================================
CREATE TABLE ServiceAreas (
    Id          NVARCHAR(50)    NOT NULL PRIMARY KEY,
    City        NVARCHAR(100)   NOT NULL,
    Area        NVARCHAR(150)   NOT NULL,
    Pincode     NVARCHAR(10)    NOT NULL,
    IsActive    BIT             NOT NULL DEFAULT 1,
    CreatedAt   DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: Coupons
-- ============================================================
CREATE TABLE Coupons (
    Id              NVARCHAR(50)    NOT NULL PRIMARY KEY,
    Code            NVARCHAR(50)    NOT NULL UNIQUE,
    Description     NVARCHAR(300)   NULL,
    DiscountType    NVARCHAR(10)    NOT NULL CHECK (DiscountType IN ('Flat','Percent')),
    DiscountValue   DECIMAL(10,2)   NOT NULL,
    MinOrderValue   DECIMAL(10,2)   NOT NULL DEFAULT 0,
    MaxDiscount     DECIMAL(10,2)   NULL,
    UsageLimit      INT             NOT NULL DEFAULT 1,
    UsedCount       INT             NOT NULL DEFAULT 0,
    ValidFrom       DATE            NOT NULL,
    ValidTo         DATE            NOT NULL,
    IsActive        BIT             NOT NULL DEFAULT 1,
    CreatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: Bookings
-- ============================================================
CREATE TABLE Bookings (
    Id              NVARCHAR(50)    NOT NULL PRIMARY KEY,
    UserId          NVARCHAR(50)    NOT NULL REFERENCES Users(Id),
    UserName        NVARCHAR(150)   NOT NULL,
    UserPhone       NVARCHAR(20)    NOT NULL,
    UserEmail       NVARCHAR(200)   NOT NULL,
    ServiceId       NVARCHAR(50)    NULL,
    ServiceName     NVARCHAR(200)   NOT NULL,
    BookingDate     DATE            NOT NULL,
    BookingTime     NVARCHAR(20)    NOT NULL,
    Address         NVARCHAR(300)   NOT NULL,
    City            NVARCHAR(100)   NULL,
    Pincode         NVARCHAR(10)    NULL,
    Status          NVARCHAR(20)    NOT NULL DEFAULT 'Pending'
                        CHECK (Status IN ('Pending','Confirmed','In Progress','Completed','Cancelled')),
    Amount          DECIMAL(10,2)   NOT NULL,
    DiscountAmount  DECIMAL(10,2)   NOT NULL DEFAULT 0,
    FinalAmount     DECIMAL(10,2)   NOT NULL,
    PaymentStatus   NVARCHAR(20)    NOT NULL DEFAULT 'Pending'
                        CHECK (PaymentStatus IN ('Pending','Paid','Refunded')),
    PaymentMethod   NVARCHAR(20)    NOT NULL DEFAULT 'Pending'
                        CHECK (PaymentMethod IN ('UPI','Card','Net Banking','Cash','Pending')),
    TechnicianId    NVARCHAR(50)    NULL REFERENCES Technicians(Id),
    TechnicianName  NVARCHAR(150)   NULL,
    Notes           NVARCHAR(1000)  NULL,
    AdminNotes      NVARCHAR(1000)  NULL,
    CouponCode      NVARCHAR(50)    NULL,
    BookingType     NVARCHAR(10)    NOT NULL DEFAULT 'Service'
                        CHECK (BookingType IN ('Service','AMC')),
    AMCPlanId       NVARCHAR(50)    NULL REFERENCES AMCPlans(Id),
    Rating          TINYINT         NULL CHECK (Rating BETWEEN 1 AND 5),
    Review          NVARCHAR(1000)  NULL,
    CreatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: AMCContracts
-- ============================================================
CREATE TABLE AMCContracts (
    Id              NVARCHAR(50)    NOT NULL PRIMARY KEY,
    UserId          NVARCHAR(50)    NOT NULL REFERENCES Users(Id),
    UserName        NVARCHAR(150)   NOT NULL,
    UserPhone       NVARCHAR(20)    NOT NULL,
    UserEmail       NVARCHAR(200)   NOT NULL,
    PlanId          NVARCHAR(50)    NOT NULL REFERENCES AMCPlans(Id),
    PlanName        NVARCHAR(150)   NOT NULL,
    BookingId       NVARCHAR(50)    NULL REFERENCES Bookings(Id),
    StartDate       DATE            NOT NULL,
    EndDate         DATE            NOT NULL,
    Status          NVARCHAR(20)    NOT NULL DEFAULT 'Active'
                        CHECK (Status IN ('Active','Expired','Cancelled','Pending')),
    Amount          DECIMAL(10,2)   NOT NULL,
    ServicesUsed    INT             NOT NULL DEFAULT 0,
    ServicesTotal   INT             NOT NULL DEFAULT 0,
    NextServiceDate DATE            NULL,
    LastServiceDate DATE            NULL,
    AutoRenew       BIT             NOT NULL DEFAULT 0,
    CreatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: Invoices
-- ============================================================
CREATE TABLE Invoices (
    Id              NVARCHAR(50)    NOT NULL PRIMARY KEY,
    InvoiceNo       NVARCHAR(50)    NOT NULL UNIQUE,
    BookingId       NVARCHAR(50)    NULL REFERENCES Bookings(Id),
    UserId          NVARCHAR(50)    NOT NULL REFERENCES Users(Id),
    UserName        NVARCHAR(150)   NOT NULL,
    UserEmail       NVARCHAR(200)   NOT NULL,
    UserPhone       NVARCHAR(20)    NOT NULL,
    UserAddress     NVARCHAR(300)   NOT NULL,
    Subtotal        DECIMAL(10,2)   NOT NULL,
    Discount        DECIMAL(10,2)   NOT NULL DEFAULT 0,
    Tax             DECIMAL(10,2)   NOT NULL DEFAULT 0,
    Total           DECIMAL(10,2)   NOT NULL,
    PaymentStatus   NVARCHAR(10)    NOT NULL DEFAULT 'Unpaid'
                        CHECK (PaymentStatus IN ('Paid','Unpaid','Partial')),
    IssuedDate      DATE            NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    DueDate         DATE            NOT NULL,
    CreatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: InvoiceItems
-- ============================================================
CREATE TABLE InvoiceItems (
    Id          INT             NOT NULL IDENTITY(1,1) PRIMARY KEY,
    InvoiceId   NVARCHAR(50)    NOT NULL REFERENCES Invoices(Id) ON DELETE CASCADE,
    Description NVARCHAR(300)   NOT NULL,
    Qty         INT             NOT NULL DEFAULT 1,
    Rate        DECIMAL(10,2)   NOT NULL,
    Amount      DECIMAL(10,2)   NOT NULL
);
GO

-- ============================================================
-- TABLE: Testimonials
-- ============================================================
CREATE TABLE Testimonials (
    Id          NVARCHAR(50)    NOT NULL PRIMARY KEY,
    UserId      NVARCHAR(50)    NULL REFERENCES Users(Id),
    Name        NVARCHAR(150)   NOT NULL,
    Location    NVARCHAR(150)   NULL,
    Rating      TINYINT         NOT NULL CHECK (Rating BETWEEN 1 AND 5),
    Comment     NVARCHAR(2000)  NOT NULL,
    TestiDate   DATE            NOT NULL,
    Avatar      NVARCHAR(10)    NULL,
    IsApproved  BIT             NOT NULL DEFAULT 0,
    BookingId   NVARCHAR(50)    NULL REFERENCES Bookings(Id),
    CreatedAt   DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: Complaints
-- ============================================================
CREATE TABLE Complaints (
    Id          NVARCHAR(50)    NOT NULL PRIMARY KEY,
    UserId      NVARCHAR(50)    NOT NULL REFERENCES Users(Id),
    UserName    NVARCHAR(150)   NOT NULL,
    UserPhone   NVARCHAR(20)    NOT NULL,
    BookingId   NVARCHAR(50)    NULL REFERENCES Bookings(Id),
    Subject     NVARCHAR(300)   NOT NULL,
    Description NVARCHAR(2000)  NOT NULL,
    Status      NVARCHAR(20)    NOT NULL DEFAULT 'Open'
                    CHECK (Status IN ('Open','In Progress','Resolved','Closed')),
    Priority    NVARCHAR(10)    NOT NULL DEFAULT 'Medium'
                    CHECK (Priority IN ('Low','Medium','High')),
    AdminReply  NVARCHAR(2000)  NULL,
    CreatedAt   DATETIME2       NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt   DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: Notifications
-- ============================================================
CREATE TABLE Notifications (
    Id          NVARCHAR(50)    NOT NULL PRIMARY KEY,
    UserId      NVARCHAR(50)    NOT NULL REFERENCES Users(Id),
    UserName    NVARCHAR(150)   NOT NULL,
    NotifType   NVARCHAR(20)    NOT NULL CHECK (NotifType IN ('SMS','Email','WhatsApp')),
    Subject     NVARCHAR(300)   NOT NULL,
    Message     NVARCHAR(2000)  NOT NULL,
    Status      NVARCHAR(10)    NOT NULL DEFAULT 'Pending'
                    CHECK (Status IN ('Sent','Failed','Pending')),
    SentAt      DATETIME2       NOT NULL DEFAULT GETUTCDATE(),
    CreatedAt   DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ============================================================
-- TABLE: AuditLog
-- ============================================================
CREATE TABLE AuditLog (
    Id          BIGINT          NOT NULL IDENTITY(1,1) PRIMARY KEY,
    UserId      NVARCHAR(50)    NULL,
    UserName    NVARCHAR(150)   NULL,
    Action      NVARCHAR(100)   NOT NULL,
    TableName   NVARCHAR(100)   NULL,
    RecordId    NVARCHAR(50)    NULL,
    OldValue    NVARCHAR(MAX)   NULL,
    NewValue    NVARCHAR(MAX)   NULL,
    IPAddress   NVARCHAR(50)    NULL,
    CreatedAt   DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

PRINT '✅ All tables created successfully.';
GO
