import { Button } from "@/components/ui/button";
import { CalendarDays } from "lucide-react";
import doctorPortrait from "@/assets/doctor-portrait.jpg";

interface RecommendedTreatmentProps {
  onBook: () => void;
}

const RecommendedTreatment = ({ onBook }: RecommendedTreatmentProps) => {
  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-semibold text-foreground mb-3">Recommended Treatment</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">
        Based on your results, <span className="text-foreground font-medium">Invisalign Clear Aligners</span> combined
        with <span className="text-foreground font-medium">Professional In-Office Whitening</span> would achieve
        a 98% match to the simulation within 7–9 months.
      </p>

      <Button variant="accent" className="w-full mb-5" onClick={onBook} aria-label="Book consultation">
        <CalendarDays className="h-4 w-4 mr-2" />
        Book Consultation
      </Button>

      {/* Doctor Info */}
      <div className="flex items-center gap-3 pt-4 border-t border-border">
        <img
          src={doctorPortrait}
          alt="Dr. Sarah Wilson"
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-foreground">Dr. Sarah Wilson</p>
          <p className="text-xs text-muted-foreground">Lead Orthodontist</p>
        </div>
      </div>
    </div>
  );
};

export default RecommendedTreatment;
