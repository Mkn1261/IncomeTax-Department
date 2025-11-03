import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Profile {
  id: string;
  full_name: string;
  date_of_birth: string | null;
  pan_number: string | null;
  aadhaar_number: string | null;
  phone: string | null;
  address: string | null;
  created_at: string;
  updated_at: string;
}

export interface PANApplication {
  id: string;
  user_id: string;
  application_number: string;
  full_name: string;
  father_name: string;
  date_of_birth: string;
  email: string;
  phone: string;
  address: string;
  status: string;
  application_type: string;
  submitted_at: string;
  processed_at: string | null;
}

export interface TaxReturn {
  id: string;
  user_id: string;
  pan_number: string;
  assessment_year: string;
  return_type: string;
  total_income: number;
  tax_payable: number;
  tax_paid: number;
  refund_amount: number;
  status: string;
  acknowledgement_number: string | null;
  filed_at: string;
  verified_at: string | null;
}

export interface TaxPayment {
  id: string;
  user_id: string;
  pan_number: string;
  assessment_year: string;
  payment_type: string;
  amount: number;
  challan_number: string | null;
  payment_date: string;
  status: string;
}

export interface TaxSlab {
  id: string;
  assessment_year: string;
  regime_type: string;
  min_income: number;
  max_income: number | null;
  tax_rate: number;
  applicable_to: string;
}
