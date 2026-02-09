-- Add new columns to profiles for doctor information
ALTER TABLE public.profiles 
  ADD COLUMN IF NOT EXISTS specialization text,
  ADD COLUMN IF NOT EXISTS license_number text,
  ADD COLUMN IF NOT EXISTS years_of_experience integer,
  ADD COLUMN IF NOT EXISTS bio text,
  ADD COLUMN IF NOT EXISTS consultation_fee numeric(10,2),
  ADD COLUMN IF NOT EXISTS available_days text[];