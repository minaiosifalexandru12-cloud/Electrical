/**
 * Electrical Logic for Apartment Installations
 * Based on Romanian norms: I7-2011, PE 116-94, NP 061-2002
 */

import { ElectricalError } from '../types/electrical';

export interface ElectricalCircuit {
  id: string;
  name: string;
  type: 'lighting' | 'sockets' | 'appliance' | 'hvac';
  ratedCurrent: number;
  wireSection: number;
  devices: string[]; // device IDs
}

export interface ApartmentElectricalSystem {
  mainBreaker: string;
  circuits: ElectricalCircuit[];
  rcdProtection: boolean;
  groundingType: 'TN-C-S' | 'TN-S' | 'TT';
}

/**
 * Validates electrical connections based on Romanian norms
 */
export const validateElectricalInstallation = (
  nodes: any[],
  edges: any[]
): ElectricalError[] => {
  const errors: ElectricalError[] = [];

  // === CRITICAL: Check for multiple power sources connected together ===
  const powerSources = nodes.filter((n: any) => 
    ['ac-source', 'ac-source-1ph', 'dc-source', 'generator', 'battery'].includes(n.type)
  );

  if (powerSources.length > 1) {
    // Check if any power sources are connected to each other
    for (let i = 0; i < powerSources.length; i++) {
      for (let j = i + 1; j < powerSources.length; j++) {
        const source1 = powerSources[i];
        const source2 = powerSources[j];
        
        // Check if they share a common connection path
        const source1Outputs = edges.filter((e: any) => 
          e.source === source1.id || e.target === source1.id
        );
        
        const connectedToSource2 = source1Outputs.some((edge: any) => {
          const otherEnd = edge.source === source1.id ? edge.target : edge.source;
          return otherEnd === source2.id;
        });

        if (connectedToSource2) {
          errors.push({
            type: 'SHORT_CIRCUIT',
            message: 'Scurtcircuit critic: Două surse de alimentare conectate direct!',
            severity: 'CRITICAL',
            timestamp: Date.now(),
            component: source1.data.label,
            details: `Sursa "${source1.data.label}" este conectată direct la "${source2.data.label}". Acest lucru cauzează curent de scurtcircuit extrem de mare!`,
            solutions: [
              'Deconectați IMEDIAT o sursă!',
              'Folosiți un comutator de transfer (ATS) pentru comutare între surse',
              'Nu conectați niciodată două surse în paralel fără sincronizare',
              'Riscuri: incendiu, explozie, deteriorare echipamente'
            ]
          });
        }
      }
    }
  }

  // Check each node for connection issues
  nodes.forEach((node: any) => {
    const nodeEdges = edges.filter((e: any) => 
      e.source === node.id || e.target === node.id
    );

    // RCBO/MCB Validation
    if (['rcbo', 'mcb', 'mccb'].includes(node.type)) {
      const phaseIn = nodeEdges.find((e: any) => 
        e.target === node.id && e.targetHandle?.includes('L')
      );
      const neutralIn = nodeEdges.find((e: any) => 
        e.target === node.id && e.targetHandle?.includes('N')
      );
      const phaseOut = nodeEdges.find((e: any) => 
        e.source === node.id && e.sourceHandle?.includes('L')
      );

      // Check for missing connections
      if (!phaseIn && !phaseOut) {
        errors.push({
          type: 'MISSING_PHASE',
          message: 'Lipsă conexiune de fază',
          severity: 'CRITICAL',
          timestamp: Date.now(),
          component: node.data.label,
          details: 'Dispozitivul nu are nicio conexiune de fază',
          solutions: [
            'Conectați faza la borna L (marcată cu gri/albastru)',
            'Verificați continuitatea conductorului',
            'Asigurați-vă că faza vine de la sursă'
          ]
        });
      }

      // Check for phase-to-neutral short
      if (phaseIn && neutralIn) {
        const phaseSource = edges.find((e: any) => e.target === node.id && e.targetHandle?.includes('L'));
        const neutralSource = edges.find((e: any) => e.target === node.id && e.targetHandle?.includes('N'));
        
        if (phaseSource && neutralSource && phaseSource.source === neutralSource.source) {
          errors.push({
            type: 'SHORT_CIRCUIT',
            message: 'Scurtcircuit: Faza și neutru conectate la aceeași sursă',
            severity: 'CRITICAL',
            timestamp: Date.now(),
            component: node.data.label,
            details: 'Faza și neutru sunt conectate direct, fără consumator între ele',
            solutions: [
              'Deconectați imediat alimentarea',
              'Verificați conexiunile la sursă',
              'Asigurați-vă că există un consumator între L și N',
              'Nu conectați niciodată L și N direct'
            ]
          });
        }
      }

      // Check wire gauge vs breaker rating (I7-2011 Art. 4.3.2)
      const wireSection = 2.5; // Default assumption
      const ratedCurrent = node.data.ratedCurrent || node.data.value || 16;
      
      if (wireSection < 1.5 && ratedCurrent > 10) {
        errors.push({
          type: 'WIRE_OVERSIZED_PROTECTION',
          message: 'Secțiune conductor insuficientă pentru protecție',
          severity: 'CRITICAL',
          timestamp: Date.now(),
          component: node.data.label,
          details: `Conductor de ${wireSection}mm² protejat de ${ratedCurrent}A (prea mare)`,
          solutions: [
            'Folosiți conductor de minim 1.5mm² pentru iluminat (10A)',
            'Folosiți conductor de minim 2.5mm² pentru prize (16A)',
            'Folosiți conductor de minim 4mm² pentru aparate mari (25A)',
            'Respectați I7-2011 Tabelul 4.3'
          ]
        });
      }
    }

    // Motor validation
    if (node.type === 'motor') {
      const phaseConnections = nodeEdges.filter((e: any) => 
        (e.target === node.id && e.targetHandle?.includes('L')) ||
        (e.source === node.id && e.sourceHandle?.includes('L'))
      );

      const hasL1 = phaseConnections.some((e: any) => 
        e.targetHandle?.includes('L1') || e.sourceHandle?.includes('L1')
      );
      const hasL2 = phaseConnections.some((e: any) => 
        e.targetHandle?.includes('L2') || e.sourceHandle?.includes('L2')
      );
      const hasL3 = phaseConnections.some((e: any) => 
        e.targetHandle?.includes('L3') || e.sourceHandle?.includes('L3')
      );

      const phaseCount = [hasL1, hasL2, hasL3].filter(Boolean).length;

      if (phaseCount === 2 && node.data.isPowered) {
        errors.push({
          type: 'PHASE_LOSS',
          message: 'Mers monofazat - lipsă o fază',
          severity: 'CRITICAL',
          timestamp: Date.now(),
          component: node.data.label,
          details: `Motor trifazat alimentat doar cu ${phaseCount} faze`,
          solutions: [
            'Opriți imediat motorul',
            'Verificați siguranțele pe fiecare fază',
            'Controlați contactele contactorului',
            'Verificați continuitatea conductoarelor',
            'Riscul: motorul se arde în 2-3 minute!'
          ]
        });
      }

      if (!nodeEdges.some((e: any) => 
        e.targetHandle?.includes('PE') || e.sourceHandle?.includes('PE')
      )) {
        errors.push({
          type: 'MISSING_GROUND',
          message: 'Lipsă împământare la motor',
          severity: 'CRITICAL',
          timestamp: Date.now(),
          component: node.data.label,
          details: 'Motorul nu are conductor de protecție (PE)',
          solutions: [
            'Conectați conductor verde-galben la borna PE',
            'Asigurați-vă că PE merge la bara de împământare',
            'Verificați rezistența de împământare (< 10Ω)',
            'Obligatoriu conform PE 116-94'
          ]
        });
      }
    }

    // Lamp validation
    if (node.type === 'lamp') {
      const hasPhase = nodeEdges.some((e: any) => 
        e.target === node.id && e.targetHandle?.includes('L')
      );
      const hasNeutral = nodeEdges.some((e: any) => 
        e.target === node.id && e.targetHandle?.includes('N')
      );

      if (hasPhase && !hasNeutral) {
        errors.push({
          type: 'MISSING_NEUTRAL',
          message: 'Lampa nu are neutru',
          severity: 'WARNING',
          timestamp: Date.now(),
          component: node.data.label,
          details: 'Lampa are fază dar nu are conductor de neutru',
          solutions: [
            'Conectați neutru la borna N a lămpii',
            'Verificați continuitatea neutru',
            'Fără neutru, lampa nu va funcționa'
          ]
        });
      }

      // Check if lamp is on a proper circuit (max 10A for lighting - I7-2011)
      if (hasPhase && hasNeutral && node.data.isPowered) {
        // Simulated current check
        const lampPower = node.data.value || 60; // Default 60W
        const current = lampPower / 230;
        
        if (current > 10) {
          errors.push({
            type: 'OVERCURRENT',
            message: 'Consum prea mare pentru circuit de iluminat',
            severity: 'WARNING',
            timestamp: Date.now(),
            component: node.data.label,
            details: `Lampa consumă ${current.toFixed(2)}A (maxim 10A pentru iluminat)`,
            solutions: [
              'Folosiți lămpi cu putere mai mică',
              'Distribuiți pe mai multe circuite',
              'Circuit de iluminat = maxim 10A (I7-2011)'
            ]
          });
        }
      }
    }

    // Socket validation
    if (node.type === 'socket') {
      const hasGround = nodeEdges.some((e: any) => 
        e.targetHandle?.includes('PE') || e.sourceHandle?.includes('PE')
      );

      if (!hasGround) {
        errors.push({
          type: 'MISSING_GROUND',
          message: 'Priză fără împământare',
          severity: 'CRITICAL',
          timestamp: Date.now(),
          component: node.data.label,
          details: 'Priza nu are conductor de protecție (PE)',
          solutions: [
            'Conectați conductor verde-galben la borna PE',
            'Prizele fără împământare sunt interzise (PE 116-94)',
            'Pericol de electrocutare!',
            'Nu folosiți priza până nu are împământare'
          ]
        });
      }
    }

    // Contactor validation
    if (node.type === 'contactor') {
      const coilPowered = node.data.isCoilEnergized;
      const hasCoilConnection = nodeEdges.some((e: any) => 
        e.targetHandle?.includes('coil') || e.sourceHandle?.includes('coil')
      );

      if (coilPowered && !hasCoilConnection) {
        errors.push({
          type: 'INVALID_CONNECTION',
          message: 'Contactor comandat fără conexiune la bobină',
          severity: 'WARNING',
          timestamp: Date.now(),
          component: node.data.label,
          details: 'Contactorul este marcat ca activ dar nu are conexiuni la bobină',
          solutions: [
            'Conectați bobina A1-A2 la sursa de comandă',
            'Verificați tensiunea bobinei (24V, 230V, 400V)',
            'Adăugați un buton sau automat pentru comandă'
          ]
        });
      }
    }
  });

  // Global system checks
  
  // Check for RCD protection requirement (bathrooms, outdoors - I7-2011 Art. 4.4)
  const hasRCD = nodes.some((n: any) => 
    ['rcbo', 'rcd', 'rccb'].includes(n.type)
  );
  
  const hasBathroomSocket = nodes.some((n: any) => 
    n.type === 'socket' && n.data.location === 'bathroom'
  );
  
  if (hasBathroomSocket && !hasRCD) {
    errors.push({
      type: 'MISSING_RCD',
      message: 'Lipsă RCD pentru priză în baie',
      severity: 'CRITICAL',
      timestamp: Date.now(),
      component: 'Sistem electric',
      details: 'Prizele din baie necesită protecție RCD cu IΔn ≤ 30mA',
      solutions: [
        'Instalați RCD cu sensibilitate de 30mA',
        'Folosiți RCBO în locul MCB-ului',
        'Obligatoriu conform I7-2011 Art. 4.4.1',
        'Protecție la curent de scurgere'
      ]
    });
  }

  // Check main breaker sizing
  const totalLoad = nodes
    .filter((n: any) => ['lamp', 'socket', 'motor', 'appliance'].includes(n.type))
    .reduce((sum: number, n: any) => {
      return sum + (n.data.value || n.data.motorPower || 0);
    }, 0);

  const mainBreaker = nodes.find((n: any) => n.type === 'main-switch' || n.type === 'mccb');
  if (mainBreaker) {
    const mainRating = mainBreaker.data.ratedCurrent || mainBreaker.data.value || 40;
    const estimatedCurrent = totalLoad / 230;
    
    if (estimatedCurrent > mainRating * 0.8) {
      errors.push({
        type: 'OVERLOAD_RISK',
        message: 'Risc de suprasarcină breaker principal',
        severity: 'WARNING',
        timestamp: Date.now(),
        component: mainBreaker.data.label,
        details: `Consum estimat: ${estimatedCurrent.toFixed(1)}A, Breaker: ${mainRating}A`,
        solutions: [
          'Distribuiți sarcina pe mai multe circuite',
          'Nu depășiți 80% din capacitatea breaker-ului',
          'Calculați corect necesarul de putere',
          'Consultați un electrician autorizat'
        ]
      });
    }
  }

  return errors;
};

/**
 * Calculates proper wire gauge based on current and installation method
 * I7-2011 Tabelul 4.3
 */
export const calculateWireGauge = (
  current: number,
  installationMethod: 'embedded' | 'surface' | 'conduit' = 'embedded',
  material: 'copper' | 'aluminum' = 'copper'
): { section: number; maxCurrent: number; voltageDrop: number } => {
  // Simplified table based on I7-2011
  const wireTable: Record<number, { embedded: number; surface: number; conduit: number }> = {
    1.5: { embedded: 16, surface: 14, conduit: 13 },
    2.5: { embedded: 25, surface: 21, conduit: 19 },
    4: { embedded: 32, surface: 28, conduit: 25 },
    6: { embedded: 40, surface: 36, conduit: 32 },
    10: { embedded: 55, surface: 50, conduit: 44 },
    16: { embedded: 70, surface: 63, conduit: 55 },
  };

  // Find minimum section
  let selectedSection = 1.5;
  for (const [section, ratings] of Object.entries(wireTable)) {
    const maxCurrent = ratings[installationMethod];
    if (maxCurrent >= current) {
      selectedSection = parseFloat(section);
      break;
    }
  }

  // Calculate voltage drop (simplified, assuming 10m length, 230V)
  const length = 10;
  const resistivity = material === 'copper' ? 0.0175 : 0.028;
  const voltageDrop = (current * resistivity * length) / selectedSection;

  return {
    section: selectedSection,
    maxCurrent: wireTable[selectedSection][installationMethod],
    voltageDrop: parseFloat(voltageDrop.toFixed(2))
  };
};

/**
 * Determines RCD sensitivity requirement based on location
 * I7-2011 Art. 4.4
 */
export const getRCDRequirement = (location: string): {
  sensitivity: number;
  type: 'AC' | 'A' | 'F' | 'B';
  required: boolean;
  norm: string;
} => {
  const highRiskLocations = ['bathroom', 'shower', 'pool', 'outdoor', 'garden', 'basement'];
  const kitchenAppliances = ['washing-machine', 'dishwasher', 'oven', 'refrigerator'];

  if (highRiskLocations.some(loc => location.toLowerCase().includes(loc))) {
    return {
      sensitivity: 30,
      type: 'A',
      required: true,
      norm: 'I7-2011 Art. 4.4.1 - Locuri umede'
    };
  }

  if (kitchenAppliances.some(appliance => location.toLowerCase().includes(appliance))) {
    return {
      sensitivity: 30,
      type: 'A',
      required: true,
      norm: 'I7-2011 Art. 4.4.2 - Aparate electrocasnice'
    };
  }

  // General sockets
  return {
    sensitivity: 30,
    type: 'AC',
    required: true,
    norm: 'PE 116-94 - Prize uzuale'
  };
};

/**
 * Validates circuit breaker coordination
 */
export const validateBreakerCoordination = (
  upstreamBreaker: { rating: number; type: string },
  downstreamBreaker: { rating: number; type: string }
): { valid: boolean; message: string } => {
  // Check selectivity (upstream should be at least 1.6x downstream)
  const selectivityRatio = upstreamBreaker.rating / downstreamBreaker.rating;
  
  if (selectivityRatio < 1.6) {
    return {
      valid: false,
      message: `Selectivitate insuficientă: ${selectivityRatio.toFixed(2)} (minim 1.6 necesar)`
    };
  }

  // Check cascade rating
  if (upstreamBreaker.type === 'C' && downstreamBreaker.type === 'B') {
    return {
      valid: true,
      message: 'Coordonare corectă C-B'
    };
  }

  if (upstreamBreaker.type === downstreamBreaker.type) {
    return {
      valid: selectivityRatio >= 2,
      message: selectivityRatio >= 2 
        ? 'Coordonare corectă' 
        : 'Selectivitate marginală'
    };
  }

  return {
    valid: true,
    message: 'Coordonare acceptabilă'
  };
};
