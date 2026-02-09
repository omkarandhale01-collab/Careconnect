import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Pill, FileText, User, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { appointmentsApi, prescriptionsApi, medicalRecordsApi } from '@/db/api';
import type { Appointment, Prescription, MedicalRecord } from '@/types/index';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function Dashboard() {
  const { user, profile } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      
      setLoading(true);
      const [appointmentsData, prescriptionsData, recordsData] = await Promise.all([
        appointmentsApi.getAppointments(user.id, 5),
        prescriptionsApi.getPrescriptions(user.id, 5),
        medicalRecordsApi.getMedicalRecords(user.id, 5)
      ]);

      setAppointments(appointmentsData);
      setPrescriptions(prescriptionsData);
      setRecords(recordsData);
      setLoading(false);
    };

    fetchData();
  }, [user]);

  const stats = [
    {
      title: 'Upcoming Appointments',
      value: appointments.filter(a => a.status === 'scheduled').length,
      icon: Calendar,
      color: 'text-primary',
      link: '/appointments'
    },
    {
      title: 'Active Prescriptions',
      value: prescriptions.filter(p => p.status === 'active').length,
      icon: Pill,
      color: 'text-accent',
      link: '/prescriptions'
    },
    {
      title: 'Medical Records',
      value: records.length,
      icon: FileText,
      color: 'text-primary',
      link: '/records'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <div className="min-h-screen gradient-bg hexagon-pattern">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-3 mb-2">
            <Heart className="h-8 w-8 text-primary fill-primary animate-heartbeat" />
            <h1 className="text-4xl font-bold">
              Welcome back, {profile?.full_name || user?.email?.split('@')[0]}!
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Here's an overview of your health information
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-3 gap-6 mb-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Link to={stat.link}>
                  <Card className="card-healthcare cursor-pointer">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        {stat.title}
                      </CardTitle>
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-4xl font-bold">{stat.value}</div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-6"
        >
          {/* Recent Appointments */}
          <motion.div variants={itemVariants}>
            <Card className="card-healthcare">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      <span>Recent Appointments</span>
                    </CardTitle>
                    <CardDescription>Your upcoming medical appointments</CardDescription>
                  </div>
                  <Link to="/appointments">
                    <Button variant="outline" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-16 w-full bg-muted" />
                    ))}
                  </div>
                ) : appointments.length > 0 ? (
                  <div className="space-y-3">
                    {appointments.slice(0, 3).map((appointment) => (
                      <div
                        key={appointment.id}
                        className="p-3 rounded-lg border border-border bg-card/50"
                      >
                        <div className="font-medium">{appointment.doctor_name}</div>
                        <div className="text-sm text-muted-foreground">
                          {appointment.department} • {new Date(appointment.appointment_date).toLocaleDateString()}
                        </div>
                        <div className="text-xs mt-1">
                          <span className={`px-2 py-0.5 rounded-full ${
                            appointment.status === 'scheduled' ? 'bg-primary/10 text-primary' :
                            appointment.status === 'completed' ? 'bg-green-500/10 text-green-600' :
                            'bg-destructive/10 text-destructive'
                          }`}>
                            {appointment.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No appointments yet</p>
                    <Link to="/appointments">
                      <Button variant="link" className="mt-2">Book your first appointment</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Active Prescriptions */}
          <motion.div variants={itemVariants}>
            <Card className="card-healthcare">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Pill className="h-5 w-5 text-accent" />
                      <span>Active Prescriptions</span>
                    </CardTitle>
                    <CardDescription>Your current medications</CardDescription>
                  </div>
                  <Link to="/prescriptions">
                    <Button variant="outline" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-16 w-full bg-muted" />
                    ))}
                  </div>
                ) : prescriptions.filter(p => p.status === 'active').length > 0 ? (
                  <div className="space-y-3">
                    {prescriptions.filter(p => p.status === 'active').slice(0, 3).map((prescription) => (
                      <div
                        key={prescription.id}
                        className="p-3 rounded-lg border border-border bg-card/50"
                      >
                        <div className="font-medium">{prescription.medication_name}</div>
                        <div className="text-sm text-muted-foreground">
                          {prescription.dosage} • {prescription.frequency}
                        </div>
                        {prescription.doctor_name && (
                          <div className="text-xs text-muted-foreground mt-1">
                            Prescribed by {prescription.doctor_name}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Pill className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No active prescriptions</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-6"
        >
          <Card className="card-healthcare">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5 text-primary" />
                <span>Profile Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="font-medium">{profile?.email || 'Not set'}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Phone</div>
                  <div className="font-medium">{profile?.phone || 'Not set'}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Date of Birth</div>
                  <div className="font-medium">
                    {profile?.date_of_birth ? new Date(profile.date_of_birth).toLocaleDateString() : 'Not set'}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Account Type</div>
                  <div className="font-medium capitalize">{profile?.role || 'User'}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
