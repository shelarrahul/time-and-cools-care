-- ============================================================
--  TIME AND COOLS CARE — MS SQL SERVER DATABASE SETUP
--  Script 01: Create Database & Configuration
--  Run this script FIRST as SA / sysadmin
-- ============================================================

USE master;
GO

-- Drop if exists (comment out in production!)
IF EXISTS (SELECT name FROM sys.databases WHERE name = N'TimeAndCoolsCare')
BEGIN
    ALTER DATABASE TimeAndCoolsCare SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE TimeAndCoolsCare;
END
GO

-- Create Database
CREATE DATABASE TimeAndCoolsCare
    COLLATE SQL_Latin1_General_CP1_CI_AS;
GO

ALTER DATABASE TimeAndCoolsCare SET RECOVERY SIMPLE;
ALTER DATABASE TimeAndCoolsCare SET AUTO_SHRINK OFF;
ALTER DATABASE TimeAndCoolsCare SET AUTO_CREATE_STATISTICS ON;
ALTER DATABASE TimeAndCoolsCare SET AUTO_UPDATE_STATISTICS ON;
GO

USE TimeAndCoolsCare;
GO

PRINT '✅ Database TimeAndCoolsCare created successfully.';
GO
