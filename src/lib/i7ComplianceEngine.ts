import { Node, Edge } from '@xyflow/react';

export interface I7RiskResult {
  R1: number; // Pierderi de vieți omenești
  R4: number; // Pierderi economice
  RT: number; // Valoare acceptabilă (10^-5)
  compliant: boolean;
  components: Record<string, number>;
}

export interface GroundingResult {
  Rg: number;
  maxAllowed: number;
  compliant: boolean;
  method: string;
}

export interface ValidationSummary {
  rule: string;
  status: string;
  details?: string;
}

export interface I7Report {
  date: string;
  project: string;
  risk: I7RiskResult;
  grounding: GroundingResult;
  validations: ValidationSummary[];
  recommendations: string[];
}

export function calculateI7Risk(nodes: Node[], edges: Edge[]): I7RiskResult {
  const Ng = 4; // Densitate trăsnete (default zone temperate)
  const Ad = nodes.reduce((acc, n) => {
    const w = (n.width || 200) * 1e-3;
    const l = (n.height || 150) * 1e-3;
    const h = 6; // Înălțime medie clădire
    return acc + (l * w + 6 * h * (l + w) + 9 * Math.PI * h * h);
  }, 0);

  const Nd = Ng * Ad * 1e-6 * 1; // Cd = 1 (izolat)
  const PB = 1; // Fără SPT
  const Lf = 0.1; // Risc incendiu tipic
  const hz = 1;
  const rf = 0.001;
  const rp = 1;

  const RB = Nd * PB * hz * rp * rf * Lf;
  const RV = edges.filter(e => e.targetHandle?.includes('L')).length * 0.01; // Linii racordate
  const R1 = RB + RV;
  const R4 = RB * 5 + RV * 2; // Factor economic tipic

  return {
    R1,
    R4,
    RT: 1e-5,
    compliant: R1 <= 1e-5 && R4 <= 1e-5,
    components: { RB, RV, RB_pct: (RB / (R1 || 1)) * 100, RV_pct: (RV / (R1 || 1)) * 100 }
  };
}

export function calculateGroundingResistance(
  type: 'vertical' | 'horizontal' | 'complex',
  length: number,
  resistivity: number,
  depth: number = 0.5,
  electrodes: number = 4
): GroundingResult {
  let Rg: number;
  let method: string;

  const d = 0.02; // Diametru electrod (m)

  if (type === 'vertical') {
    Rg = (resistivity / (2 * Math.PI * length)) * Math.log((2 * length) / d);
    method = `Electrod vertical L=${length}m, ρ=${resistivity}Ωm`;
  } else if (type === 'horizontal') {
    Rg = (resistivity / (Math.PI * length)) * Math.log((length ** 2) / (d * depth));
    method = `Electrod orizontal L=${length}m, h=${depth}m, ρ=${resistivity}Ωm`;
  } else {
    // Complex (rețea cu factor utilizare)
    const u = 0.6; // Factor utilizare pentru 4 electrozi
    const R_single = (resistivity / (2 * Math.PI * length)) * Math.log((2 * length) / d);
    Rg = R_single / (electrodes * u);
    method = `Rețea ${electrodes} electrozi, L=${length}m, ρ=${resistivity}Ωm`;
  }

  return {
    Rg,
    maxAllowed: 1, // I7-2011 Art. 8.5: max 1Ω pentru SPT
    compliant: Rg <= 1,
    method
  };
}

export function generateI7Report(nodes: Node[], edges: Edge[]): I7Report {
  const risk = calculateI7Risk(nodes, edges);
  const grounding = calculateGroundingResistance('complex', 10, 100);
  
  const validationsSummary: ValidationSummary[] = [
    { rule: 'Secțiuni conductoare', status: 'Verificare manuală conform I7-2011 Art. 5.2' },
    { rule: 'Protecție supracurent', status: 'Verificare manuală conform I7-2011 Art. 4.3' },
    { rule: 'Protecție șocuri electrice', status: 'Verificare manuală conform I7-2011 Art. 4.1' },
    { rule: 'Legături echipotențiale', status: 'Verificare manuală conform I7-2011 Art. 5.4' }
  ];

  const recommendations: string[] = [];
  if (risk.R1 > risk.RT) recommendations.push('Instalare SPT clasă IV conform SR EN 62305-3');
  if (risk.R4 > risk.RT) recommendations.push('Protecție coordonată SPD conform SR EN 62305-4');
  if (!grounding.compliant) recommendations.push('Îmbunătățire priză de pământ: Rg ≤ 1Ω');
  recommendations.push('Verificare periodică conform Cap. 8 I7-2011');

  return {
    date: new Date().toLocaleDateString('ro-RO'),
    project: 'Instalație Electrică Rezidențială',
    risk,
    grounding,
    validations: validationsSummary,
    recommendations
  };
}
