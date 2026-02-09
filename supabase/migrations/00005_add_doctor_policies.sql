-- Add policies for doctor role
DROP POLICY IF EXISTS "Doctors can view other profiles" ON public.profiles;
CREATE POLICY "Doctors can view other profiles" ON public.profiles
  FOR SELECT TO authenticated USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'doctor'::public.user_role)
  );

DROP POLICY IF EXISTS "Doctors can view their appointments" ON public.appointments;
CREATE POLICY "Doctors can view their appointments" ON public.appointments
  FOR SELECT TO authenticated USING (auth.uid() = doctor_id);

DROP POLICY IF EXISTS "Doctors can update their appointments" ON public.appointments;
CREATE POLICY "Doctors can update their appointments" ON public.appointments
  FOR UPDATE TO authenticated USING (auth.uid() = doctor_id);

DROP POLICY IF EXISTS "Doctors can view prescriptions" ON public.prescriptions;
CREATE POLICY "Doctors can view prescriptions" ON public.prescriptions
  FOR SELECT TO authenticated USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'doctor'::public.user_role)
  );

DROP POLICY IF EXISTS "Doctors can create prescriptions" ON public.prescriptions;
CREATE POLICY "Doctors can create prescriptions" ON public.prescriptions
  FOR INSERT TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'doctor'::public.user_role)
  );

DROP POLICY IF EXISTS "Doctors can update prescriptions" ON public.prescriptions;
CREATE POLICY "Doctors can update prescriptions" ON public.prescriptions
  FOR UPDATE TO authenticated USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'doctor'::public.user_role)
  );

DROP POLICY IF EXISTS "Doctors can view medical records" ON public.medical_records;
CREATE POLICY "Doctors can view medical records" ON public.medical_records
  FOR SELECT TO authenticated USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'doctor'::public.user_role)
  );

DROP POLICY IF EXISTS "Doctors can create medical records" ON public.medical_records;
CREATE POLICY "Doctors can create medical records" ON public.medical_records
  FOR INSERT TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'doctor'::public.user_role)
  );

DROP POLICY IF EXISTS "Doctors can update medical records" ON public.medical_records;
CREATE POLICY "Doctors can update medical records" ON public.medical_records
  FOR UPDATE TO authenticated USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'doctor'::public.user_role)
  );