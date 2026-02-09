import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Phone, 
  Pill, 
  Calculator, 
  MapPin, 
  Activity, 
  Users, 
  FileText, 
  Brain, 
  Book, 
  Calendar, 
  ShoppingBag, 
  Heart,
  Shield,
  Clock,
  Sparkles,
  Microscope,
  Stethoscope,
  BookOpen,
  Syringe
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const { user } = useAuth();

  const quickAccessFeatures = [
    { icon: Phone, title: 'Emergency SOS', description: 'One-tap emergency help', color: 'bg-red-100 dark:bg-red-900/20', iconColor: 'text-red-600 dark:text-red-400', path: '/emergency' },
    { icon: Pill, title: 'Medicine Reminders', description: 'Never miss a dose', color: 'bg-blue-100 dark:bg-blue-900/20', iconColor: 'text-blue-600 dark:text-blue-400', path: '/prescriptions' },
    { icon: Calculator, title: 'BMI Calculator', description: 'Check your health score', color: 'bg-green-100 dark:bg-green-900/20', iconColor: 'text-green-600 dark:text-green-400', path: '/bmi-calculator' },
    { icon: MapPin, title: 'Nearby Hospitals', description: 'Find healthcare near you', color: 'bg-purple-100 dark:bg-purple-900/20', iconColor: 'text-purple-600 dark:text-purple-400', path: '/hospitals' },
    { icon: Activity, title: 'Health Vitals', description: 'Track BP, heart rate & more', color: 'bg-pink-100 dark:bg-pink-900/20', iconColor: 'text-pink-600 dark:text-pink-400', path: '/vitals' },
    { icon: Users, title: 'Family Health', description: 'Manage family records', color: 'bg-orange-100 dark:bg-orange-900/20', iconColor: 'text-orange-600 dark:text-orange-400', path: '/family' },
    { icon: FileText, title: 'Health Records', description: 'Store medical documents', color: 'bg-teal-100 dark:bg-teal-900/20', iconColor: 'text-teal-600 dark:text-teal-400', path: '/records' },
    { icon: Brain, title: 'Symptom Analyzer', description: 'AI-powered analysis', color: 'bg-purple-100 dark:bg-purple-900/20', iconColor: 'text-purple-600 dark:text-purple-400', path: '/symptom-analyzer' },
    { icon: Book, title: 'Disease Library', description: '5000+ conditions', color: 'bg-teal-100 dark:bg-teal-900/20', iconColor: 'text-teal-600 dark:text-teal-400', path: '/disease-library' },
    { icon: Calendar, title: 'Consultations', description: 'Book doctor appointments', color: 'bg-blue-100 dark:bg-blue-900/20', iconColor: 'text-blue-600 dark:text-blue-400', path: '/appointments' },
    { icon: ShoppingBag, title: 'Medicines', description: 'Browse & buy medicines', color: 'bg-green-100 dark:bg-green-900/20', iconColor: 'text-green-600 dark:text-green-400', path: '/prescriptions' },
    { icon: Heart, title: 'Diagnostics', description: 'Book lab tests', color: 'bg-pink-100 dark:bg-pink-900/20', iconColor: 'text-pink-600 dark:text-pink-400', path: '/diagnostics' },
  ];

  const featureDetails = [
    { icon: Brain, title: 'AI Symptom Analyzer', description: 'Describe your symptoms and get instant AI-powered analysis with potential conditions and recommended actions.', color: 'bg-teal-100 dark:bg-teal-900/20', iconColor: 'text-teal-600 dark:text-teal-400', path: '/symptom-analyzer' },
    { icon: Calendar, title: 'Book Consultation', description: 'Schedule appointments with verified doctors across specialties. Video, phone, or in-person options available.', color: 'bg-red-100 dark:bg-red-900/20', iconColor: 'text-red-600 dark:text-red-400', path: '/appointments' },
    { icon: FileText, title: 'Medical Records', description: 'Securely store, access, and share your complete medical history. All your health data in one place.', color: 'bg-purple-100 dark:bg-purple-900/20', iconColor: 'text-purple-600 dark:text-purple-400', path: '/records' },
    { icon: Pill, title: 'Order Medicines', description: 'Get prescriptions filled and delivered to your door. Compare prices and find the best deals.', color: 'bg-teal-100 dark:bg-teal-900/20', iconColor: 'text-teal-600 dark:text-teal-400', path: '/prescriptions' },
    { icon: BookOpen, title: 'Disease Information', description: 'Access a comprehensive library of conditions, treatments, and prevention tips from medical experts.', color: 'bg-red-100 dark:bg-red-900/20', iconColor: 'text-red-600 dark:text-red-400', path: '/disease-library' },
    { icon: Syringe, title: 'Diagnostics & Tests', description: 'Book blood tests, imaging, and other diagnostics. Get results fast with clear explanations.', color: 'bg-purple-100 dark:bg-purple-900/20', iconColor: 'text-purple-600 dark:text-purple-400', path: '/diagnostics' },
  ];

  const symptoms = [
    { emoji: '🤕', name: 'Headache' },
    { emoji: '🤒', name: 'Fever' },
    { emoji: '😴', name: 'Fatigue' },
    { emoji: '🤧', name: 'Cough' },
    { emoji: '🤢', name: 'Nausea' },
    { emoji: '🦴', name: 'Back Pain' },
    { emoji: '💔', name: 'Chest Pain' },
    { emoji: '😵', name: 'Dizziness' },
    { emoji: '🔴', name: 'Skin Rash' },
    { emoji: '🦴', name: 'Joint Pain' },
    { emoji: '😰', name: 'Anxiety' },
    { emoji: '😫', name: 'Insomnia' },
  ];

  const articles = [
    {
      emoji: '🌸',
      category: 'Allergies',
      title: 'Understanding Seasonal Allergies: Causes and Treatments',
      description: 'Learn about the common triggers of seasonal allergies and discover effective treatments to manage your symptoms.',
      author: 'Dr. Sarah Chen',
      readTime: '5 min read',
      bgColor: 'bg-red-50 dark:bg-red-900/10'
    },
    {
      emoji: '😴',
      category: 'Wellness',
      title: 'The Science of Sleep: Why Rest Matters for Your Health',
      description: 'Discover how quality sleep impacts your immune system, mental health, and overall well-being.',
      author: 'Dr. Michael Park',
      readTime: '7 min read',
      bgColor: 'bg-purple-50 dark:bg-purple-900/10'
    },
    {
      emoji: '❤️',
      category: 'Cardiology',
      title: 'Heart Health: Early Warning Signs You Shouldn\'t Ignore',
      description: 'Recognize the subtle symptoms that could indicate heart problems and learn when to seek medical attention.',
      author: 'Dr. Emily Johnson',
      readTime: '6 min read',
      bgColor: 'bg-pink-50 dark:bg-pink-900/10'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://miaoda-site-img.s3cdn.medo.dev/images/KLing_eac61147-b96b-4efd-86fd-c4508f4a4011.jpg')`
            }}
          />
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
        </div>
        
        {/* Animated Blobs */}
        <div className="absolute inset-0 z-0 bg-grid-pattern opacity-5" />
        <motion.div
          className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl z-0"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl z-0"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2">
              <Sparkles className="h-4 w-4 mr-2" />
              AI-Powered Health Analysis
            </Badge>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Your Health Journey,{' '}
              <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                Simplified
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto">
              Get instant AI-powered symptom analysis, book consultations with top doctors, manage medical records, and access comprehensive health resources—all in one place.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/symptom-analyzer">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="btn-primary text-lg px-8 py-6">
                    Analyze Symptoms Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link to="/appointments">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                    Book Consultation
                  </Button>
                </motion.div>
              </Link>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span>24/7 Available</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <span>95% Accuracy</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-20 bg-muted/30 relative overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--primary)) 2px, transparent 2px),
                             radial-gradient(circle at 75% 75%, hsl(var(--accent)) 2px, transparent 2px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Quick <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Access</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Access all health features with just one click. Everything you need, right at your fingertips.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4"
          >
            {quickAccessFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div key={index} variants={itemVariants}>
                  <Link to={feature.path}>
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="card-healthcare text-center cursor-pointer h-full group">
                        <CardContent className="pt-6 pb-4">
                          <div className={`w-16 h-16 rounded-full ${feature.color} flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110`}>
                            <Icon className={`h-8 w-8 ${feature.iconColor}`} />
                          </div>
                          <h3 className="font-semibold mb-1 text-sm">{feature.title}</h3>
                          <p className="text-xs text-muted-foreground">{feature.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Feature Details Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {featureDetails.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div key={index} variants={itemVariants}>
                  <Link to={feature.path}>
                    <motion.div
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="card-healthcare h-full cursor-pointer group">
                        <CardHeader>
                          <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                            <Icon className={`h-8 w-8 ${feature.iconColor}`} />
                          </div>
                          <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <CardDescription className="text-base">
                            {feature.description}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Quick Symptom Checker */}
      <section className="py-20 bg-muted/30 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Quick Symptom <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Checker</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Select your symptoms to get an instant AI analysis. Our system evaluates thousands of conditions to provide you with accurate insights and recommendations.
              </p>
              
              <Card className="card-healthcare">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Microscope className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">How it works</h3>
                      <p className="text-sm text-muted-foreground">
                        Our AI analyzes your symptoms using a database of over 10,000 medical conditions, then provides personalized recommendations based on severity and likelihood.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {symptoms.map((symptom, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card className="card-healthcare cursor-pointer text-center hover:border-primary/50 transition-colors">
                      <CardContent className="pt-6 pb-4">
                        <div className="text-4xl mb-2">{symptom.emoji}</div>
                        <p className="text-sm font-medium">{symptom.name}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
              
              <Link to="/symptom-analyzer">
                <Button variant="link" className="mt-6 text-primary">
                  View all symptoms
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Health Insights Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold">
                Health <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Insights</span>
              </h2>
              <p className="text-lg text-muted-foreground mt-2">
                Expert articles and guides to help you make informed health decisions.
              </p>
            </motion.div>
            
            <Link to="/blog">
              <Button variant="outline" className="hidden md:flex">
                View All Articles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {articles.map((article, index) => (
              <motion.div key={index} variants={itemVariants}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="card-healthcare h-full cursor-pointer overflow-hidden group">
                    <div className={`h-48 ${article.bgColor} flex items-center justify-center text-8xl transition-transform duration-300 group-hover:scale-110`}>
                      {article.emoji}
                    </div>
                    <CardHeader>
                      <Badge className="w-fit mb-2 bg-primary/10 text-primary border-primary/20">
                        {article.category}
                      </Badge>
                      <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="mb-4">
                        {article.description}
                      </CardDescription>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Stethoscope className="h-3 w-3" />
                          {article.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {article.readTime}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-8 md:hidden">
            <Link to="/blog">
              <Button variant="outline">
                View All Articles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background with Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
            style={{
              backgroundImage: `url('https://miaoda-site-img.s3cdn.medo.dev/images/KLing_f76508f2-5cf0-4f77-97ea-6ed91ece2bff.jpg')`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Take Control of Your Health?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of patients managing their healthcare with CareConnect
            </p>
            {!user && (
              <Link to="/register">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="btn-accent text-lg px-12 py-6">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
