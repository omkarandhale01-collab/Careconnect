export interface Option {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  withCount?: boolean;
}

export type UserRole = 'patient' | 'doctor' | 'admin';

export interface Profile {
  id: string;
  email: string | null;
  role: UserRole;
  full_name: string | null;
  date_of_birth: string | null;
  phone: string | null;
  specialization?: string | null;
  license_number?: string | null;
  years_of_experience?: number | null;
  bio?: string | null;
  consultation_fee?: number | null;
  available_days?: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface Appointment {
  id: string;
  user_id: string;
  doctor_id?: string | null;
  doctor_name: string;
  department: string;
  appointment_date: string;
  time_slot?: string | null;
  reason?: string | null;
  patient_name?: string | null;
  patient_phone?: string | null;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Prescription {
  id: string;
  user_id: string;
  medication_name: string;
  dosage: string;
  frequency: string;
  prescribed_date: string;
  end_date: string | null;
  doctor_name: string | null;
  instructions: string | null;
  status: 'active' | 'completed' | 'discontinued';
  created_at: string;
  updated_at: string;
}

export interface MedicalRecord {
  id: string;
  user_id: string;
  record_type: string;
  title: string;
  description: string | null;
  record_date: string;
  doctor_name: string | null;
  facility: string | null;
  created_at: string;
  updated_at: string;
}
