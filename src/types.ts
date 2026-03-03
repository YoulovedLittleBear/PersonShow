export type AnimalType = 'panda' | 'fox' | 'cat' | 'bear';
export type EyeType = 'normal' | 'happy' | 'wink' | 'glasses';
export type HeadwearType = 'none' | 'beanie' | 'crown' | 'headphones';
export type NeckwearType = 'none' | 'scarf' | 'bowtie' | 'chain';

export interface AvatarConfig {
  animal: AnimalType;
  eyes: EyeType;
  headwear: HeadwearType;
  neckwear: NeckwearType;
  backgroundColor: string;
}

export const ANIMALS: { id: AnimalType; label: string; color: string }[] = [
  { id: 'panda', label: 'Panda', color: '#FFFFFF' },
  { id: 'fox', label: 'Fox', color: '#FF8C42' },
  { id: 'cat', label: 'Cat', color: '#A0A0A0' },
  { id: 'bear', label: 'Bear', color: '#8D5524' },
];

export const EYES: { id: EyeType; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'happy', label: 'Happy' },
  { id: 'wink', label: 'Wink' },
  { id: 'glasses', label: 'Glasses' },
];

export const HEADWEAR: { id: HeadwearType; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'beanie', label: 'Beanie' },
  { id: 'crown', label: 'Crown' },
  { id: 'headphones', label: 'Headphones' },
];

export const NECKWEAR: { id: NeckwearType; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'scarf', label: 'Scarf' },
  { id: 'bowtie', label: 'Bowtie' },
  { id: 'chain', label: 'Gold Chain' },
];
