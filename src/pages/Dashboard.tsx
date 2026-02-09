import { useAuth } from '@/contexts/AuthContext';
import DoctorDashboard from './DoctorDashboard';
import PatientDashboard from './PatientDashboard';
import AdminDashboard from './Admin';

export default function Dashboard() {
  const { profile } = useAuth();

  if (!profile) {
    return (
      <div className="min-h-screen gradient-bg hexagon-pattern flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Render appropriate dashboard based on role
  if (profile.role === 'doctor') {
    return <DoctorDashboard />;
  }

  if (profile.role === 'admin') {
    return <AdminDashboard />;
  }

  // Default: patient dashboard
  return <PatientDashboard />;
}
