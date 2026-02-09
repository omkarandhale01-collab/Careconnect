import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Calendar, User, Building } from 'lucide-react';
import { motion } from 'framer-motion';
import { medicalRecordsApi } from '@/db/api';
import type { MedicalRecord } from '@/types/index';
import { Skeleton } from '@/components/ui/skeleton';

export default function MedicalRecords() {
  const { user } = useAuth();
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecords = async () => {
      if (!user) return;
      setLoading(true);
      const data = await medicalRecordsApi.getMedicalRecords(user.id);
      setRecords(data);
      setLoading(false);
    };

    fetchRecords();
  }, [user]);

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

  const getRecordTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Lab Result': 'bg-blue-500/10 text-blue-600',
      'Imaging': 'bg-purple-500/10 text-purple-600',
      'Diagnosis': 'bg-accent/10 text-accent',
      'Surgery': 'bg-orange-500/10 text-orange-600',
      'Vaccination': 'bg-green-500/10 text-green-600',
      'Other': 'bg-primary/10 text-primary'
    };
    return colors[type] || colors['Other'];
  };

  return (
    <div className="min-h-screen gradient-bg hexagon-pattern">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold flex items-center space-x-3">
            <FileText className="h-10 w-10 text-primary" />
            <span>Medical Records</span>
          </h1>
          <p className="text-muted-foreground text-lg mt-2">
            View your complete medical history
          </p>
        </motion.div>

        {/* Records List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {loading ? (
            <>
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-48 w-full bg-muted" />
              ))}
            </>
          ) : records.length > 0 ? (
            records.map((record) => (
              <motion.div key={record.id} variants={itemVariants}>
                <Card className="card-healthcare">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRecordTypeColor(record.record_type)}`}>
                            {record.record_type}
                          </span>
                        </div>
                        <CardTitle className="text-2xl">{record.title}</CardTitle>
                        {record.description && (
                          <CardDescription className="text-base mt-2">
                            {record.description}
                          </CardDescription>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="flex items-start space-x-3">
                        <Calendar className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div className="text-sm text-muted-foreground">Record Date</div>
                          <div className="font-medium">
                            {new Date(record.record_date).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      
                      {record.doctor_name && (
                        <div className="flex items-start space-x-3">
                          <User className="h-5 w-5 text-primary mt-0.5" />
                          <div>
                            <div className="text-sm text-muted-foreground">Doctor</div>
                            <div className="font-medium">{record.doctor_name}</div>
                          </div>
                        </div>
                      )}
                      
                      {record.facility && (
                        <div className="flex items-start space-x-3">
                          <Building className="h-5 w-5 text-primary mt-0.5" />
                          <div>
                            <div className="text-sm text-muted-foreground">Facility</div>
                            <div className="font-medium">{record.facility}</div>
                          </div>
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
                  <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-xl font-semibold mb-2">No medical records yet</h3>
                  <p className="text-muted-foreground">
                    Your medical records will appear here once they are added by healthcare providers
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
