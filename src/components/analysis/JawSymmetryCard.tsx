import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const JawSymmetryCard = () => {
  const [isOpen, setIsOpen] = useState(true);

  const metrics = [
    { label: "MIDLINE", value: "Near Perfect" },
    { label: "OCCLUSAL", value: "Horizontal" },
    { label: "CANT", value: "Minimal" },
    { label: "OVERJET", value: "Normal Range" },
  ];

  return (
    <div className="glass-card p-4 sm:p-6">
      <div
        className="flex items-center justify-between cursor-pointer sm:cursor-default"
        onClick={() => {
          if (window.innerWidth < 640) setIsOpen(!isOpen);
        }}
      >
        <h3 className="text-sm font-semibold text-foreground">Jaw Symmetry Analysis</h3>
        <div className="sm:hidden text-muted-foreground">
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>
      </div>

      {isOpen && (
        <div className="grid grid-cols-2 gap-3 mt-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {metrics.map((m) => (
            <div key={m.label} className="bg-secondary/50 rounded-[12px] p-3">
              <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
                {m.label}
              </p>
              <p className="text-sm font-semibold text-foreground">{m.value}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JawSymmetryCard;
