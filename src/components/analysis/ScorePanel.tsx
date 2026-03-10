import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { type AnalysisResult } from "@/lib/mockAnalysis";

interface ScorePanelProps {
  result: AnalysisResult;
}

const ScorePanel = ({ result }: ScorePanelProps) => {
  const [isOpen, setIsOpen] = useState(true);

  const scoreColor =
    result.score >= 76
      ? "text-green-400"
      : result.score >= 51
      ? "text-amber-400"
      : "text-red-400";

  const subScores = [
    { label: "ALIGNMENT", value: result.alignmentScore },
    { label: "SYMMETRY", value: result.spacingScore },
    { label: "WHITENESS", value: result.whitenessScore },
  ];

  return (
    <div className="glass-card p-4 sm:p-6 space-y-4 sm:space-y-5">
      <div
        className="flex items-center justify-between cursor-pointer sm:cursor-default"
        onClick={() => {
          if (window.innerWidth < 640) setIsOpen(!isOpen);
        }}
      >
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Clinical Assessment
        </h3>
        <div className="sm:hidden text-muted-foreground">
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>
      </div>

      {isOpen && (
        <div className="space-y-4 sm:space-y-5 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Sub-scores */}
          <div className="space-y-3">
            {subScores.map((s) => (
              <div key={s.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-muted-foreground">{s.label}</span>
                  <span className="text-xs font-semibold text-foreground">{s.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-700"
                    style={{ width: `${s.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Overall Score */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Overall Smile Score
              </span>
              <span className={`text-3xl font-extrabold ${scoreColor}`}>
                {result.score}
              </span>
            </div>
          </div>

          <p className="text-[10px] text-muted-foreground">
            Score is AI-estimated. Consult a dentist for a clinical assessment.
          </p>
        </div>
      )}
    </div>
  );
};

export default ScorePanel;
