export interface AnalysisResult {
  score: number;
  whitenessScore: number;
  alignmentScore: number;
  spacingScore: number;
  gumHealthScore: number;
  treatments: Treatment[];
}

export interface Treatment {
  id: string;
  name: string;
  description: string;
  costMin: number;
  costMax: number;
  priority: "High" | "Medium" | "Low";
  rationale: string;
}

const mockResult: AnalysisResult = {
  score: 72,
  whitenessScore: 65,
  alignmentScore: 78,
  spacingScore: 80,
  gumHealthScore: 70,
  treatments: [
    {
      id: "whitening",
      name: "Teeth Whitening",
      description: "Professional bleaching for a visibly brighter smile",
      costMin: 300,
      costMax: 800,
      priority: "High",
      rationale: "Noticeable discoloration detected — whitening would provide the most visible improvement.",
    },
    {
      id: "alignment",
      name: "Alignment / Braces",
      description: "Correct crowding and misalignment with clear aligners or braces",
      costMin: 3000,
      costMax: 8000,
      priority: "Medium",
      rationale: "Minor crowding in lower arch — clear aligners recommended for 6–12 months.",
    },
    {
      id: "veneers",
      name: "Veneers",
      description: "Porcelain shells for a uniform, flawless appearance",
      costMin: 900,
      costMax: 2500,
      priority: "Low",
      rationale: "Optional cosmetic upgrade — consider for front-facing teeth after alignment.",
    },
    {
      id: "gap",
      name: "Gap Correction",
      description: "Close diastema with bonding, aligners, or veneers",
      costMin: 500,
      costMax: 2000,
      priority: "Medium",
      rationale: "Small gap detected between upper central incisors — bonding is the quickest fix.",
    },
  ],
};

export function generateMockAnalysis(_imageFile: File): Promise<AnalysisResult> {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ...mockResult }), 2500);
  });
}
