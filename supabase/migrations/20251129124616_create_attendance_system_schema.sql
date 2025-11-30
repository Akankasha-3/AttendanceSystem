/*
  # Employee Attendance System Database Schema

  ## Overview
  Complete database schema for employee attendance tracking system with employee and manager roles.

  ## Tables Created

  ### 1. users
  Stores all system users (employees and managers)
  - `id` (uuid, primary key) - Unique user identifier
  - `email` (text, unique) - User email for login
  - `password` (text) - Hashed password
  - `name` (text) - Full name
  - `role` (text) - User role: 'employee' or 'manager'
  - `employee_id` (text, unique) - Employee ID (e.g., EMP001)
  - `department` (text) - Department name
  - `created_at` (timestamptz) - Account creation timestamp

  ### 2. attendance
  Tracks daily attendance records for all employees
  - `id` (uuid, primary key) - Unique attendance record identifier
  - `user_id` (uuid, foreign key) - References users table
  - `date` (date) - Attendance date
  - `check_in_time` (timestamptz) - Check-in timestamp
  - `check_out_time` (timestamptz) - Check-out timestamp (nullable)
  - `status` (text) - Attendance status: 'present', 'absent', 'late', 'half-day'
  - `total_hours` (numeric) - Total hours worked
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Users can only read their own user data
  - Employees can only view/modify their own attendance
  - Managers can view all attendance records
  - Authentication required for all operations

  ## Indexes
  - Index on attendance.user_id for fast user lookups
  - Index on attendance.date for date-based queries
  - Composite index on (user_id, date) for efficient filtering

  ## Important Notes
  1. Passwords should be hashed before storage (use bcrypt or similar)
  2. Check-in time determines if employee is late (after 9:00 AM)
  3. Total hours calculated as difference between check-out and check-in
  4. One attendance record per user per day (enforced by unique constraint)
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  name text NOT NULL,
  role text NOT NULL CHECK (role IN ('employee', 'manager')),
  employee_id text UNIQUE NOT NULL,
  department text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create attendance table
CREATE TABLE IF NOT EXISTS attendance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date date NOT NULL,
  check_in_time timestamptz,
  check_out_time timestamptz,
  status text NOT NULL CHECK (status IN ('present', 'absent', 'late', 'half-day')),
  total_hours numeric(4,2) DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_attendance_user_id ON attendance(user_id);
CREATE INDEX IF NOT EXISTS idx_attendance_date ON attendance(date);
CREATE INDEX IF NOT EXISTS idx_attendance_user_date ON attendance(user_id, date);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

-- Users table policies
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Allow registration"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Attendance table policies for employees
CREATE POLICY "Employees can view own attendance"
  ON attendance FOR SELECT
  TO authenticated
  USING (
    user_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'manager'
    )
  );

CREATE POLICY "Employees can create own attendance"
  ON attendance FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Employees can update own attendance"
  ON attendance FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Attendance table policies for managers
CREATE POLICY "Managers can view all attendance"
  ON attendance FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'manager'
    )
  );
