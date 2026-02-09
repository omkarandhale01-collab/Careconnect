import { supabase } from './supabase';
import type { Appointment, Prescription, MedicalRecord, Profile } from '@/types/index';

// Profile API
export const profileApi = {
  getProfile: async (userId: string): Promise<Profile | null> => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching profile:', error);
      return null;
    }
    return data;
  },

  updateProfile: async (userId: string, updates: Partial<Profile>): Promise<boolean> => {
    const { error } = await supabase
      .from('profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', userId);

    if (error) {
      console.error('Error updating profile:', error);
      return false;
    }
    return true;
  },

  getAllProfiles: async (): Promise<Profile[]> => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching profiles:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  updateUserRole: async (userId: string, role: 'user' | 'admin'): Promise<boolean> => {
    const { error } = await supabase
      .from('profiles')
      .update({ role, updated_at: new Date().toISOString() })
      .eq('id', userId);

    if (error) {
      console.error('Error updating user role:', error);
      return false;
    }
    return true;
  }
};

// Appointments API
export const appointmentsApi = {
  getAppointments: async (userId: string, limit = 50): Promise<Appointment[]> => {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('user_id', userId)
      .order('appointment_date', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching appointments:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  getDoctorAppointments: async (doctorId: string, limit = 50): Promise<Appointment[]> => {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('doctor_id', doctorId)
      .order('appointment_date', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching doctor appointments:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  getAllDoctors: async (): Promise<Profile[]> => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'doctor')
      .order('full_name', { ascending: true });

    if (error) {
      console.error('Error fetching doctors:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  createAppointment: async (appointment: Omit<Appointment, 'id' | 'created_at' | 'updated_at'>): Promise<boolean> => {
    const { error } = await supabase
      .from('appointments')
      .insert(appointment);

    if (error) {
      console.error('Error creating appointment:', error);
      return false;
    }
    return true;
  },

  updateAppointment: async (id: string, updates: Partial<Appointment>): Promise<boolean> => {
    const { error } = await supabase
      .from('appointments')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error updating appointment:', error);
      return false;
    }
    return true;
  },

  deleteAppointment: async (id: string): Promise<boolean> => {
    const { error} = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting appointment:', error);
      return false;
    }
    return true;
  }
};

// Prescriptions API
export const prescriptionsApi = {
  getPrescriptions: async (userId: string, limit = 50): Promise<Prescription[]> => {
    const { data, error } = await supabase
      .from('prescriptions')
      .select('*')
      .eq('user_id', userId)
      .order('prescribed_date', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching prescriptions:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  createPrescription: async (prescription: Omit<Prescription, 'id' | 'created_at' | 'updated_at'>): Promise<boolean> => {
    const { error } = await supabase
      .from('prescriptions')
      .insert(prescription);

    if (error) {
      console.error('Error creating prescription:', error);
      return false;
    }
    return true;
  },

  updatePrescriptionStatus: async (id: string, status: 'active' | 'completed' | 'discontinued'): Promise<boolean> => {
    const { error } = await supabase
      .from('prescriptions')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error updating prescription status:', error);
      return false;
    }
    return true;
  }
};

// Medical Records API
export const medicalRecordsApi = {
  getMedicalRecords: async (userId: string, limit = 50): Promise<MedicalRecord[]> => {
    const { data, error } = await supabase
      .from('medical_records')
      .select('*')
      .eq('user_id', userId)
      .order('record_date', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching medical records:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  createMedicalRecord: async (record: Omit<MedicalRecord, 'id' | 'created_at' | 'updated_at'>): Promise<boolean> => {
    const { error } = await supabase
      .from('medical_records')
      .insert(record);

    if (error) {
      console.error('Error creating medical record:', error);
      return false;
    }
    return true;
  }
};
