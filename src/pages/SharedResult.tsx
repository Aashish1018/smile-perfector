import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const SharedResult = () => {
  // Placeholder — will load from Supabase by share_token
  const mockResult = {
    score: 72,
    whitenessScore: 65,
    alignmentScore: 78,
    spacingScore: 80,
    gumHealthScore: 70,
    treatments: ["Teeth Whitening", "Alignment / Braces"],
    totalCost: 4550,
  };

  return (
    <div className="min-h-screen bg-background pt-8 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Banner */}
        <div className="glass-card p-6 mb-8 text-center">
          <p className="text-foreground font-medium mb-2">
            This is a shared smile analysis. Want to try it yourself?
          </p>
          <Link to="/">
            <Button variant="accent" size="lg" aria-label="Try SmileAI free">
              Try SmileAI Free
            </Button>
          </Link>
        </div>

        {/* Score */}
        <div className="glass-card p-6 mb-6 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Smile Score</h2>
          <span className="text-5xl font-bold text-primary">{mockResult.score}</span>
          <span className="text-muted-foreground text-lg">/100</span>
          <div className="flex justify-center gap-3 mt-4 flex-wrap">
            {[
              { label: "Whiteness", val: mockResult.whitenessScore },
              { label: "Alignment", val: mockResult.alignmentScore },
              { label: "Spacing", val: mockResult.spacingScore },
              { label: "Gum Health", val: mockResult.gumHealthScore },
            ].map((s) => (
              <span key={s.label} className="px-3 py-1 rounded-full bg-secondary text-sm">
                <span className="text-muted-foreground">{s.label}: </span>
                <span className="font-semibold text-foreground">{s.val}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Plan */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Treatment Plan</h3>
          {mockResult.treatments.map((t) => (
            <div key={t} className="py-2 border-b border-border last:border-0">
              <span className="text-foreground font-medium">{t}</span>
            </div>
          ))}
          <div className="mt-4 flex justify-between items-center">
            <span className="text-muted-foreground">Total Estimated Cost</span>
            <span className="px-4 py-1.5 rounded-full accent-gradient text-primary-foreground font-bold">
              ${mockResult.totalCost.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SharedResult;
