-- ============================================================
--  TIME AND COOLS CARE — MS SQL SERVER
--  Script 10: Master Runner — Executes All Scripts In Order
--  Run this as SA/sysadmin in SSMS or sqlcmd
-- ============================================================

PRINT '══════════════════════════════════════════════════════';
PRINT '  TIME AND COOLS CARE — DATABASE DEPLOYMENT STARTED  ';
PRINT '══════════════════════════════════════════════════════';
PRINT '';

-- ── Step 1: Create Database ───────────────────────────────────
PRINT '📁 Step 1: Creating database...';
:r "01_CREATE_DATABASE.sql"
PRINT '';

-- ── Step 2: Create Tables ─────────────────────────────────────
PRINT '📋 Step 2: Creating tables...';
:r "02_CREATE_TABLES.sql"
PRINT '';

-- ── Step 3: Indexes ───────────────────────────────────────────
PRINT '⚡ Step 3: Creating indexes...';
:r "03_INDEXES_AND_CONSTRAINTS.sql"
PRINT '';

-- ── Step 4: Seed Data ─────────────────────────────────────────
PRINT '🌱 Step 4: Inserting seed data...';
:r "04_SEED_DATA.sql"
PRINT '';

-- ── Step 5: Views ─────────────────────────────────────────────
PRINT '👁️  Step 5: Creating views...';
:r "05_VIEWS.sql"
PRINT '';

-- ── Step 6: Stored Procedures ─────────────────────────────────
PRINT '⚙️  Step 6: Creating stored procedures...';
:r "06_STORED_PROCEDURES.sql"
PRINT '';

-- ── Step 7: Triggers ──────────────────────────────────────────
PRINT '🔔 Step 7: Creating triggers...';
:r "07_TRIGGERS.sql"
PRINT '';

-- ── Step 8: SQL Agent Jobs ────────────────────────────────────
PRINT '⏰ Step 8: Creating SQL Agent Jobs...';
:r "08_SQL_AGENT_JOBS.sql"
PRINT '';

PRINT '══════════════════════════════════════════════════════';
PRINT '  ✅ DEPLOYMENT COMPLETE!                            ';
PRINT '  Database: TimeAndCoolsCare                         ';
PRINT '  Tables: 15  |  Views: 6  |  SPs: 12  |  Jobs: 2  ';
PRINT '══════════════════════════════════════════════════════';
GO
