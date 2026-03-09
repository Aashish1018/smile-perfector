import { type AnalysisResult } from "@/lib/mockAnalysis";

interface SmileScoreCardProps {
  result: AnalysisResult;
}

const SmileScoreCard = ({ result }: SmileScoreCardProps) => {
  const { score, whitenessScore, alignmentScore, spacingScore, gumHealthScore } = result;
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;
  const colorClass = score <= 50 ? "text-destructive" : score <= 75 ? "text-orange-400" : "text-green-500";
  const strokeColor = score <= 50 ? "hsl(0 84% 60%)" : score <= 75 ? "hsl(38 92% 50%)" : "hsl(142 71% 45%)";

  const subScores = [
    { label: "Whiteness", value: whitenessScore },
    { label: "Alignment", value: alignmentScore },
    { label: "Spacing", value: spacingScore },
    { label: "Gum Health", value: gumHealthScore },
  ];

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-6">
        <div className="relative w-32 h-32 flex-shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" stroke="hsl(var(--border))" strokeWidth="8" fill="none" />
            <circle
              cx="60" cy="60" r="54"
              stroke={strokeColor}
              strokeWidth="8"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-bold ${colorClass}`}>{score}</span>
            <span className="text-xs text-muted-foreground">/100</span>
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-foreground mb-3">Your Smile Score</h3>
          <div className="flex flex-wrap gap-2">
            {subScores.map((s) => (
              <span
                key={s.label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-sm"
              >
                <span className="text-muted-foreground">{s.label}:</span>
                <span className="font-semibold text-foreground">{s.value}</span>
              </span>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Score is AI-estimated. Consult a dentist for a clinical assessment.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SmileScoreCard;
