export enum RiskLevel {
  SAFE = 'SAFE',
  WATCH = 'WATCH',
  CRITICAL = 'CRITICAL',
}

export enum ValidationStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  DISMISSED = 'DISMISSED',
}

export interface ConjunctionEvent {
  id: string;
  satelliteId: string;
  threatObject: string;
  tca: number; // Time to Closest Approach in hours
  missDistance: number; // meters
  probPatera: number; // Standard probability
  probMonteCarlo: number; // Advanced validation probability
  status: ValidationStatus;
  riskLevel: RiskLevel;
  approachAngle: number; // Degrees (0-360)
  isAnomaly: boolean; // If MC prob is significantly higher than Patera
}

export interface FleetStatus {
  totalActive: number;
  screenedOut: number;
  pendingValidation: number;
  verifiedThreats: number;
  defconLevel: 1 | 2 | 3 | 4 | 5;
}