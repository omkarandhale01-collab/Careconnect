import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Pill, CheckCircle, XCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { prescriptionsApi } from '@/db/api';
import type { Prescription } from '@/types/index';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Prescriptions() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('active');

  const fetchPrescriptions = async () => {
    if (!user) return;
    setLoading(true);
    const data = await prescriptionsApi.getPrescriptions(user.id);
    setPrescriptions(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPrescriptions();
  }, [user]);

  const handleStatusChange = async (id: string, status: 'active' | 'completed' | 'discontinued') => {
    const success = await prescriptionsApi.updatePrescriptionStatus(id, status);
    if (success) {
      toast({
        title: 'Success',
        description: 'Prescription status updated'
      });
      fetchPrescriptions();
    } else {
      toast({
        title: 'Error',
        description: 'Failed to update prescription status',
        variant: 'destructive'
      });
    }
  };

  const filterPrescriptions = (status: string) => {
    return prescriptions.filter(p => p.status === status);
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

  const PrescriptionCard = ({ prescription }: { prescription: Prescription }) => (
    <Card className="card-healthcare bg-gradient-to-br from-card to-card/50 border-accent/20">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-2xl flex items-center space-x-3">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="p-2 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20"
              >
                <Pill className="h-6 w-6 text-accent" />
              </motion.div>
              <span>{prescription.medication_name}</span>
            </CardTitle>
            <CardDescription className="text-base mt-3 ml-12">
              <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mr-2">
                {prescription.dosage}
              </span>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                {prescription.frequency}
              </span>
            </CardDescription>
          </div>
          <div>
            <span className={`status-badge ${
              prescription.status === 'active' ? 'bg-primary/10 text-primary' :
              prescription.status === 'completed' ? 'bg-green-500/10 text-green-600' :
              'bg-destructive/10 text-destructive'
            }`}>
              {prescription.status}
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground font-medium">Prescribed Date</div>
            <div className="text-base font-semibold">
              {new Date(prescription.prescribed_date).toLocaleDateString()}
            </div>
          </div>
          {prescription.end_date && (
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground font-medium">End Date</div>
              <div className="text-base font-semibold">
                {new Date(prescription.end_date).toLocaleDateString()}
              </div>
            </div>
          )}
          {prescription.doctor_name && (
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground font-medium">Prescribed By</div>
              <div className="text-base font-semibold">{prescription.doctor_name}</div>
            </div>
          )}
        </div>
        
        {prescription.instructions && (
          <div className="mb-6">
            <div className="text-sm text-muted-foreground font-medium mb-2">Instructions</div>
            <div className="p-4 bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-xl text-sm border border-border/50">
              {prescription.instructions}
            </div>
          </div>
        )}

        {prescription.status === 'active' && (
          <div className="flex space-x-3">
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleStatusChange(prescription.id, 'completed')}
              className="flex-1 border-2 hover:bg-green-500/10 hover:text-green-600 hover:border-green-500/30"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark Completed
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleStatusChange(prescription.id, 'discontinued')}
              className="flex-1 border-2 hover:bg-destructive hover:text-destructive-foreground hover:border-destructive"
            >
              <XCircle className="h-4 w-4 mr-2" />
              Discontinue
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen gradient-bg hexagon-pattern relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold flex items-center space-x-3">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="p-3 rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20"
            >
              <Pill className="h-10 w-10 text-accent" />
            </motion.div>
            <span className="gradient-text-animated">Prescriptions</span>
          </h1>
          <p className="text-muted-foreground text-lg mt-2 ml-16">
            Track and manage your medications
          </p>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 mb-6">
            <TabsTrigger value="active" className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>Active</span>
            </TabsTrigger>
            <TabsTrigger value="completed" className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4" />
              <span>Completed</span>
            </TabsTrigger>
            <TabsTrigger value="discontinued" className="flex items-center space-x-2">
              <XCircle className="h-4 w-4" />
              <span>Discontinued</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              {loading ? (
                <>
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-48 w-full bg-muted" />
                  ))}
                </>
              ) : filterPrescriptions('active').length > 0 ? (
                filterPrescriptions('active').map((prescription) => (
                  <motion.div key={prescription.id} variants={itemVariants}>
                    <PrescriptionCard prescription={prescription} />
                  </motion.div>
                ))
              ) : (
                <motion.div variants={itemVariants}>
                  <Card className="card-healthcare">
                    <CardContent className="text-center py-16">
                      <Pill className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                      <h3 className="text-xl font-semibold mb-2">No active prescriptions</h3>
                      <p className="text-muted-foreground">
                        Your active medications will appear here
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          </TabsContent>

          <TabsContent value="completed">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              {loading ? (
                <>
                  {[1, 2].map((i) => (
                    <Skeleton key={i} className="h-48 w-full bg-muted" />
                  ))}
                </>
              ) : filterPrescriptions('completed').length > 0 ? (
                filterPrescriptions('completed').map((prescription) => (
                  <motion.div key={prescription.id} variants={itemVariants}>
                    <PrescriptionCard prescription={prescription} />
                  </motion.div>
                ))
              ) : (
                <motion.div variants={itemVariants}>
                  <Card className="card-healthcare">
                    <CardContent className="text-center py-16">
                      <CheckCircle className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                      <h3 className="text-xl font-semibold mb-2">No completed prescriptions</h3>
                      <p className="text-muted-foreground">
                        Completed medications will appear here
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          </TabsContent>

          <TabsContent value="discontinued">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              {loading ? (
                <>
                  {[1, 2].map((i) => (
                    <Skeleton key={i} className="h-48 w-full bg-muted" />
                  ))}
                </>
              ) : filterPrescriptions('discontinued').length > 0 ? (
                filterPrescriptions('discontinued').map((prescription) => (
                  <motion.div key={prescription.id} variants={itemVariants}>
                    <PrescriptionCard prescription={prescription} />
                  </motion.div>
                ))
              ) : (
                <motion.div variants={itemVariants}>
                  <Card className="card-healthcare">
                    <CardContent className="text-center py-16">
                      <XCircle className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                      <h3 className="text-xl font-semibold mb-2">No discontinued prescriptions</h3>
                      <p className="text-muted-foreground">
                        Discontinued medications will appear here
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
