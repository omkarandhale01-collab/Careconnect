-- Add new enum values for roles
ALTER TYPE public.user_role ADD VALUE IF NOT EXISTS 'patient';
ALTER TYPE public.user_role ADD VALUE IF NOT EXISTS 'doctor';