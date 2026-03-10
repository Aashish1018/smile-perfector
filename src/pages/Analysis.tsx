import { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Upload, RefreshCw, BarChart3, Sparkles, Clock, Settings, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthModal from "@/components/AuthModal";
import AnalysisSidebar from "@/components/analysis/AnalysisSidebar";
import ScorePanel from "@/components/analysis/ScorePanel";
import JawSymmetryCard from "@/components/analysis/JawSymmetryCard";
import RecommendedTreatment from "@/components/analysis/RecommendedTreatment";
import BeforeAfterSlider from "@/components/analysis/BeforeAfterSlider";
import { generateMockAnalysis, type AnalysisResult } from "@/lib/mockAnalysis";

const Analysis = () => {
  const [authOpen, setAuthOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState("whitening");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check for uploaded photo from landing page
  useEffect(() => {
    const stored = sessionStorage.getItem("uploadedPhoto");
    if (stored) {
      sessionStorage.removeItem("uploadedPhoto");
      setImageUrl(stored);
      setAnalyzing(true);
      // Create a fake file for the mock analysis
      fetch(stored)
        .then((res) => res.blob())
        .then((blob) => {
          const file = new File([blob], "upload.jpg", { type: "image/jpeg" });
          return generateMockAnalysis(file);
        })
        .then((res) => {
          setResult(res);
          setAnalyzing(false);
        });
    }
  }, []);

  const handleFile = useCallback(async (file: File) => {
    const url = URL.createObjectURL(file);
    setImageUrl(url);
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
    <div className="min-h-screen bg-background flex">
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />

      {/* Sidebar */}
      <AnalysisSidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        onSave={() => setAuthOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-1 min-h-screen overflow-y-auto">
        <div className="p-6 lg:p-8">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Smile Analysis</h1>
              <p className="text-sm text-muted-foreground mt-1">AI-powered dental assessment</p>
            </div>
            <Button variant="accent" size="sm" onClick={() => setAuthOpen(true)} aria-label="Save plan">
              Save Plan
            </Button>
          </div>

          {!imageUrl ? (
            /* Upload State */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto"
            >
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                className="glass-card p-16 border-2 border-dashed border-border hover:border-primary/40 transition-colors cursor-pointer text-center"
              >
                <Upload className="h-14 w-14 text-primary mx-auto mb-5" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Upload Your Smile Photo
                </h3>
                <p className="text-sm text-muted-foreground">
                  Drag and drop or click to browse. JPG, PNG, WEBP (Max 10MB).
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={onFileChange}
                  className="hidden"
                  aria-label="Upload photo"
                />
              </div>
            </motion.div>
          ) : analyzing ? (
            /* Analyzing State */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-md mx-auto text-center py-20"
            >
              <div className="w-20 h-20 rounded-full border-4 border-primary/30 border-t-primary animate-spin mx-auto mb-6" />
              <p className="text-lg font-semibold text-foreground">Analyzing your smile...</p>
              <p className="text-sm text-muted-foreground mt-2">Our AI is processing your photo</p>
            </motion.div>
          ) : (
            /* Results */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Header: Before & After */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                <h2 className="text-lg font-semibold text-foreground">Before & After Transformation</h2>
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium self-start sm:self-auto">
                  <Sparkles className="h-3 w-3" />
                  Full HD AI Enhanced
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Left: Before/After + Tabs */}
                <div className="lg:col-span-3 space-y-4">
                  <BeforeAfterSlider
                    beforeSrc={imageUrl!}
                    afterFilter={cssFilters[activeTab]}
                  />
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                    {tabs.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setActiveTab(t.id)}
                        className={`w-[calc(50%-0.25rem)] sm:flex-1 py-2.5 text-xs sm:text-sm font-medium rounded-[12px] transition-all ${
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
                    className="w-full sm:w-auto mt-2"
                    onClick={() => {
                      setImageUrl(null);
                      setResult(null);
                    }}
                    aria-label="Re-upload photo"
                  >
                    <RefreshCw className="h-4 w-4 mr-1" /> Re-upload
                  </Button>
                </div>

                {/* Right: Scores */}
                <div className="lg:col-span-2 space-y-4">
                  {result && <ScorePanel result={result} />}
                </div>
              </div>

              {/* Bottom Row */}
              {result && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <JawSymmetryCard />
                  <RecommendedTreatment onBook={() => setAuthOpen(true)} />
                </div>
              )}
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Analysis;
