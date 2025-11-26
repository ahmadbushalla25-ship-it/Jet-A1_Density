export interface DensityResult {
  observedDensity: number;
  observedTemp: number;
  observedConductivity: number; // New field
  correctedDensity: number; // Density at 15°C
  isDensityValid: boolean; // Within 0.775 - 0.840
  isConductivityValid: boolean; // Within 50 - 600
  isOverallValid: boolean; // Both valid
  message: string;
}

export interface HistoryItem extends DensityResult {
  id: string;
  timestamp: number;
}

export interface AnalysisResult {
  text: string;
  source: 'ai' | 'local';
}

export interface FuelLimit {
  min: number;
  max: number;
}

export const JET_A1_LIMITS: FuelLimit = {
  min: 0.775,
  max: 0.840
};

export const CONDUCTIVITY_LIMITS: FuelLimit = {
  min: 50,
  max: 600
};