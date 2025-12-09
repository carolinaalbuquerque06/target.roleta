export interface PrizeSegment {
  id: number;
  label: string;
  probability: number; // Percentage 0-100
  color: string;
  textColor: string;
}

export interface SpinResult {
  segment: PrizeSegment;
  finalRotation: number;
}