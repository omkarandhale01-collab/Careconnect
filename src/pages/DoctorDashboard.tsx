import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { appointmentsApi, prescriptionsApi, medicalRecordsApi } from '@/db/api';
import { Appointment, Prescription, MedicalRecord, Profile } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Pill, FileText, Users, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function DoctorDashboard() {
  const { user, profile } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      
      setLoading(true);
      const appointmentsData = await appointmentsApi.getDoctorAppointments(user.id);
      setAppointments(appointmentsData);
      setLoading(false);
    };

    fetchData();
  }, [user]);

  const todayAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.appointment_date);
    const today = new Date();
    return aptDate.toDateString() === today.toDateString();
  });

  const upcomingAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.appointment_date);
    const today = new Date();
    return aptDate > today && apt.status === 'scheduled';
  });

  const completedToday = todayAppointments.filter(apt => apt.status === 'completed').length;

  const stats = [
    {
      title: 'Today\'s Appointments',
      value: todayAppointments.length,
      icon: Calendar,
      color: 'text-primary',
      link: '/doctor/appointments'
    },
    {
      title: 'Upcoming',
      value: upcomingAppointments.length,
      icon: Clock,
      color: 'text-accent',
      link: '/doctor/appointments'
    },
    {
      title: 'Completed Today',
      value: completedToday,
      icon: CheckCircle,
      color: 'text-green-600',
      link: '/doctor/appointments'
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
      transition: { duration: 0.5 }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg hexagon-pattern flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 109, 119, 0.92), rgba(0, 109, 119, 0.92)), url('https://miaoda-site-img.s3cdn.medo.dev/images/KLing_568060ca-2da7-4917-9cf7-23cbcde42578.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="flex items-center space-x-4 mb-3">
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut"
              }}
              className="p-3 rounded-2xl bg-gradient-to-br from-accent/30 to-primary/30 backdrop-blur-sm"
            >
              <Users className="h-10 w-10 text-white" />
            </motion.div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                Welcome, <span className="text-accent">Dr. {profile?.full_name || user?.email?.split('@')[0]}</span>!
              </h1>
              <p className="text-white/80 text-lg mt-1">
                {profile?.specialization || 'Healthcare Professional'}
              </p>
            </div>
          </div>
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
                  <motion.div
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card className="card-healthcare cursor-pointer bg-card/95 backdrop-blur-xl border-white/20 shadow-2xl">
                      <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                          {stat.title}
                        </CardTitle>
                        <div className={`p-2 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10`}>
                          <Icon className={`h-5 w-5 ${stat.color}`} />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <motion.div 
                          className="text-5xl font-bold gradient-text"
                          initial={{ scale: 0.5 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          {stat.value}
                        </motion.div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Today's Appointments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-8"
        >
          <Card className="card-healthcare bg-card/95 backdrop-blur-xl border-white/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <span>Today's Appointments</span>
              </CardTitle>
              <CardDescription>Manage your appointments for today</CardDescription>
            </CardHeader>
            <CardContent>
              {todayAppointments.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No appointments scheduled for today
                </div>
              ) : (
                <div className="space-y-4">
                  {todayAppointments.slice(0, 5).map((appointment) => (
                    <div
                      key={appointment.id}
                      className="p-4 rounded-xl border border-border bg-gradient-to-br from-card to-card/50 hover:border-primary/30 transition-smooth"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-semibold text-lg">{appointment.patient_name || 'Patient'}</div>
                          <div className="text-sm text-muted-foreground mt-1">
                            {appointment.time_slot || new Date(appointment.appointment_date).toLocaleTimeString()}
                          </div>
                          {appointment.reason && (
                            <div className="text-sm mt-2 text-muted-foreground">
                              Reason: {appointment.reason}
                            </div>
                          )}
                        </div>
                        <div>
                          <span className={`status-badge ${
                            appointment.status === 'scheduled' ? 'bg-primary/10 text-primary' :
                            appointment.status === 'completed' ? 'bg-green-500/10 text-green-600' :
                            'bg-destructive/10 text-destructive'
                          }`}>
                            {appointment.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <Link to="/doctor/prescriptions">
            <Card className="card-healthcare cursor-pointer bg-gradient-to-br from-accent/10 to-primary/10 backdrop-blur-xl border-white/20 shadow-2xl hover:scale-105 transition-transform">
              <CardHeader>
                <CardTitle className="text-xl flex items-center space-x-3">
                  <Pill className="h-6 w-6 text-accent" />
                  <span>Manage Prescriptions</span>
                </CardTitle>
                <CardDescription>Create and manage patient prescriptions</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/doctor/records">
            <Card className="card-healthcare cursor-pointer bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-xl border-white/20 shadow-2xl hover:scale-105 transition-transform">
              <CardHeader>
                <CardTitle className="text-xl flex items-center space-x-3">
                  <FileText className="h-6 w-6 text-primary" />
                  <span>Medical Records</span>
                </CardTitle>
                <CardDescription>View and update patient medical records</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
