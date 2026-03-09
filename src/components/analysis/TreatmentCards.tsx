import { type Treatment } from "@/lib/mockAnalysis";

interface TreatmentCardsProps {
  treatments: Treatment[];
  selected: Set<string>;
  onToggle: (id: string) => void;
}

const TreatmentCards = ({ treatments, selected, onToggle }: TreatmentCardsProps) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    {treatments.map((t) => (
      <div key={t.id} className="glass-card p-5 relative">
        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-medium">
          Simulated
        </span>
        <h4 className="font-semibold text-foreground mb-1">{t.name}</h4>
        <p className="text-xs text-muted-foreground mb-3">{t.description}</p>
        <p className="text-sm font-medium text-foreground mb-3">
          ${t.costMin.toLocaleString()} – ${t.costMax.toLocaleString()}
        </p>
        <label className="flex items-center gap-2 cursor-pointer" aria-label={`Include ${t.name} in plan`}>
          <button
            onClick={() => onToggle(t.id)}
            className={`relative w-10 h-6 rounded-full transition-colors ${
              selected.has(t.id) ? "bg-primary" : "bg-secondary"
            }`}
            role="switch"
            aria-checked={selected.has(t.id)}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-primary-foreground shadow-sm transition-transform ${
                selected.has(t.id) ? "translate-x-4" : ""
              }`}
            />
          </button>
          <span className="text-xs text-muted-foreground">Include in my plan</span>
        </label>
      </div>
    ))}
  </div>
);

export default TreatmentCards;
