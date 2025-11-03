/*
  # Income Tax Department Database Schema

  ## Overview
  Complete database structure for Income Tax Department portal with user management,
  PAN card applications, tax returns, and related services.

  ## New Tables

  ### 1. profiles
  Extended user profile information
  - `id` (uuid, references auth.users)
  - `full_name` (text)
  - `date_of_birth` (date)
  - `pan_number` (text, unique)
  - `aadhaar_number` (text)
  - `phone` (text)
  - `address` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. pan_applications
  PAN card application submissions
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `application_number` (text, unique)
  - `full_name` (text)
  - `father_name` (text)
  - `date_of_birth` (date)
  - `email` (text)
  - `phone` (text)
  - `address` (text)
  - `status` (text) - pending, approved, rejected
  - `application_type` (text) - new, correction, reprint
  - `submitted_at` (timestamptz)
  - `processed_at` (timestamptz)

  ### 3. tax_returns
  Income tax return filings
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `pan_number` (text)
  - `assessment_year` (text)
  - `return_type` (text) - ITR1, ITR2, ITR3, ITR4
  - `total_income` (numeric)
  - `tax_payable` (numeric)
  - `tax_paid` (numeric)
  - `refund_amount` (numeric)
  - `status` (text) - draft, filed, verified, processed
  - `acknowledgement_number` (text)
  - `filed_at` (timestamptz)
  - `verified_at` (timestamptz)

  ### 4. tax_payments
  Tax payment records
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `pan_number` (text)
  - `assessment_year` (text)
  - `payment_type` (text) - advance_tax, self_assessment, tds
  - `amount` (numeric)
  - `challan_number` (text, unique)
  - `payment_date` (date)
  - `status` (text) - pending, completed, failed

  ### 5. tax_slabs
  Income tax slab information
  - `id` (uuid, primary key)
  - `assessment_year` (text)
  - `regime_type` (text) - old, new
  - `min_income` (numeric)
  - `max_income` (numeric)
  - `tax_rate` (numeric)
  - `applicable_to` (text) - individual, senior_citizen, super_senior

  ## Security
  - Enable RLS on all tables
  - Policies for authenticated users to manage their own data
  - Admin access for tax_slabs table
*/

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  date_of_birth date,
  pan_number text UNIQUE,
  aadhaar_number text,
  phone text,
  address text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- PAN Applications table
CREATE TABLE IF NOT EXISTS pan_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  application_number text UNIQUE NOT NULL,
  full_name text NOT NULL,
  father_name text NOT NULL,
  date_of_birth date NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  status text DEFAULT 'pending',
  application_type text DEFAULT 'new',
  submitted_at timestamptz DEFAULT now(),
  processed_at timestamptz
);

ALTER TABLE pan_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own applications"
  ON pan_applications FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create applications"
  ON pan_applications FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own applications"
  ON pan_applications FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Tax Returns table
CREATE TABLE IF NOT EXISTS tax_returns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  pan_number text NOT NULL,
  assessment_year text NOT NULL,
  return_type text DEFAULT 'ITR1',
  total_income numeric DEFAULT 0,
  tax_payable numeric DEFAULT 0,
  tax_paid numeric DEFAULT 0,
  refund_amount numeric DEFAULT 0,
  status text DEFAULT 'draft',
  acknowledgement_number text,
  filed_at timestamptz DEFAULT now(),
  verified_at timestamptz
);

ALTER TABLE tax_returns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own returns"
  ON tax_returns FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create returns"
  ON tax_returns FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own returns"
  ON tax_returns FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own draft returns"
  ON tax_returns FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id AND status = 'draft');

-- Tax Payments table
CREATE TABLE IF NOT EXISTS tax_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  pan_number text NOT NULL,
  assessment_year text NOT NULL,
  payment_type text NOT NULL,
  amount numeric NOT NULL,
  challan_number text UNIQUE,
  payment_date date DEFAULT CURRENT_DATE,
  status text DEFAULT 'pending'
);

ALTER TABLE tax_payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own payments"
  ON tax_payments FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create payments"
  ON tax_payments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Tax Slabs table (public read access)
CREATE TABLE IF NOT EXISTS tax_slabs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_year text NOT NULL,
  regime_type text NOT NULL,
  min_income numeric NOT NULL,
  max_income numeric,
  tax_rate numeric NOT NULL,
  applicable_to text DEFAULT 'individual'
);

ALTER TABLE tax_slabs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view tax slabs"
  ON tax_slabs FOR SELECT
  TO authenticated
  USING (true);

-- Insert sample tax slab data for 2024-25
INSERT INTO tax_slabs (assessment_year, regime_type, min_income, max_income, tax_rate, applicable_to) VALUES
('2024-25', 'new', 0, 300000, 0, 'individual'),
('2024-25', 'new', 300001, 700000, 5, 'individual'),
('2024-25', 'new', 700001, 1000000, 10, 'individual'),
('2024-25', 'new', 1000001, 1200000, 15, 'individual'),
('2024-25', 'new', 1200001, 1500000, 20, 'individual'),
('2024-25', 'new', 1500001, NULL, 30, 'individual'),
('2024-25', 'old', 0, 250000, 0, 'individual'),
('2024-25', 'old', 250001, 500000, 5, 'individual'),
('2024-25', 'old', 500001, 1000000, 20, 'individual'),
('2024-25', 'old', 1000001, NULL, 30, 'individual')
ON CONFLICT DO NOTHING;