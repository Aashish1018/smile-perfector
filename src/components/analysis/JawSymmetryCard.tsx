const JawSymmetryCard = () => {
  const metrics = [
    { label: "MIDLINE", value: "Near Perfect" },
    { label: "OCCLUSAL", value: "Horizontal" },
    { label: "CANT", value: "Minimal" },
    { label: "OVERJET", value: "Normal Range" },
  ];

  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-semibold text-foreground mb-4">Jaw Symmetry Analysis</h3>
      <div className="grid grid-cols-2 gap-3">
        {metrics.map((m) => (
          <div key={m.label} className="bg-secondary/50 rounded-[12px] p-3">
            <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
              {m.label}
            </p>
            <p className="text-sm font-semibold text-foreground">{m.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JawSymmetryCard;
