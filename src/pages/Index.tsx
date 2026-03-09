import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Play, Camera, Bot, Sparkles, SlidersHorizontal, Layers, Activity, DollarSign, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import smileBefore from "@/assets/smile-before.jpg";
import smileAfter from "@/assets/smile-after.jpg";
import dentistDashboard from "@/assets/dentist-dashboard.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const steps = [
  { icon: Camera, num: "01", title: "Upload Your Photo", desc: "Take or upload a clear front-facing photo of your smile" },
  { icon: Bot, num: "02", title: "AI Analyzes Your Teeth", desc: "Our model scores alignment, whiteness, gaps, and more" },
  { icon: Sparkles, num: "03", title: "See Your Ideal Smile", desc: "Get a simulation, treatment plan, and cost estimate instantly" },
];

const features = [
  { icon: SlidersHorizontal, title: "Before/After Slider", desc: "Interactive drag comparison of current vs. simulated smile" },
  { icon: Layers, title: "4 Transformation Types", desc: "Whitening, alignment, veneers, gap correction previewed simultaneously" },
  { icon: Activity, title: "Dental Health Score", desc: "AI-generated score out of 100 with category breakdowns" },
  { icon: DollarSign, title: "Treatment Cost Estimates", desc: "Ballpark pricing for recommended procedures" },
];

const Index = () => {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setAuthOpen(true)} />
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="hero-blob top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" animate="visible" className="max-w-xl">
              <motion.h1 variants={fadeUp} custom={0} className="text-4xl md:text-6xl font-extrabold leading-tight text-foreground">
                See Your Perfect Smile <span className="text-primary">Before You Start</span>
              </motion.h1>
              <motion.p variants={fadeUp} custom={1} className="mt-5 text-lg text-muted-foreground leading-relaxed">
                Upload a photo. Our AI analyzes your teeth and simulates your ideal smile in seconds — whitened, aligned, and perfected.
              </motion.p>
              <motion.div variants={fadeUp} custom={2} className="mt-8 flex flex-wrap gap-4">
                <Link to="/analysis">
                  <Button variant="accent" size="xl" aria-label="Simulate my smile">
                    Simulate My Smile
                  </Button>
                </Link>
                <Button variant="outline" size="xl" aria-label="Watch demo">
                  <Play className="h-5 w-5 mr-1" /> Watch Demo
                </Button>
              </motion.div>
              <motion.p variants={fadeUp} custom={3} className="mt-6 text-sm text-muted-foreground">
                ✦ Trusted by 12,000+ users and 500+ dental clinics
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative"
            >
              <div className="glass-card p-2 overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] flex">
                  <div className="w-1/2 overflow-hidden">
                    <img src={smileBefore} alt="Before smile" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-1/2 overflow-hidden">
                    <img src={smileAfter} alt="After smile simulation" className="w-full h-full object-cover" />
                  </div>
                  {/* Center divider */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-primary -translate-x-1/2 z-10">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full accent-gradient flex items-center justify-center shadow-lg">
                      <SlidersHorizontal className="h-4 w-4 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-foreground">Before</div>
                  <div className="absolute bottom-4 right-4 bg-primary/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-primary-foreground">After</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground">
              How It Works
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="mt-3 text-muted-foreground max-w-lg mx-auto">
              Three simple steps to your perfect smile simulation
            </motion.p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-8 hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl font-bold text-primary/30">{s.num}</span>
                  <div className="w-10 h-10 rounded-xl accent-gradient flex items-center justify-center">
                    <s.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground">
              Powerful Features
            </motion.h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-6 hover:-translate-y-1 transition-transform duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* For Dentists */}
      <section id="for-dentists" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground">
                Built for Dental Professionals Too
              </motion.h2>
              <motion.p variants={fadeUp} custom={1} className="mt-4 text-muted-foreground leading-relaxed">
                Use SmileAI as a consultation tool. Show patients their potential results, generate reports, and increase case acceptance rates.
              </motion.p>
              <motion.div variants={fadeUp} custom={2} className="mt-6">
                <Button variant="accent-outline" size="lg" aria-label="Request clinic access">
                  Request Clinic Access <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass-card p-2 overflow-hidden">
                <img src={dentistDashboard} alt="Dentist dashboard preview" className="rounded-[12px] w-full" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing placeholder anchor */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground">
              Start For Free
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="mt-3 text-muted-foreground max-w-md mx-auto">
              Try your first smile simulation completely free. No credit card required.
            </motion.p>
            <motion.div variants={fadeUp} custom={2} className="mt-8">
              <Link to="/analysis">
                <Button variant="accent" size="xl">Get Started Free</Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
