-- Seed Data for Employee Attendance System
-- This file contains sample data for testing the application

-- Note: Before running this seed data, you need to create auth users in Supabase Auth
-- Then use their generated UUIDs in the users table below

-- Sample Users (Replace UUIDs with actual auth.users IDs from Supabase)
-- Manager Account:
-- Email: manager@company.com
-- Password: manager123

-- Employee Accounts:
-- Email: john.doe@company.com, Password: employee123
-- Email: jane.smith@company.com, Password: employee123
-- Email: bob.wilson@company.com, Password: employee123
-- Email: alice.brown@company.com, Password: employee123

-- Instructions to create seed data:
-- 1. Register users through the application UI
-- 2. Or manually create auth users in Supabase Auth dashboard
-- 3. Then run attendance seed data queries below

-- Sample Attendance Records (use after creating users)
-- These are examples - you'll need to replace user_id with actual UUIDs

/*
-- Example: Insert sample attendance for testing
-- Replace 'USER_UUID_HERE' with actual user IDs

INSERT INTO attendance (user_id, date, check_in_time, check_out_time, status, total_hours)
VALUES
  ('USER_UUID_HERE', '2025-11-25', '2025-11-25 08:45:00+00', '2025-11-25 17:30:00+00', 'present', 8.75),
  ('USER_UUID_HERE', '2025-11-26', '2025-11-26 09:15:00+00', '2025-11-26 17:45:00+00', 'late', 8.5),
  ('USER_UUID_HERE', '2025-11-27', '2025-11-27 08:30:00+00', '2025-11-27 17:00:00+00', 'present', 8.5),
  ('USER_UUID_HERE', '2025-11-28', '2025-11-28 09:30:00+00', '2025-11-28 13:30:00+00', 'half-day', 4.0);
*/

-- Quick Start Guide:
-- 1. Use the application's registration page to create accounts
-- 2. Create one manager account (use role: manager)
-- 3. Create multiple employee accounts (use role: employee)
-- 4. Log in as employees and mark attendance using Check In/Check Out
-- 5. Log in as manager to view all attendance records and export reports

-- Sample Employee IDs to use:
-- EMP001, EMP002, EMP003, EMP004, EMP005
-- MNG001 (for manager)

-- Sample Departments:
-- Engineering, Marketing, Sales, HR, Operations
