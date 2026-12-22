import data from '@/content/molecules3d.json';

/** PubChem 3D conformer of the parent compound, heavy atoms only, centred on the origin. */
export type Structure = {
  formula: string;
  mw: number;
  atoms: [string, number, number, number][];
  bonds: [number, number, number][];
};

export const structures = data as unknown as Record<string, Structure>;

export const elementColor: Record<string, string> = {
  C: '#151B26',
  N: '#E2E8F0',
  O: '#FF5A1F',
  S: '#FFB547',
  F: '#2DD4BF',
  Cl: '#2DD4BF',
};

export const elementName: Record<string, string> = {
  C: 'Carbon',
  N: 'Nitrogen',
  O: 'Oxygen',
  S: 'Sulfur',
  F: 'Fluorine',
  Cl: 'Chlorine',
};

export const elementsIn = (s: Structure) => Array.from(new Set(s.atoms.map((a) => a[0])));

/** Catalog names that carry a counter-ion; the model shows the parent molecule. */
export const isSalt = (name: string) => /(Sulfate|Potassium|Sodium|HCl|Calcium)$/.test(name);
