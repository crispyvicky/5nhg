// Builds src/content/molecules3d.json from PubChem 3D conformers (parent compound, hydrogens dropped).
// Usage: node scripts/fetch-molecules.mjs
import { writeFile } from 'node:fs/promises';

const queries = {
  'Abacavir Sulfate': 'abacavir',
  Domperidone: 'domperidone',
  'Losartan Potassium': 'losartan',
  'Pantoprazole Sodium': 'pantoprazole',
  'Metformin HCl': 'metformin',
  'Rosuvastatin Calcium': 'rosuvastatin',
  Loratadine: 'loratadine',
  Olmesartan: 'olmesartan',
  Telmisartan: 'telmisartan',
  Valsartan: 'valsartan',
  Esomeprazole: 'esomeprazole',
  'Omeprazole EC': 'omeprazole',
  'Atorvastatin IR': 'atorvastatin',
  'Metoprolol SR': 'metoprolol',
  'Pregabalin IR': 'pregabalin',
  'Duloxetine EC': 'duloxetine',
  'Tamsulosin SR': 'tamsulosin',
};

const mass = { H: 1.008, C: 12.011, N: 14.007, O: 15.999, S: 32.06, F: 18.998, Cl: 35.45, Br: 79.904, P: 30.974 };

const parse = (sdf) => {
  const lines = sdf.split(/\r?\n/);
  const nA = parseInt(lines[3].slice(0, 3), 10);
  const nB = parseInt(lines[3].slice(3, 6), 10);
  const atoms = [];
  for (let i = 0; i < nA; i++) {
    const l = lines[4 + i];
    atoms.push({ x: +l.slice(0, 10), y: +l.slice(10, 20), z: +l.slice(20, 30), el: l.slice(31, 34).trim() });
  }
  const bonds = [];
  for (let i = 0; i < nB; i++) {
    const l = lines[4 + nA + i];
    bonds.push([parseInt(l.slice(0, 3), 10) - 1, parseInt(l.slice(3, 6), 10) - 1, parseInt(l.slice(6, 9), 10)]);
  }
  return { atoms, bonds };
};

const formulaOf = (atoms) => {
  const c = {};
  for (const a of atoms) c[a.el] = (c[a.el] || 0) + 1;
  const order = ['C', 'H', ...Object.keys(c).filter((k) => k !== 'C' && k !== 'H').sort()];
  return order.filter((k) => c[k]).map((k) => `${k}${c[k] > 1 ? c[k] : ''}`).join('');
};

const out = {};
for (const [name, q] of Object.entries(queries)) {
  const res = await fetch(`https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(q)}/SDF?record_type=3d`);
  if (!res.ok) {
    console.error(`skip ${name}: ${res.status}`);
    continue;
  }
  const { atoms, bonds } = parse(await res.text());
  const formula = formulaOf(atoms);
  const mw = atoms.reduce((s, a) => s + (mass[a.el] || 0), 0);
  const keep = atoms.map((a, i) => (a.el === 'H' ? -1 : i)).filter((i) => i >= 0);
  const idx = new Map(keep.map((k, i) => [k, i]));
  const heavy = keep.map((k) => atoms[k]);
  const cx = heavy.reduce((s, a) => s + a.x, 0) / heavy.length;
  const cy = heavy.reduce((s, a) => s + a.y, 0) / heavy.length;
  const cz = heavy.reduce((s, a) => s + a.z, 0) / heavy.length;
  out[name] = {
    formula,
    mw: Math.round(mw * 100) / 100,
    atoms: heavy.map((a) => [a.el, +(a.x - cx).toFixed(3), +(a.y - cy).toFixed(3), +(a.z - cz).toFixed(3)]),
    bonds: bonds.filter(([a, b]) => idx.has(a) && idx.has(b)).map(([a, b, o]) => [idx.get(a), idx.get(b), o]),
  };
  console.log(`ok ${name} ${formula} ${heavy.length} heavy atoms`);
  await new Promise((r) => setTimeout(r, 250));
}

await writeFile(new URL('../src/content/molecules3d.json', import.meta.url), JSON.stringify(out));
