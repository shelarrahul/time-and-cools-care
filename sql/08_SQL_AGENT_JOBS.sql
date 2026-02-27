-- ============================================================
--  TIME AND COOLS CARE — MS SQL SERVER DATABASE SETUP
--  Script 08: SQL Server Agent Jobs (Scheduled Tasks)
--  Requires SQL Server Agent to be running
-- ============================================================

USE msdb;
GO

-- ── Job 1: Daily AMC Expiry Check ─────────────────────────────
EXEC sp_add_job
    @job_name = N'TCC_Daily_AMC_Expiry_Check';

EXEC sp_add_jobstep
    @job_name   = N'TCC_Daily_AMC_Expiry_Check',
    @step_name  = N'Expire AMC Contracts',
    @command    = N'USE TimeAndCoolsCare; EXEC usp_ExpireAMCContracts;',
    @database_name = N'TimeAndCoolsCare';

EXEC sp_add_schedule
    @schedule_name = N'Daily_Midnight',
    @freq_type     = 4,        -- Daily
    @freq_interval = 1,
    @active_start_time = 000000; -- 00:00:00

EXEC sp_attach_schedule
    @job_name      = N'TCC_Daily_AMC_Expiry_Check',
    @schedule_name = N'Daily_Midnight';

EXEC sp_add_jobserver
    @job_name = N'TCC_Daily_AMC_Expiry_Check';
GO

-- ── Job 2: Daily AMC Reminders ────────────────────────────────
EXEC sp_add_job
    @job_name = N'TCC_Daily_AMC_Reminders';

EXEC sp_add_jobstep
    @job_name   = N'TCC_Daily_AMC_Reminders',
    @step_name  = N'Send AMC Reminders',
    @command    = N'USE TimeAndCoolsCare; EXEC usp_SendAMCReminders;',
    @database_name = N'TimeAndCoolsCare';

EXEC sp_add_schedule
    @schedule_name = N'Daily_9AM',
    @freq_type     = 4,
    @freq_interval = 1,
    @active_start_time = 090000;  -- 09:00:00

EXEC sp_attach_schedule
    @job_name      = N'TCC_Daily_AMC_Reminders',
    @schedule_name = N'Daily_9AM';

EXEC sp_add_jobserver
    @job_name = N'TCC_Daily_AMC_Reminders';
GO

PRINT '✅ SQL Agent Jobs created successfully.';
GO
