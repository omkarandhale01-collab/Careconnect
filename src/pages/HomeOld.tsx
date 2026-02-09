import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Pill, FileText, Heart, ArrowRight, Shield, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

export default function Home() {
  const { user } = useAuth();

  const features = [
    {
      icon: Calendar,
      title: 'Book Appointments',
      description: 'Schedule medical appointments with ease and manage your healthcare calendar.',
      color: 'text-primary',
      gradient: 'from-primary/10 to-primary/5'
    },
    {
      icon: Pill,
      title: 'Track Prescriptions',
      description: 'Monitor your medications, dosages, and refill schedules in one place.',
      color: 'text-accent',
      gradient: 'from-accent/10 to-accent/5'
    },
    {
      icon: FileText,
      title: 'Access Records',
      description: 'View and manage your complete medical history securely anytime.',
      color: 'text-primary',
      gradient: 'from-primary/10 to-primary/5'
    }
  ];

  const stats = [
    { icon: Users, label: 'Trusted by Patients', value: '10,000+' },
    { icon: Shield, label: 'Secure & Private', value: '100%' },
    { icon: Clock, label: 'Available 24/7', value: 'Always' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  const floatVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Video/Image with animation */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div 
          className="absolute inset-0 transition-all duration-1000"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 59, 76, 0.88), rgba(0, 109, 119, 0.92)), url('https://miaoda-site-img.s3cdn.medo.dev/images/KLing_60810661-dace-4806-899b-e48cd84aa2e0.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 animate-pulse-slow" />
      </motion.div>

      {/* Decorative Elements with animation */}
      <motion.div 
        className="absolute top-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl pointer-events-none z-10"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
          x: [0, 20, 0],
          y: [0, -20, 0]
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none z-10"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1],
          x: [0, -30, 0],
          y: [0, 20, 0]
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1
        }}
      />
      
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="container mx-auto px-4 py-20 md:py-32 relative z-20"
      >
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center mb-8"
          >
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
              className="relative"
            >
              <div className="absolute inset-0 bg-white/30 rounded-full blur-2xl animate-pulse" />
              <Heart className="h-24 w-24 text-white fill-white relative z-10 drop-shadow-2xl" />
            </motion.div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            style={{
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.5), 0 2px 10px rgba(0, 0, 0, 0.3)'
            }}
          >
            <span className="text-white">Your Health,{' '}</span>
            <span className="text-accent drop-shadow-2xl">Connected</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl md:text-2xl lg:text-3xl text-white mb-12 max-w-3xl mx-auto leading-relaxed font-medium"
            style={{
              textShadow: '0 2px 15px rgba(0, 0, 0, 0.6), 0 1px 5px rgba(0, 0, 0, 0.4)'
            }}
          >
            Manage appointments, track prescriptions, and access your medical records
            all in one secure, easy-to-use platform.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {user ? (
              <Link to="/dashboard">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Button size="lg" className="btn-primary text-lg px-10 py-7 text-base font-semibold">
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
            ) : (
              <>
                <Link to="/register">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button size="lg" className="btn-accent text-lg px-10 py-7 text-base font-semibold">
                      Get Started Free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </motion.div>
                </Link>
                <Link to="/login">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button 
                      size="lg" 
                      className="text-lg px-10 py-7 text-base font-semibold border-2 border-white bg-white/10 text-white hover:bg-white hover:text-primary transition-smooth shadow-2xl backdrop-blur-sm"
                    >
                      Login
                    </Button>
                  </motion.div>
                </Link>
              </>
            )}
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="container mx-auto px-4 py-20 md:py-32 relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white"
            style={{
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.5), 0 2px 10px rgba(0, 0, 0, 0.3)'
            }}
          >
            Everything You Need
          </h2>
          <p 
            className="text-xl text-white/90 max-w-2xl mx-auto font-medium"
            style={{
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
            }}
          >            Comprehensive healthcare management at your fingertips
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={index} 
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.03 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className={`card-healthcare h-full bg-card/95 backdrop-blur-xl border-white/30 shadow-2xl overflow-hidden group`}>
                  <CardHeader>
                    <motion.div 
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center mb-6 ${feature.color} shadow-xl`}
                      whileHover={{ rotate: 360, scale: 1.15 }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    >
                      <Icon className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
                    </motion.div>
                    <CardTitle className="text-2xl mb-3 text-foreground transition-colors duration-300 group-hover:text-primary">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="container mx-auto px-4 py-20 md:py-32 relative z-10"
      >
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center group"
              >
                <motion.div 
                  className="flex justify-center mb-6"
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-2xl border border-white/30 transition-all duration-500 group-hover:bg-white/30 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                    <Icon className="h-10 w-10 text-white drop-shadow-lg transition-transform duration-300 group-hover:scale-110" />
                  </div>
                </motion.div>
                <motion.div 
                  className="text-5xl md:text-6xl font-bold text-white mb-3"
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.15,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  style={{
                    textShadow: '0 4px 20px rgba(0, 0, 0, 0.5), 0 2px 10px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  {stat.value}
                </motion.div>
                <div 
                  className="text-lg text-white/90 font-medium transition-all duration-300 group-hover:text-white group-hover:scale-105"
                  style={{
                    textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
                  }}
                >
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="container mx-auto px-4 py-20 pb-32 relative z-10"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="card-healthcare max-w-4xl mx-auto bg-card/95 backdrop-blur-xl border-white/30 shadow-2xl relative overflow-hidden group">
            <motion.div 
              className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.3, 0.2]
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.3, 0.2]
              }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1
              }}
            />
            <CardHeader className="text-center pb-6 relative z-10">
              <CardTitle className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                Ready to Take Control of Your Health?
              </CardTitle>
              <CardDescription className="text-lg md:text-xl text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                Join thousands of patients managing their healthcare with CareConnect
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pt-4 relative z-10">
              {!user && (
                <Link to="/register">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button size="lg" className="btn-accent text-lg px-12 py-7 text-base font-semibold">
                      Create Your Account
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </motion.div>
                </Link>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.section>
    </div>
  );
}
