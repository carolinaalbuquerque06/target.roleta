import { PrizeSegment } from './types';

// Palette provided by user
export const COLORS = {
  blueDark: '#19274c',
  blueMedium: '#106ba1',
  blueDeep: '#163f5b',
  bgNeutral: '#bfc2c7',
  textWhite: '#ffffff',
  accentGold: '#FFD700',
};

// Segments configuration
// Total probability must sum to 100
export const SEGMENTS: PrizeSegment[] = [
  {
    id: 1,
    label: 'IPVA Grátis',
    probability: 5,
    color: COLORS.blueDark,
    textColor: COLORS.textWhite,
  },
  {
    id: 2,
    label: 'Taxa Zero',
    probability: 10,
    color: COLORS.blueMedium,
    textColor: COLORS.textWhite,
  },
  {
    id: 3,
    label: 'Bônus na Troca',
    probability: 20,
    color: COLORS.blueDeep,
    textColor: COLORS.textWhite,
  },
  {
    id: 4,
    label: 'Tanque Cheio',
    probability: 20,
    color: COLORS.blueDark,
    textColor: COLORS.textWhite,
  },
  {
    id: 5,
    label: 'Emplacamento Grátis',
    probability: 15,
    color: COLORS.blueMedium,
    textColor: COLORS.textWhite,
  },
  {
    id: 6,
    label: 'Brinde Target',
    probability: 30,
    color: COLORS.blueDeep,
    textColor: COLORS.textWhite,
  },
];

export const SPIN_DURATION_MS = 8000; // 8 seconds
export const WHEEL_SIZE = 800; // Size in px for the wheel container
