import { type Treatment } from "@/lib/mockAnalysis";

interface TreatmentPlanProps {
  treatments: Treatment[];
  selected: Set<string>;
}

const TreatmentPlan = ({ treatments, selected }: TreatmentPlanProps) => {
  const activeTreatments = treatments.filter((t) => selected.has(t.id));
  const totalCost = activeTreatments.reduce((sum, t) => sum + Math.round((t.costMin + t.costMax) / 2), 0);

  const priorityColors: Record<string, string> = {
    High: "bg-destructive/10 text-destructive",
    Medium: "bg-orange-500/10 text-orange-500",
    Low: "bg-green-500/10 text-green-500",
  };

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Your Recommended Treatment Plan</h3>
      {activeTreatments.length === 0 ? (
        <p className="text-sm text-muted-foreground">Toggle treatments above to build your plan.</p>
      ) : (
        <div className="space-y-3">
          {activeTreatments.map((t) => (
            <div key={t.id} className="flex items-start gap-3 p-3 rounded-[12px] bg-secondary/50">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-foreground text-sm">{t.name}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${priorityColors[t.priority]}`}>
                    {t.priority}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{t.rationale}</p>
              </div>
              <span className="text-sm font-semibold text-foreground whitespace-nowrap">
                ${t.costMin.toLocaleString()}–${t.costMax.toLocaleString()}
              </span>
            </div>
          ))}
          <div className="pt-3 border-t border-border flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total Estimated Cost</span>
            <span className="px-4 py-1.5 rounded-full accent-gradient text-primary-foreground font-bold text-lg">
              ${totalCost.toLocaleString()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TreatmentPlan;
