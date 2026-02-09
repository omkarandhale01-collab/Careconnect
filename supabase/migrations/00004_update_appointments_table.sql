-- Update appointments table with new fields
ALTER TABLE public.appointments
  ADD COLUMN IF NOT EXISTS doctor_id uuid REFERENCES public.profiles(id),
  ADD COLUMN IF NOT EXISTS time_slot text,
  ADD COLUMN IF NOT EXISTS reason text,
  ADD COLUMN IF NOT EXISTS patient_name text,
  ADD COLUMN IF NOT EXISTS patient_phone text;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_appointments_doctor_id ON public.appointments(doctor_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);