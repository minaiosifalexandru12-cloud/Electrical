import { ComponentData, ElectricalError } from '../types/electrical';

export interface ConnectionPoint {
  type: 'L' | 'N' | 'PE';
  hasConnection: boolean;
  voltage?: number;
  connectedTo?: string;
}

export interface ComponentConnections {
  inputs: Record<string, ConnectionPoint>;
  outputs: Record<string, ConnectionPoint>;
}

/**
 * Analyzes electrical connections for faults
 */
export const analyzeElectricalFaults = (
  node: ComponentData,
  connections: ComponentConnections
): ElectricalError[] => {
  const errors: ElectricalError[] = [];

  // Check for short circuit (L to N direct connection)
  if (connections.inputs['L']?.hasConnection && connections.inputs['N']?.hasConnection) {
    // Check if there's a load between them
    const hasLoad = node.type !== 'rcbo' && node.type !== 'mcb';
    if (!hasLoad && node.isPowered) {
      errors.push({
        type: 'SHORT_CIRCUIT',
        message: 'Scurtcircuit: Faza și neutru conectate direct fără consumator',
        severity: 'CRITICAL',
        timestamp: Date.now(),
        component: node.label,
        details: 'Detectat potențial de scurtcircuit între L și N',
        solutions: [
          'Verificați dacă există un consumator între fază și neutru',
          'Asigurați-vă că nu există conexiuni directe L-N',
          'Folosiți un multimetru pentru a verifica continuitatea'
        ]
      });
    }
  }

  // Check for missing neutral
  if (['rcbo', 'mcb', 'mccb', 'contactor', 'motor'].includes(node.type)) {
    if (!connections.inputs['N']?.hasConnection && node.type !== 'motor') {
      errors.push({
        type: 'MISSING_NEUTRAL',
        message: 'Lipsă conexiune neutru',
        severity: 'WARNING',
        timestamp: Date.now(),
        component: node.label,
        details: 'Conductorul de neutru nu este conectat la intrare',
        solutions: [
          'Conectați conductorul de neutru la borna N',
          'Verificați continuitatea conductorului de neutru',
          'Asigurați-vă că neutru vine de la sursa de alimentare'
        ]
      });
    }
  }

  // Check for missing ground/PE
  if (['rcbo', 'mcb', 'contactor', 'motor', 'lamp'].includes(node.type)) {
    if (!connections.inputs['PE']?.hasConnection && !connections.outputs['PE']?.hasConnection) {
      errors.push({
        type: 'MISSING_GROUND',
        message: 'Lipsă împământare',
        severity: 'CRITICAL',
        timestamp: Date.now(),
        component: node.label,
        details: 'Conductorul de protecție (PE) nu este conectat',
        solutions: [
          'Conectați conductorul de împământare la borna PE',
          'Verificați continuitatea către priza de pământ',
          'Asigurați-vă că împământarea are rezistență < 10Ω'
        ]
      });
    }
  }

  // Check for phase-to-phase connection on single-phase device
  if (node.type === 'rcbo' || node.type === 'mcb') {
    const phaseInputs = Object.entries(connections.inputs).filter(
      ([key, val]) => key.includes('L') && val.hasConnection
    );
    if (phaseInputs.length > 1) {
      errors.push({
        type: 'PHASE_MISMATCH',
        message: 'Conexiune incorectă: Dispozitiv monofazat cu multiple faze',
        severity: 'CRITICAL',
        timestamp: Date.now(),
        component: node.label,
        details: `Detectate ${phaseInputs.length} faze la intrarea unui dispozitiv monofazat`,
        solutions: [
          'Folosiți un dispozitiv trifazat pentru multiple faze',
          'Conectați o singură fază la dispozitivele monofazate',
          'Verificați schema electrică a instalației'
        ]
      });
    }
  }

  // Check motor for single-phasing
  if (node.type === 'motor') {
    const phaseCount = [
      connections.inputs['L1'],
      connections.inputs['L2'],
      connections.inputs['L3']
    ].filter(p => p?.hasConnection).length;

    if (phaseCount === 2 && node.isPowered) {
      errors.push({
        type: 'PHASE_LOSS',
        message: 'Mers monofazat: Motor cu lipsă de fază',
        severity: 'CRITICAL',
        timestamp: Date.now(),
        component: node.label,
        details: `Motorul este alimentat doar cu ${phaseCount} din 3 faze`,
        solutions: [
          'Verificați toate conexiunile de fază la motor',
          'Testați contactorul pentru contacte defecte',
          'Verificați siguranțele pentru fiecare fază',
          'Opriți imediat motorul pentru a preveni deteriorarea'
        ]
      });
    }

    if (phaseCount === 0 && node.isActive) {
      errors.push({
        type: 'NO_POWER',
        message: 'Motor fără alimentare',
        severity: 'WARNING',
        timestamp: Date.now(),
        component: node.label,
        details: 'Motorul este comandat dar nu are alimentare de forță',
        solutions: [
          'Verificați alimentarea cu energie electrică',
          'Controlați contactorul și protecțiile',
          'Verificați tensiunea la bornele motorului'
        ]
      });
    }
  }

  // Check for overcurrent (simulated)
  if (node.type === 'mcb' || node.type === 'rcbo') {
    const ratedCurrent = node.ratedCurrent || node.value || 16;
    const loadCurrent = node.threePhase?.L1_current || 0;
    
    if (loadCurrent > ratedCurrent) {
      errors.push({
        type: 'OVERCURRENT',
        message: 'Supracurent: Curent depășește valoarea nominală',
        severity: 'WARNING',
        timestamp: Date.now(),
        component: node.label,
        details: `Curent măsurat: ${loadCurrent.toFixed(1)}A, Curent nominal: ${ratedCurrent}A`,
        solutions: [
          'Reduceți sarcina conectată la circuit',
          'Verificați dacă există consumatori defectuoși',
          'Dimensionați corect protecția pentru sarcină',
          'Nu înlocuiți cu o valoare mai mare fără verificare'
        ]
      });
    }

    if (loadCurrent > ratedCurrent * 1.5) {
      errors.push({
        type: 'OVERLOAD_TRIP',
        message: 'Declanșare suprasarcină',
        severity: 'CRITICAL',
        timestamp: Date.now(),
        component: node.label,
        details: `Suprasarcină critică: ${loadCurrent.toFixed(1)}A > ${ratedCurrent}A`,
        solutions: [
          'Deconectați imediat consumatorii',
          'Identificați cauza suprasarcinii',
          'Resetați protecția după remediere',
          'Verificați izolația conductoarelor'
        ]
      });
    }
  }

  // Check for RCD specific issues
  if (node.type === 'rcbo' || node.type === 'rcd') {
    const sensitivity = node.sensitivity || 30;
    
    // Simulated leakage detection
    if (node.phases?.PE && node.isPowered) {
      errors.push({
        type: 'EARTH_LEAKAGE',
        message: 'Curent de scurgere la pământ',
        severity: 'CRITICAL',
        timestamp: Date.now(),
        component: node.label,
        details: `RCD detectează curent diferențial > ${sensitivity}mA`,
        solutions: [
          'Deconectați consumatorii unul câte unul',
          'Verificați izolația conductoarelor',
          'Căutați umiditate în instalație',
          'Testați fiecare aparat electrocasnic',
          'Apăsați butonul TEST pentru verificare RCD'
        ]
      });
    }
  }

  // Check for reverse polarity
  if (connections.inputs['L']?.hasConnection && connections.inputs['N']?.hasConnection) {
    // This would require voltage measurement to detect
    // Placeholder for future implementation
  }

  return errors;
};

/**
 * Validates wire connections based on electrical codes
 */
export const validateWireConnection = (
  wireType: string,
  _sourceHandle: string,
  targetHandle: string
): { valid: boolean; error?: string } => {
  // L (Phase) should connect to L terminals
  if (wireType === 'L1' || wireType === 'L2' || wireType === 'L3') {
    if (targetHandle.includes('N') && !targetHandle.includes('LN')) {
      return {
        valid: false,
        error: 'Faza nu poate fi conectată direct la neutru'
      };
    }
  }

  // N (Neutral) should connect to N terminals
  if (wireType === 'N') {
    if (targetHandle.includes('L') && !targetHandle.includes('LN')) {
      return {
        valid: false,
        error: 'Neutru nu poate fi conectat la borna de fază'
      };
    }
  }

  // PE (Ground) should only connect to PE terminals
  if (wireType === 'PE') {
    if (!targetHandle.includes('PE') && !targetHandle.includes('ground')) {
      return {
        valid: false,
        error: 'Împământarea trebuie conectată doar la borne PE'
      };
    }
  }

  return { valid: true };
};

/**
 * Gets detailed error information with solutions
 */
export const getErrorDetails = (errorType: string): {
  title: string;
  description: string;
  causes: string[];
  solutions: string[];
  warning: string;
} => {
  const errorDetails: Record<string, any> = {
    'SHORT_CIRCUIT': {
      title: 'Scurtcircuit',
      description: 'Conexiune directă între fază și neutru sau între faze',
      causes: [
        'Izolație deteriorată a conductoarelor',
        'Conexiuni slăbite în doze',
        'Aparate electrice defecte',
        'Umiditate în instalație'
      ],
      solutions: [
        'Deconectați imediat alimentarea',
        'Verificați vizual toate conexiunile',
        'Folosiți megohmetrul pentru testarea izolației',
        'Înlocuiți conductoarele deteriorate',
        'Uscați instalația dacă este umedă'
      ],
      warning: 'Pericol de incendiu! Interveniți doar cu alimentarea oprită.'
    },
    'MISSING_NEUTRAL': {
      title: 'Lipsă Neutru',
      description: 'Conductorul de neutru nu este conectat',
      causes: [
        'Conexiune uitată sau slăbită',
        'Conductor întrerupt',
        'Bornă defectă'
      ],
      solutions: [
        'Verificați continuitatea conductorului de neutru',
        'Strângeți toate conexiunile de neutru',
        'Urmăriți traseul neutru de la sursă la consumator'
      ],
      warning: 'Tensiune instabilă poate deteriora aparatele!'
    },
    'MISSING_GROUND': {
      title: 'Lipsă Împământare',
      description: 'Conductorul de protecție (PE) nu este conectat',
      causes: [
        'Instalație veche fără împământare',
        'Conexiune uitată',
        'Priză de pământ inexistentă'
      ],
      solutions: [
        'Instalați conductor de protecție verde-galben',
        'Conectați la bara de împământare',
        'Verificați rezistența prizei de pământ (< 10Ω)',
        'Folosiți prize cu contact de protecție'
      ],
      warning: 'Risc de electrocutare! Nu folosiți aparatele fără împământare.'
    },
    'PHASE_LOSS': {
      title: 'Lipsă de Fază',
      description: 'Motor alimentat incomplet (monofazat)',
      causes: [
        'Siguranță arsă pe o fază',
        'Contact defect la contactor',
        'Conexiune slăbită',
        'Conductor întrerupt'
      ],
      solutions: [
        'Opriți imediat motorul',
        'Verificați toate siguranțele',
        'Testați contactele contactorului',
        'Verificați continuitatea conductoarelor'
      ],
      warning: 'Motorul se poate arde în câteva minute!'
    },
    'OVERCURRENT': {
      title: 'Supracurent',
      description: 'Curentul depășește valoarea nominală a protecției',
      causes: [
        'Prea mulți consumatori pe circuit',
        'Consumator defect',
        'Protecție subdimensionată',
        'Scurtcircuit parțial'
      ],
      solutions: [
        'Deconectați o parte din consumatori',
        'Verificați fiecare aparat individual',
        'Dimensionați corect protecția',
        'Verificați secțiunea conductoarelor'
      ],
      warning: 'Risc de supraîncălzire și incendiu!'
    },
    'EARTH_LEAKAGE': {
      title: 'Curent de Scurgere',
      description: 'RCD detectează diferență de curent (scăpare la pământ)',
      causes: [
        'Izolație deteriorată',
        'Umiditate în aparate',
        'Consumator defect',
        'Conexiune incorectă N-PE'
      ],
      solutions: [
        'Deconectați consumatorii pe rând',
        'Identificați aparatul defect',
        'Verificați izolația cu megohmetrul',
        'Uscați instalația',
        'Testați RCD cu butonul TEST'
      ],
      warning: 'Pericol de electrocutare! Verificați înainte de a atinge.'
    }
  };

  return errorDetails[errorType] || {
    title: 'Eroare Electrică',
    description: 'Problemă detectată în instalație',
    causes: ['Nespecificat'],
    solutions: ['Verificați conexiunile', 'Consultați un electrician'],
    warning: 'Luați măsuri de precauție!'
  };
};
