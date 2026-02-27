# 🗄️ Time and Cools Care — MS SQL Server Database Scripts

## 📁 Script Files Overview

| File | Purpose |
|------|---------|
| `01_CREATE_DATABASE.sql` | Create the `TimeAndCoolsCare` database |
| `02_CREATE_TABLES.sql` | All 15 tables with columns, types & constraints |
| `03_INDEXES_AND_CONSTRAINTS.sql` | Performance indexes |
| `04_SEED_DATA.sql` | Initial demo/master data |
| `05_VIEWS.sql` | 6 pre-built views for dashboard & reports |
| `06_STORED_PROCEDURES.sql` | 12 stored procedures for all business logic |
| `07_TRIGGERS.sql` | Auto-update, audit, and business rule triggers |
| `08_SQL_AGENT_JOBS.sql` | Scheduled jobs (AMC expiry, reminders) |
| `09_API_QUERIES.sql` | Copy-paste ready API queries |
| `10_RUN_ALL.sql` | Master script to run everything at once |

---

## 🚀 How to Deploy

### Option 1 — SSMS (SQL Server Management Studio)

1. Open **SSMS** and connect as `sa` or `sysadmin`
2. Open each file in order (01 → 09)
3. Press **F5** to execute each script
4. OR open `10_RUN_ALL.sql` and press **F5**

### Option 2 — sqlcmd (Command Line)

```bash
# Connect and run all scripts
cd sql/

sqlcmd -S YOUR_SERVER -U sa -P YOUR_PASSWORD -i 01_CREATE_DATABASE.sql
sqlcmd -S YOUR_SERVER -U sa -P YOUR_PASSWORD -d TimeAndCoolsCare -i 02_CREATE_TABLES.sql
sqlcmd -S YOUR_SERVER -U sa -P YOUR_PASSWORD -d TimeAndCoolsCare -i 03_INDEXES_AND_CONSTRAINTS.sql
sqlcmd -S YOUR_SERVER -U sa -P YOUR_PASSWORD -d TimeAndCoolsCare -i 04_SEED_DATA.sql
sqlcmd -S YOUR_SERVER -U sa -P YOUR_PASSWORD -d TimeAndCoolsCare -i 05_VIEWS.sql
sqlcmd -S YOUR_SERVER -U sa -P YOUR_PASSWORD -d TimeAndCoolsCare -i 06_STORED_PROCEDURES.sql
sqlcmd -S YOUR_SERVER -U sa -P YOUR_PASSWORD -d TimeAndCoolsCare -i 07_TRIGGERS.sql
sqlcmd -S YOUR_SERVER -U sa -P YOUR_PASSWORD -d TimeAndCoolsCare -i 08_SQL_AGENT_JOBS.sql
```

### Option 3 — PowerShell One-Liner

```powershell
$server = "YOUR_SERVER"
$pass   = "YOUR_PASSWORD"
@("01","02","03","04","05","06","07","08") | ForEach-Object {
    $db = if ($_ -eq "01") { "master" } else { "TimeAndCoolsCare" }
    sqlcmd -S $server -U sa -P $pass -d $db -i "${_}_*.sql"
}
```

---

## 🗂️ Database Schema

### Tables (15 total)

```
TimeAndCoolsCare
├── Users                ← All users (admin + customers)
├── Services             ← AC service catalog
├── AMCPlans             ← AMC plan definitions (3M/6M/1Y)
├── AMCPlanFeatures      ← Features per plan
├── Technicians          ← Field technicians
├── TechnicianSkills     ← Skills per technician
├── ServiceAreas         ← Cities, areas, pincodes
├── Coupons              ← Discount coupon codes
├── Bookings             ← All service/AMC bookings ★ MAIN TABLE
├── AMCContracts         ← Active AMC contracts per user
├── Invoices             ← Generated invoices
├── InvoiceItems         ← Line items per invoice
├── Testimonials         ← Customer reviews
├── Complaints           ← Support complaints
├── Notifications        ← SMS/Email/WhatsApp log
└── AuditLog             ← Admin action audit trail
```

### Views (6 total)

| View | Description |
|------|-------------|
| `vw_AdminDashboard` | Single-row KPI summary |
| `vw_BookingDetails` | Full booking info with joins |
| `vw_RevenueByMonth` | Monthly revenue aggregation |
| `vw_ExpiringAMCContracts` | AMC expiring in 30 days |
| `vw_TechnicianPerformance` | Technician job stats |
| `vw_CustomerSummary` | Customer lifetime value |
| `vw_ServicePopularity` | Service booking counts |

### Stored Procedures (12 total)

| Procedure | Description |
|-----------|-------------|
| `usp_RegisterUser` | Create new user account |
| `usp_LoginUser` | Get user for login validation |
| `usp_CreateBooking` | Create a new service booking |
| `usp_UpdateBookingStatus` | Admin: change booking status |
| `usp_CreateAMCContract` | Create AMC after booking |
| `usp_RenewAMCContract` | Renew an expired AMC |
| `usp_GetAdminDashboard` | Full admin dashboard data |
| `usp_GetUserDashboard` | User dashboard data |
| `usp_SubmitComplaint` | Submit support complaint |
| `usp_ApplyCoupon` | Validate & calculate coupon |
| `usp_GenerateReport` | Flexible report generator |
| `usp_ExpireAMCContracts` | Auto-expire AMC (scheduled) |
| `usp_SendAMCReminders` | Send renewal reminders |

---

## 🔐 Default Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@timeandcools.com` | `admin123` |
| User 1 | `raj@example.com` | `user123` |
| User 2 | `priya@example.com` | `user123` |
| User 3 | `amit@example.com` | `user123` |

> ⚠️ **IMPORTANT**: The `PasswordHash` in seed data uses placeholder hashes.
> Before using, replace with actual BCrypt hashes using this Node.js snippet:
```javascript
const bcrypt = require('bcrypt');
const hash = await bcrypt.hash('admin123', 10);
console.log(hash); // Copy this into 04_SEED_DATA.sql
```

---

## 🔗 Node.js Connection Example

```javascript
// Install: npm install mssql
const sql = require('mssql');

const config = {
  server: 'YOUR_SERVER',
  database: 'TimeAndCoolsCare',
  user: 'sa',
  password: 'YOUR_PASSWORD',
  options: {
    encrypt: true,          // For Azure SQL
    trustServerCertificate: true  // For local
  }
};

// Example: Get admin dashboard
async function getAdminDashboard() {
  const pool = await sql.connect(config);
  const result = await pool.request()
    .input('FilterMonths', sql.Int, 12)
    .execute('usp_GetAdminDashboard');
  return result.recordsets;
}

// Example: Create booking
async function createBooking(data) {
  const pool = await sql.connect(config);
  return pool.request()
    .input('Id', sql.NVarChar(50), data.id)
    .input('UserId', sql.NVarChar(50), data.userId)
    .input('ServiceId', sql.NVarChar(50), data.serviceId)
    .input('ServiceName', sql.NVarChar(200), data.serviceName)
    .input('BookingDate', sql.Date, data.date)
    .input('BookingTime', sql.NVarChar(20), data.time)
    .input('Address', sql.NVarChar(300), data.address)
    .input('City', sql.NVarChar(100), data.city)
    .input('Pincode', sql.NVarChar(10), data.pincode)
    .input('Amount', sql.Decimal(10,2), data.amount)
    .input('DiscountAmount', sql.Decimal(10,2), data.discount || 0)
    .input('PaymentMethod', sql.NVarChar(20), data.paymentMethod)
    .input('BookingType', sql.NVarChar(10), 'Service')
    .execute('usp_CreateBooking');
}
```

---

## 🌐 ASP.NET Core Connection Example

```csharp
// appsettings.json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=TimeAndCoolsCare;User Id=sa;Password=YOUR_PASSWORD;TrustServerCertificate=True;"
  }
}

// Program.cs
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// BookingService.cs
public async Task<IActionResult> CreateBookingAsync(CreateBookingDto dto)
{
    var result = await _context.Database
        .ExecuteSqlRawAsync(
            "EXEC usp_CreateBooking @Id, @UserId, @ServiceId, @ServiceName, ...",
            new SqlParameter("@Id", dto.Id),
            new SqlParameter("@UserId", dto.UserId)
            // ... other params
        );
    return result;
}
```

---

## ⏰ Scheduled Jobs (SQL Agent)

Two SQL Agent Jobs are created automatically:

| Job | Schedule | Purpose |
|-----|----------|---------|
| `TCC_Daily_AMC_Expiry_Check` | Daily at 00:00 | Marks expired AMC contracts |
| `TCC_Daily_AMC_Reminders` | Daily at 09:00 | Sends renewal reminders |

---

## 📊 ER Diagram (Text)

```
Users ──────────┬──── Bookings ──────┬──── Technicians
                │         │          │
                │         ├──── Services
                │         │
                ├──── AMCContracts ── AMCPlans ── AMCPlanFeatures
                │
                ├──── Invoices ─────── InvoiceItems
                ├──── Complaints
                ├──── Notifications
                └──── Testimonials

Coupons ────── Bookings (via CouponCode)
ServiceAreas (standalone lookup table)
AuditLog (standalone audit table)
```
