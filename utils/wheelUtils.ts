import { SEGMENTS } from '../constants';
import { PrizeSegment } from '../types';

/**
 * Selects a winner based on weighted probabilities.
 */
export const determineWinner = (): PrizeSegment => {
  const random = Math.random() * 100;
  let cumulativeProbability = 0;

  for (const segment of SEGMENTS) {
    cumulativeProbability += segment.probability;
    if (random <= cumulativeProbability) {
      return segment;
    }
  }

  // Fallback to the last one if something goes wrong (shouldn't happen if sum is 100)
  return SEGMENTS[SEGMENTS.length - 1];
};

/**
 * Calculates the rotation needed to land on the specific segment.
 * Assumes the indicator is at the top (0 degrees / 12 o'clock).
 */
export const calculateRotationForSegment = (
  segmentId: number,
  currentRotation: number,
  totalSegments: number
): number => {
  const segmentAngle = 360 / totalSegments;
  
  // Find the index of the segment
  const segmentIndex = SEGMENTS.findIndex(s => s.id === segmentId);
  
  // Angle of the center of the segment in the original layout
  // We construct the wheel starting from 0 degrees going clockwise.
  // Segment 0 is 0-60 deg, Center at 30 deg.
  // To bring 30 deg to the top (0 deg/360 deg), we need to rotate BACKWARDS by 30 deg + K * 360.
  // Or rotate forwards by (360 - 30) + K * 360.
  
  // Center angle of the target segment
  const centerAngle = (segmentIndex * segmentAngle) + (segmentAngle / 2);
  
  // Calculate the target rotation value.
  // We want to add at least 5 full spins (1800 degrees) to the current rotation 
  // to ensure it spins enough.
  const minimumSpins = 10;
  const spinDegrees = minimumSpins * 360;
  
  // Calculate the offset to land the specific segment at the TOP (270 degrees in CSS rotation if 0 is right? No wait).
  // Let's assume standard CSS: 0deg is 12 o'clock if we build it that way.
  // Actually, usually in SVG 0 is 3 o'clock. 
  // Let's simplify: We will rotate the div container. 
  // If the div is at 0 rotation, the "top" of the div is at 12 o'clock.
  // If we draw Segment 1 at the top, its center is at 0 degrees (relative to vertical).
  
  // Let's adjust the drawing logic in the Wheel component so Segment 1 is centered at 0 deg (top).
  // BUT standard practice: Segment 0 starts at angle 0.
  
  // Let's calculate the delta needed.
  // We want the wheel to stop such that `centerAngle + rotation` % 360 = 0 (Top position).
  // So `rotation = -centerAngle`.
  // To ensure we always spin forward:
  // `targetRotation = currentRotation + spinDegrees + (360 - (currentRotation % 360) - centerAngle)`?
  
  // Simpler approach:
  // Just calculate the target absolute angle.
  // We want to land on `-centerAngle`.
  // Add huge multiple of 360.
  
  // Let's add some randomness within the segment so it doesn't always land in dead center.
  // +/- 40% of the half-segment width.
  const halfSegment = segmentAngle / 2;
  const randomOffset = (Math.random() * (halfSegment * 0.8)) - (halfSegment * 0.4); 
  
  // The target angle (where the wheel should stop relative to 0)
  // If we want the segment at `centerAngle` to be at the top (0 deg).
  // We need to rotate the wheel by `-centerAngle`.
  const targetAngleInOneRotation = 360 - centerAngle + randomOffset;
  
  // Calculate next total rotation
  // Ensure we define "forward" spin.
  const currentMod = currentRotation % 360;
  const distanceToTarget = (targetAngleInOneRotation - currentMod + 360) % 360;
  
  return currentRotation + spinDegrees + distanceToTarget;
};