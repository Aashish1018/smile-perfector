import { useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Upload, RefreshCw, Download, Share2, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import SmileScoreCard from "@/components/analysis/SmileScoreCard";
import TreatmentCards from "@/components/analysis/TreatmentCards";
import TreatmentPlan from "@/components/analysis/TreatmentPlan";
import BeforeAfterSlider from "@/components/analysis/BeforeAfterSlider";
import { generateMockAnalysis, type AnalysisResult } from "@/lib/mockAnalysis";

const Analysis = () => {
  const [authOpen, setAuthOpen] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [selectedTreatments, setSelectedTreatments] = useState<Set<string>>(new Set(["whitening", "alignment"]));
  const [activeTab, setActiveTab] = useState("whitening");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    setImageFile(file);
    setImageUrl(URL.createObjectURL(file));
    setAnalyzing(true);
    setResult(null);
    const res = await generateMockAnalysis(file);
    setResult(res);
    setAnalyzing(false);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const f = e.dataTransfer.files[0];
      if (f && f.type.startsWith("image/")) handleFile(f);
    },
    [handleFile]
  );

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const toggleTreatment = (id: string) => {
    setSelectedTreatments((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const tabs = [
    { id: "whitening", label: "Whitening" },
    { id: "alignment", label: "Alignment" },
    { id: "veneers", label: "Veneers" },
    { id: "gap", label: "Gap Fix" },
  ];

  const cssFilters: Record<string, string> = {
    whitening: "brightness(1.15) contrast(1.05) saturate(0.9)",
    alignment: "brightness(1.05) contrast(1.1)",
    veneers: "brightness(1.2) contrast(1.08) saturate(0.85)",
    gap: "brightness(1.1) contrast(1.02)",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setAuthOpen(true)} />
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* LEFT PANEL */}
            <div className="space-y-6">
              {!imageUrl ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="glass-card p-12 border-2 border-dashed border-border hover:border-primary/40 transition-colors cursor-pointer text-center"
                >
                  <Upload className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Drop your smile photo here, or click to browse
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Accepted formats: JPG, PNG, WEBP. Max 10MB.
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={onFileChange}
                    className="hidden"
                    aria-label="Upload photo"
                  />
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  {analyzing ? (
                    <div className="glass-card p-12 text-center">
                      <div className="w-16 h-16 rounded-full border-4 border-primary/30 border-t-primary animate-spin mx-auto mb-4" />
                      <p className="text-foreground font-medium">Analyzing your smile...</p>
                      <p className="text-sm text-muted-foreground mt-1">This takes just a moment</p>
                    </div>
                  ) : (
                    <>
                      <BeforeAfterSlider
                        beforeSrc={imageUrl}
                        afterFilter={cssFilters[activeTab]}
                      />
                      <div className="flex items-center gap-2">
                        {tabs.map((t) => (
                          <button
                            key={t.id}
                            onClick={() => setActiveTab(t.id)}
                            className={`flex-1 py-2.5 text-sm font-medium rounded-[12px] transition-all ${
                              activeTab === t.id
                                ? "bg-primary text-primary-foreground"
                                : "glass-card text-muted-foreground hover:text-foreground"
                            }`}
                            aria-label={`View ${t.label} simulation`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setImageUrl(null);
                          setImageFile(null);
                          setResult(null);
                        }}
                        aria-label="Re-upload photo"
                      >
                        <RefreshCw className="h-4 w-4 mr-1" /> Re-upload
                      </Button>
                    </>
                  )}
                </motion.div>
              )}

              {/* 3D placeholder */}
              {result && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6 text-center">
                  <div className="w-24 h-24 mx-auto mb-3 rounded-full bg-secondary flex items-center justify-center">
                    <svg viewBox="0 0 64 64" className="w-12 h-12 text-primary" fill="none" stroke="currentColor" strokeWidth="2">
                      <ellipse cx="32" cy="32" rx="16" ry="24" />
                      <ellipse cx="32" cy="32" rx="8" ry="16" />
                      <line x1="16" y1="32" x2="48" y2="32" />
                    </svg>
                  </div>
                  <p className="font-semibold text-foreground">3D Overlay — Coming Soon</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Full 3D overlay will be available in the next update.
                  </p>
                </motion.div>
              )}
            </div>

            {/* RIGHT PANEL */}
            <div className="space-y-6">
              {result ? (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  <SmileScoreCard result={result} />
                  <TreatmentCards
                    treatments={result.treatments}
                    selected={selectedTreatments}
                    onToggle={toggleTreatment}
                  />
                  <TreatmentPlan
                    treatments={result.treatments}
                    selected={selectedTreatments}
                  />

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button variant="accent" size="lg" className="flex-1" onClick={() => setAuthOpen(true)} aria-label="Save my results">
                      <Download className="h-4 w-4 mr-1" /> Save My Results
                    </Button>
                    <Button variant="outline" size="lg" className="flex-1" aria-label="Share results">
                      <Share2 className="h-4 w-4 mr-1" /> Share Results
                    </Button>
                    <Button variant="outline" size="lg" className="flex-1" aria-label="Book a dentist">
                      <CalendarDays className="h-4 w-4 mr-1" /> Book a Dentist
                    </Button>
                  </div>
                </motion.div>
              ) : !imageUrl ? (
                <div className="glass-card p-12 text-center">
                  <p className="text-muted-foreground">Upload a photo to see your smile analysis</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Analysis;
