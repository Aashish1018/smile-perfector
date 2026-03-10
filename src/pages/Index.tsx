import { useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Camera, Cpu, Eye, Sun, Lightbulb, Shield, Clock, Upload, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import heroSmile from "@/assets/hero-smile.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

const steps = [
  {
    icon: Camera,
    title: "Capture Your Photo",
    desc: "Take a simple front-facing photo with a natural, relaxed smile.",
  },
  {
    icon: Cpu,
    title: "AI Analysis",
    desc: "Our AI identifies dental geometry and scores alignment, whiteness, symmetry and more.",
  },
  {
    icon: Eye,
    title: "View Result",
    desc: "Instant access to a high-fidelity visualization of your future smile to share with your dentist.",
  },
];

const whyCards = [
  {
    icon: CheckCircle,
    title: "Clinical Precision",
    desc: "Set precise goals with your dentist using AI-powered analysis.",
  },
  {
    icon: Lightbulb,
    title: "Shared Vision",
    desc: "Share your simulation with your dental professional for aligned expectations.",
  },
  {
    icon: Shield,
    title: "Reduce Uncertainty",
    desc: "See results before committing to procedures. Privacy focused & secure data handling.",
  },
];

const tips = [
  "Natural Lighting",
  "Straight On View",
  "Relaxed Smile",
];

const Index = () => {
  const [authOpen, setAuthOpen] = useState(false);
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = useCallback(
    (file: File) => {
      if (file && file.type.startsWith("image/")) {
        // Store file in sessionStorage as data URL for the analysis page
        const reader = new FileReader();
        reader.onload = () => {
          sessionStorage.setItem("uploadedPhoto", reader.result as string);
          navigate("/analysis");
        };
        reader.readAsDataURL(file);
      }
    },
    [navigate]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const f = e.dataTransfer.files[0];
      if (f) handleFileUpload(f);
    },
    [handleFileUpload]
  );

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFileUpload(f);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setAuthOpen(true)} />
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />

      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="hero-blob top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" animate="visible" className="max-w-xl text-center lg:text-left mx-auto lg:mx-0">
              <motion.h1
                variants={fadeUp}
                custom={0}
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground"
              >
                Your Future Smile, <span className="text-primary">Visualized.</span>
              </motion.h1>
              <motion.p
                variants={fadeUp}
                custom={1}
                className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed"
              >
                Experience the power of AI-driven dental simulations. See your perfect, confident smile before you even start your journey.
              </motion.p>
              <motion.div variants={fadeUp} custom={2} className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start">
                <Link to="/analysis" className="w-full sm:w-auto">
                  <Button variant="accent" size="xl" className="w-full" aria-label="Start simulation">
                    Start Simulation
                  </Button>
                </Link>
                <Button variant="outline" size="xl" className="w-full sm:w-auto" onClick={() => setAuthOpen(true)} aria-label="Sign in">
                  Sign In
                </Button>
              </motion.div>
              <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-center lg:justify-start">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Instant results in under 60 seconds</span>
                </div>
              </motion.div>
              <motion.div variants={fadeUp} custom={4} className="mt-3 flex items-center gap-2 justify-center lg:justify-start">
                <Shield className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground text-center sm:text-left">Privacy focused & secure data handling</span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative"
            >
              <div className="glass-card p-3 overflow-hidden">
                <div className="relative aspect-square overflow-hidden rounded-[12px]">
                  <img
                    src={heroSmile}
                    alt="AI smile visualization"
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay gradient on bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-sm font-semibold text-foreground">Precision at every step</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Our proprietary AI engine analyzes your unique facial structure to generate high-fidelity smile simulations.
                    </p>
                  </div>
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
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-4xl font-bold text-foreground"
            >
              How It Works
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="mt-3 text-muted-foreground max-w-lg mx-auto">
              Three simple steps to see your future smile
            </motion.p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-8 text-center hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-14 h-14 rounded-2xl accent-gradient flex items-center justify-center mx-auto mb-5">
                  <s.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section id="upload" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground">
                Transform Your Smile Today
              </motion.h2>
              <motion.div
                variants={fadeUp}
                custom={1}
                className="mt-8"
              >
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="glass-card p-12 border-2 border-dashed border-border hover:border-primary/40 transition-colors cursor-pointer text-center"
                >
                  <Upload className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Drag and drop your photo here
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    JPG, PNG, WEBP, HEIC (Max 10MB).
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/heic"
                    onChange={onFileChange}
                    className="hidden"
                    aria-label="Upload photo"
                  />
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={fadeUp} custom={0} className="glass-card p-8">
                <h3 className="text-lg font-semibold text-foreground mb-5">Tips for Best Results</h3>
                <div className="space-y-4">
                  {tips.map((tip, i) => (
                    <div key={tip} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Sun className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-sm text-foreground">{tip}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Visualizing Matters */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground">
              Why Visualizing Matters
            </motion.h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {whyCards.map((c, i) => (
              <motion.div
                key={c.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-8 hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <c.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground">
              Ready to See Your Future Smile?
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="mt-3 text-muted-foreground max-w-md mx-auto">
              Start your free simulation today. No sign-up required.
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
