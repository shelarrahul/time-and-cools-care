-- ============================================================
--  TIME AND COOLS CARE — MS SQL SERVER DATABASE SETUP
--  Script 07: Triggers (Audit, Auto-Update, Business Rules)
-- ============================================================

USE TimeAndCoolsCare;
GO

-- ── Auto-update UpdatedAt on Bookings ────────────────────────
CREATE OR ALTER TRIGGER trg_Bookings_UpdatedAt
ON Bookings AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Bookings SET UpdatedAt = GETUTCDATE()
    WHERE Id IN (SELECT Id FROM inserted);
END
GO

-- ── Auto-update UpdatedAt on Users ───────────────────────────
CREATE OR ALTER TRIGGER trg_Users_UpdatedAt
ON Users AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Users SET UpdatedAt = GETUTCDATE()
    WHERE Id IN (SELECT Id FROM inserted);
END
GO

-- ── Auto-update UpdatedAt on AMCContracts ────────────────────
CREATE OR ALTER TRIGGER trg_AMCContracts_UpdatedAt
ON AMCContracts AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE AMCContracts SET UpdatedAt = GETUTCDATE()
    WHERE Id IN (SELECT Id FROM inserted);
END
GO

-- ── Auto-update UpdatedAt on Complaints ──────────────────────
CREATE OR ALTER TRIGGER trg_Complaints_UpdatedAt
ON Complaints AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Complaints SET UpdatedAt = GETUTCDATE()
    WHERE Id IN (SELECT Id FROM inserted);
END
GO

-- ── Audit: Booking status change log ─────────────────────────
CREATE OR ALTER TRIGGER trg_Bookings_AuditStatus
ON Bookings AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF UPDATE(Status)
    BEGIN
        INSERT INTO AuditLog (Action, TableName, RecordId, OldValue, NewValue)
        SELECT 'StatusChange','Bookings', i.Id, d.Status, i.Status
        FROM inserted i
        JOIN deleted d ON i.Id = d.Id
        WHERE i.Status <> d.Status;
    END
END
GO

-- ── Prevent delete of paid bookings ──────────────────────────
CREATE OR ALTER TRIGGER trg_Bookings_PreventDelete
ON Bookings INSTEAD OF DELETE
AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (SELECT 1 FROM deleted WHERE PaymentStatus = 'Paid')
    BEGIN
        RAISERROR('Cannot delete a Paid booking. Set status to Cancelled instead.', 16, 1);
        ROLLBACK;
        RETURN;
    END
    DELETE FROM Bookings WHERE Id IN (SELECT Id FROM deleted);
END
GO

-- ── Update Technician rating after review ─────────────────────
CREATE OR ALTER TRIGGER trg_Bookings_UpdateTechRating
ON Bookings AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF UPDATE(Rating)
    BEGIN
        UPDATE t SET
            Rating = (
                SELECT AVG(CAST(b.Rating AS DECIMAL(3,2)))
                FROM Bookings b
                WHERE b.TechnicianId = t.Id AND b.Rating IS NOT NULL
            )
        FROM Technicians t
        WHERE t.Id IN (SELECT TechnicianId FROM inserted WHERE Rating IS NOT NULL);
    END
END
GO

PRINT '✅ All triggers created successfully.';
GO
