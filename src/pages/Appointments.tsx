import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Calendar as CalendarIcon, Plus, Trash2, Edit } from 'lucide-react';
import { motion } from 'framer-motion';
import { appointmentsApi } from '@/db/api';
import type { Appointment } from '@/types/index';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';

interface AppointmentForm {
  doctor_name: string;
  department: string;
  appointment_date: string;
  notes: string;
}

export default function Appointments() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<AppointmentForm>({
    defaultValues: {
      doctor_name: '',
      department: '',
      appointment_date: '',
      notes: ''
    }
  });

  const fetchAppointments = async () => {
    if (!user) return;
    setLoading(true);
    const data = await appointmentsApi.getAppointments(user.id);
    setAppointments(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchAppointments();
  }, [user]);

  const onSubmit = async (data: AppointmentForm) => {
    if (!user) return;

    setSubmitting(true);
    const success = await appointmentsApi.createAppointment({
      user_id: user.id,
      doctor_name: data.doctor_name,
      department: data.department,
      appointment_date: new Date(data.appointment_date).toISOString(),
      status: 'scheduled',
      notes: data.notes || null
    });

    setSubmitting(false);

    if (success) {
      toast({
        title: 'Success',
        description: 'Appointment booked successfully!'
      });
      setDialogOpen(false);
      form.reset();
      fetchAppointments();
    } else {
      toast({
        title: 'Error',
        description: 'Failed to book appointment. Please try again.',
        variant: 'destructive'
      });
    }
  };

  const handleDelete = async (id: string) => {
    const success = await appointmentsApi.deleteAppointment(id);
    if (success) {
      toast({
        title: 'Success',
        description: 'Appointment cancelled successfully'
      });
      fetchAppointments();
    } else {
      toast({
        title: 'Error',
        description: 'Failed to cancel appointment',
        variant: 'destructive'
      });
    }
  };

  const handleStatusChange = async (id: string, status: 'scheduled' | 'completed' | 'cancelled') => {
    const success = await appointmentsApi.updateAppointment(id, { status });
    if (success) {
      toast({
        title: 'Success',
        description: 'Appointment status updated'
      });
      fetchAppointments();
    }
  };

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
    <div className="min-h-screen gradient-bg hexagon-pattern relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold flex items-center space-x-3">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20"
              >
                <CalendarIcon className="h-10 w-10 text-primary" />
              </motion.div>
              <span className="gradient-text-animated">Appointments</span>
            </h1>
            <p className="text-muted-foreground text-lg mt-2 ml-16">
              Manage your medical appointments
            </p>
          </div>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="btn-accent">
                <Plus className="h-4 w-4 mr-2" />
                Book Appointment
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Book New Appointment</DialogTitle>
                <DialogDescription>
                  Schedule a new medical appointment
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="doctor_name"
                    rules={{ required: 'Doctor name is required' }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Doctor Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Dr. Smith" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="department"
                    rules={{ required: 'Department is required' }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Department</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select department" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="General Practice">General Practice</SelectItem>
                              <SelectItem value="Cardiology">Cardiology</SelectItem>
                              <SelectItem value="Dermatology">Dermatology</SelectItem>
                              <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                              <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                              <SelectItem value="Psychiatry">Psychiatry</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="appointment_date"
                    rules={{ required: 'Date and time are required' }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date & Time</FormLabel>
                        <FormControl>
                          <Input type="datetime-local" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Notes (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Any additional information..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full btn-primary" disabled={submitting}>
                    {submitting ? 'Booking...' : 'Book Appointment'}
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Appointments List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {loading ? (
            <>
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-40 w-full bg-muted" />
              ))}
            </>
          ) : appointments.length > 0 ? (
            appointments.map((appointment) => (
              <motion.div key={appointment.id} variants={itemVariants}>
                <Card className="card-healthcare bg-gradient-to-br from-card to-card/50 border-primary/20">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-2xl flex items-center space-x-2">
                          <span>{appointment.doctor_name}</span>
                        </CardTitle>
                        <CardDescription className="text-base mt-2 flex items-center space-x-2">
                          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                            {appointment.department}
                          </span>
                        </CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Select
                          value={appointment.status}
                          onValueChange={(value) => handleStatusChange(appointment.id, value as any)}
                        >
                          <SelectTrigger className="w-36 border-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="scheduled">Scheduled</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleDelete(appointment.id)}
                          className="hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-smooth"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <div className="text-sm text-muted-foreground font-medium">Date & Time</div>
                        <div className="text-base font-semibold">
                          {new Date(appointment.appointment_date).toLocaleString()}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm text-muted-foreground font-medium">Status</div>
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
                      {appointment.notes && (
                        <div className="md:col-span-2 space-y-1">
                          <div className="text-sm text-muted-foreground font-medium">Notes</div>
                          <div className="p-3 bg-secondary/30 rounded-lg text-sm">{appointment.notes}</div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          ) : (
            <motion.div variants={itemVariants}>
              <Card className="card-healthcare">
                <CardContent className="text-center py-16">
                  <CalendarIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-xl font-semibold mb-2">No appointments yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Book your first appointment to get started
                  </p>
                  <Button className="btn-accent" onClick={() => setDialogOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Book Appointment
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
