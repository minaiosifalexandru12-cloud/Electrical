import { Node, Edge } from '@xyflow/react';
import { ComponentData, WireData } from './types/electrical';

/**
 * Test Schema 1: Basic Motor Circuit with Protection
 * 
 * This schema tests:
 * - MCB configuration (trip curves, rated current)
 * - Contactor configuration (coil voltage, contacts)
 * - Thermal relay configuration (thermal class)
 * - Motor configuration (power, connection type)
 * - Wire properties (section, material, current)
 */
export const basicMotorCircuitSchema: { nodes: Node<ComponentData>[], edges: Edge<WireData>[] } = {
  nodes: [
    {
      id: 'ac-source-1',
      type: 'ac-source',
      position: { x: 100, y: 100 },
      data: {
        label: 'AC SOURCE 1',
        type: 'ac-source',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: true, L2: true, L3: true, N: true, PE: true },
        ratedVoltage: 400,
        value: 230,
        unit: 'V',
        isThreePhase: true,
        errors: []
      }
    },
    {
      id: 'mcb-1',
      type: 'mcb',
      position: { x: 300, y: 100 },
      data: {
        label: 'MCB MOTOR 1',
        type: 'mcb',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: true, L2: true, L3: true, N: false, PE: false },
        ratedCurrent: 16,
        value: 16,
        unit: 'A',
        tripCurve: 'C',
        ratedVoltage: 400,
        breakingCapacity: 6,
        errors: []
      }
    },
    {
      id: 'contactor-1',
      type: 'contactor',
      position: { x: 500, y: 100 },
      data: {
        label: 'CONTACTOR K1',
        type: 'contactor',
        isPowered: true,
        isActive: false,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        coilVoltage: 230,
        mainContacts: 3,
        auxContacts: { NO: 1, NC: 1 },
        isCoilEnergized: false,
        errors: []
      }
    },
    {
      id: 'thermal-relay-1',
      type: 'thermal-relay',
      position: { x: 700, y: 100 },
      data: {
        label: 'THERMAL RELAY F1',
        type: 'thermal-relay',
        isPowered: false,
        isActive: false,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        ratedCurrent: 16,
        value: 16,
        unit: 'A',
        thermalClass: '10',
        thermalStatus: 'COLD',
        thermalMemory: 0,
        errors: []
      }
    },
    {
      id: 'motor-1',
      type: 'motor',
      position: { x: 900, y: 100 },
      data: {
        label: 'MOTOR M1',
        type: 'motor',
        isPowered: false,
        isActive: false,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        motorPower: 3,
        motorCurrent: 7,
        motorSpeed: 1450,
        motorFrequency: 50,
        motorConnection: 'DELTA',
        motorDirection: 'STOPPED',
        startingCurrent: 49,
        value: 3,
        unit: 'kW',
        errors: []
      }
    }
  ],
  edges: [
    {
      id: 'edge-1',
      source: 'ac-source-1',
      target: 'mcb-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 2.5,
        material: 'Copper',
        current: 7,
        length: 10,
        ambientTemperature: 30,
        voltageDrop: 0.5,
        temperature: 35,
        isOverheating: false
      }
    },
    {
      id: 'edge-2',
      source: 'mcb-1',
      target: 'contactor-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 2.5,
        material: 'Copper',
        current: 7,
        length: 15,
        ambientTemperature: 30,
        voltageDrop: 0.7,
        temperature: 36,
        isOverheating: false
      }
    },
    {
      id: 'edge-3',
      source: 'contactor-1',
      target: 'thermal-relay-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 2.5,
        material: 'Copper',
        current: 7,
        length: 10,
        ambientTemperature: 30,
        voltageDrop: 0.5,
        temperature: 35,
        isOverheating: false
      }
    },
    {
      id: 'edge-4',
      source: 'thermal-relay-1',
      target: 'motor-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 2.5,
        material: 'Copper',
        current: 7,
        length: 20,
        ambientTemperature: 30,
        voltageDrop: 1.2,
        temperature: 38,
        isOverheating: false
      }
    }
  ]
};

/**
 * Test Schema 2: RCD Protection Circuit with Error Scenarios
 * 
 * This schema tests:
 * - RCD configuration (sensitivity, type)
 * - RCBO configuration (combined protection)
 * - Error scenarios (overload, missing PE)
 * - Fuse configuration
 */
export const rcdProtectionSchema: { nodes: Node<ComponentData>[], edges: Edge<WireData>[] } = {
  nodes: [
    {
      id: 'ac-source-2',
      type: 'ac-source-1ph',
      position: { x: 100, y: 300 },
      data: {
        label: 'AC 1PH SOURCE',
        type: 'ac-source-1ph',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: true, PE: true, L: true },
        ratedVoltage: 230,
        value: 230,
        unit: 'V',
        isThreePhase: false,
        errors: []
      }
    },
    {
      id: 'rcd-1',
      type: 'rcd',
      position: { x: 300, y: 300 },
      data: {
        label: 'RCD Q1',
        type: 'rcd',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: true, L2: false, L3: false, N: true, PE: false },
        ratedCurrent: 40,
        value: 40,
        unit: 'A',
        sensitivity: 30,
        value2: 30,
        unit2: 'mA',
        rcdType: 'A',
        tripTime: 30,
        errors: []
      }
    },
    {
      id: 'rcbo-1',
      type: 'rcbo',
      position: { x: 500, y: 300 },
      data: {
        label: 'RCBO QF1',
        type: 'rcbo',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: true, L2: false, L3: false, N: true, PE: false },
        ratedCurrent: 16,
        value: 16,
        unit: 'A',
        sensitivity: 30,
        value2: 30,
        unit2: 'mA',
        tripCurve: 'C',
        rcdType: 'A',
        errors: []
      }
    },
    {
      id: 'fuse-1',
      type: 'fuse-holder',
      position: { x: 700, y: 300 },
      data: {
        label: 'FUSE F1',
        type: 'fuse-holder',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: true, L2: false, L3: false, N: false, PE: false },
        fuseType: 'gG',
        fuseRatedCurrent: 10,
        value: 10,
        unit: 'A',
        isBlown: false,
        errors: []
      }
    },
    {
      id: 'socket-1',
      type: 'socket',
      position: { x: 900, y: 300 },
      data: {
        label: 'SOCKET S1',
        type: 'socket',
        isPowered: true,
        isActive: false,
        isTripped: false,
        phases: { L1: true, L2: false, L3: false, N: true, PE: true },
        ratedVoltage: 230,
        value: 230,
        unit: 'V',
        circuitType: 'sockets',
        errors: []
      }
    }
  ],
  edges: [
    {
      id: 'edge-rcd-1',
      source: 'ac-source-2',
      target: 'rcd-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 2.5,
        material: 'Copper',
        current: 16,
        length: 5,
        ambientTemperature: 30,
        voltageDrop: 0.3,
        temperature: 32,
        isOverheating: false
      }
    },
    {
      id: 'edge-rcd-2',
      source: 'rcd-1',
      target: 'rcbo-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 2.5,
        material: 'Copper',
        current: 16,
        length: 10,
        ambientTemperature: 30,
        voltageDrop: 0.6,
        temperature: 34,
        isOverheating: false
      }
    },
    {
      id: 'edge-fuse-1',
      source: 'rcbo-1',
      target: 'fuse-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 1.5,
        material: 'Copper',
        current: 10,
        length: 8,
        ambientTemperature: 30,
        voltageDrop: 0.5,
        temperature: 33,
        isOverheating: false
      }
    },
    {
      id: 'edge-socket-1',
      source: 'fuse-1',
      target: 'socket-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 2.5,
        material: 'Copper',
        current: 16,
        length: 12,
        ambientTemperature: 30,
        voltageDrop: 0.8,
        temperature: 35,
        isOverheating: false
      }
    }
  ]
};

/**
 * Test Schema 3: Timer Control Circuit
 * 
 * This schema tests:
 * - Timer configuration (on-delay, off-delay, star-delta)
 * - Control contacts (NO, NC)
 * - Push buttons
 * - Lamp indicators
 */
export const timerControlSchema: { nodes: Node<ComponentData>[], edges: Edge<WireData>[] } = {
  nodes: [
    {
      id: 'ac-source-3',
      type: 'ac-source-1ph',
      position: { x: 100, y: 500 },
      data: {
        label: 'CONTROL SOURCE',
        type: 'ac-source-1ph',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: true, PE: true, L: true },
        ratedVoltage: 230,
        value: 230,
        unit: 'V',
        isThreePhase: false,
        errors: []
      }
    },
    {
      id: 'no-button-1',
      type: 'no-button',
      position: { x: 300, y: 500 },
      data: {
        label: 'START BUTTON S1',
        type: 'no-button',
        isPowered: false,
        isActive: false,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        errors: []
      }
    },
    {
      id: 'timer-1',
      type: 'on-delay-timer',
      position: { x: 500, y: 500 },
      data: {
        label: 'TIMER KT1',
        type: 'on-delay-timer',
        isPowered: false,
        isActive: false,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        timerMode: 'ON_DELAY',
        timerValue: 5,
        value: 5,
        unit: 's',
        timerRunning: false,
        timerElapsed: 0,
        errors: []
      }
    },
    {
      id: 'contactor-k1',
      type: 'contactor',
      position: { x: 700, y: 500 },
      data: {
        label: 'CONTACTOR K1',
        type: 'contactor',
        isPowered: false,
        isActive: false,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        coilVoltage: 230,
        mainContacts: 3,
        auxContacts: { NO: 2, NC: 1 },
        isCoilEnergized: false,
        errors: []
      }
    },
    {
      id: 'lamp-1',
      type: 'lamp',
      position: { x: 900, y: 500 },
      data: {
        label: 'LAMP H1',
        type: 'lamp',
        isPowered: false,
        isActive: false,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        value: 230,
        unit: 'V',
        errors: []
      }
    }
  ],
  edges: [
    {
      id: 'edge-control-1',
      source: 'ac-source-3',
      target: 'no-button-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 1.5,
        material: 'Copper',
        current: 0.5,
        length: 5,
        ambientTemperature: 30,
        voltageDrop: 0.1,
        temperature: 30,
        isOverheating: false
      }
    },
    {
      id: 'edge-control-2',
      source: 'no-button-1',
      target: 'timer-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 1.5,
        material: 'Copper',
        current: 0.5,
        length: 8,
        ambientTemperature: 30,
        voltageDrop: 0.2,
        temperature: 31,
        isOverheating: false
      }
    },
    {
      id: 'edge-control-3',
      source: 'timer-1',
      target: 'contactor-k1',
      type: 'wire',
      data: {
        type: 'SIGNAL',
        section: 0.75,
        material: 'Copper',
        current: 0.2,
        length: 10,
        ambientTemperature: 30,
        voltageDrop: 0.15,
        temperature: 30,
        isOverheating: false
      }
    },
    {
      id: 'edge-control-4',
      source: 'contactor-k1',
      target: 'lamp-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 1.5,
        material: 'Copper',
        current: 0.5,
        length: 6,
        ambientTemperature: 30,
        voltageDrop: 0.12,
        temperature: 30,
        isOverheating: false
      }
    }
  ]
};

/**
 * Test Schema 4: Circuit with Errors (for testing error display)
 * 
 * This schema includes:
 * - Tripped MCB
 * - Blown fuse
 * - Overheating wire
 * - Various error states
 */
export const errorCircuitSchema: { nodes: Node<ComponentData>[], edges: Edge<WireData>[] } = {
  nodes: [
    {
      id: 'ac-source-4',
      type: 'ac-source',
      position: { x: 100, y: 700 },
      data: {
        label: 'MAIN SUPPLY',
        type: 'ac-source',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: true, L2: true, L3: true, N: true, PE: true },
        ratedVoltage: 400,
        value: 230,
        unit: 'V',
        isThreePhase: true,
        errors: []
      }
    },
    {
      id: 'mcb-tripped',
      type: 'mcb',
      position: { x: 300, y: 700 },
      data: {
        label: 'MCB Q1 (TRIPPED)',
        type: 'mcb',
        isPowered: true,
        isActive: false,
        isTripped: true,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        ratedCurrent: 10,
        value: 10,
        unit: 'A',
        tripCurve: 'B',
        ratedVoltage: 400,
        breakingCapacity: 6,
        errors: [
          {
            type: 'OVERLOAD',
            message: 'Curentul depășește valoarea nominală',
            severity: 'CRITICAL',
            component: 'MCB Q1 (TRIPPED)',
            timestamp: Date.now(),
            details: 'Curentul de 25A depășește curentul nominal de 10A al MCB-ului',
            solutions: [
              'Verificați sarcina conectată la circuit',
              'Reduceți consumul de curent',
              'Înlocuiți MCB cu unul de curent mai mare (dacă este cazul)'
            ]
          }
        ]
      }
    },
    {
      id: 'fuse-blown',
      type: 'fuse-holder',
      position: { x: 500, y: 700 },
      data: {
        label: 'FUSE F1 (BLOWN)',
        type: 'fuse-holder',
        isPowered: false,
        isActive: false,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        fuseType: 'gG',
        fuseRatedCurrent: 6,
        value: 6,
        unit: 'A',
        isBlown: true,
        errors: [
          {
            type: 'SHORT_CIRCUIT',
            message: 'Scurtcircuit detectat',
            severity: 'CRITICAL',
            component: 'FUSE F1 (BLOWN)',
            timestamp: Date.now(),
            details: 'Scurtcircuit în aval de siguranță a cauzat topirea acesteia',
            solutions: [
              'Verificați instalația pentru scurtcircuit',
              'Înlocuiți siguranța',
              'Verificați izolația conductorilor'
            ]
          }
        ]
      }
    },
    {
      id: 'motor-2',
      type: 'motor',
      position: { x: 700, y: 700 },
      data: {
        label: 'MOTOR M2',
        type: 'motor',
        isPowered: false,
        isActive: false,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        motorPower: 5.5,
        motorCurrent: 12,
        motorSpeed: 0,
        motorFrequency: 50,
        motorConnection: 'STAR',
        motorDirection: 'STOPPED',
        startingCurrent: 84,
        value: 5.5,
        unit: 'kW',
        errors: [
          {
            type: 'NO_POWER',
            message: 'Motorul nu primește alimentare',
            severity: 'WARNING',
            component: 'MOTOR M2',
            timestamp: Date.now(),
            details: 'Motorul nu este alimentat din cauza siguranței arsă',
            solutions: [
              'Verificați siguranța F1',
              'Verificați conexiunile de alimentare',
              'Verificați MCB-ul Q1'
            ]
          }
        ]
      }
    }
  ],
  edges: [
    {
      id: 'edge-error-1',
      source: 'ac-source-4',
      target: 'mcb-tripped',
      type: 'wire',
      data: {
        type: 'L1',
        section: 2.5,
        material: 'Copper',
        current: 25,
        length: 10,
        ambientTemperature: 30,
        voltageDrop: 2.5,
        temperature: 75,
        isOverheating: true,
        errorType: 'OVERLOAD',
        isHighlighted: true,
        errorMessage: 'Supraîncărcare: 25A pe conductor de 2.5mm² (capacitate 18A)'
      }
    },
    {
      id: 'edge-error-2',
      source: 'mcb-tripped',
      target: 'fuse-blown',
      type: 'wire',
      data: {
        type: 'L1',
        section: 1.5,
        material: 'Copper',
        current: 0,
        length: 15,
        ambientTemperature: 30,
        voltageDrop: 0,
        temperature: 30,
        isOverheating: false
      }
    },
    {
      id: 'edge-error-3',
      source: 'fuse-blown',
      target: 'motor-2',
      type: 'wire',
      data: {
        type: 'L1',
        section: 2.5,
        material: 'Copper',
        current: 0,
        length: 20,
        ambientTemperature: 30,
        voltageDrop: 0,
        temperature: 30,
        isOverheating: false
      }
    }
  ]
};

/**
 * Test Schema 5: VFD Speed Control Circuit
 * 
 * This schema tests:
 * - VFD configuration (frequency, ramp times)
 * - Motor with variable speed
 * - Measurement devices
 */
export const vfdControlSchema: { nodes: Node<ComponentData>[], edges: Edge<WireData>[] } = {
  nodes: [
    {
      id: 'ac-source-5',
      type: 'ac-source',
      position: { x: 100, y: 900 },
      data: {
        label: 'MAIN SUPPLY 3PH',
        type: 'ac-source',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: true, L2: true, L3: true, N: true, PE: true },
        ratedVoltage: 400,
        value: 230,
        unit: 'V',
        isThreePhase: true,
        errors: []
      }
    },
    {
      id: 'mcb-vfd',
      type: 'mcb',
      position: { x: 300, y: 900 },
      data: {
        label: 'MCB VFD',
        type: 'mcb',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: true, L2: true, L3: true, N: false, PE: false },
        ratedCurrent: 25,
        value: 25,
        unit: 'A',
        tripCurve: 'C',
        ratedVoltage: 400,
        breakingCapacity: 10,
        errors: []
      }
    },
    {
      id: 'vfd-1',
      type: 'vfd',
      position: { x: 500, y: 900 },
      data: {
        label: 'VFD A1',
        type: 'vfd',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: true, L2: true, L3: true, N: false, PE: true },
        ratedCurrent: 25,
        outputFrequency: 35,
        outputVoltage: 280,
        rampUpTime: 8,
        rampDownTime: 5,
        currentLimit: 150,
        errors: []
      }
    },
    {
      id: 'ammeter-1',
      type: 'ammeter',
      position: { x: 700, y: 850 },
      data: {
        label: 'AMMETER PA1',
        type: 'ammeter',
        isPowered: true,
        isActive: false,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        measuredCurrent: 18.5,
        errors: []
      }
    },
    {
      id: 'voltmeter-1',
      type: 'voltmeter',
      position: { x: 700, y: 950 },
      data: {
        label: 'VOLTMETER PV1',
        type: 'voltmeter',
        isPowered: true,
        isActive: false,
        isTripped: false,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false },
        measuredVoltage: 280,
        errors: []
      }
    },
    {
      id: 'motor-vfd',
      type: 'motor',
      position: { x: 900, y: 900 },
      data: {
        label: 'MOTOR M3 (VFD)',
        type: 'motor',
        isPowered: true,
        isActive: true,
        isTripped: false,
        phases: { L1: true, L2: true, L3: true, N: false, PE: true },
        motorPower: 7.5,
        motorCurrent: 18.5,
        motorSpeed: 1050,
        motorFrequency: 35,
        motorConnection: 'DELTA',
        motorDirection: 'CW',
        startingCurrent: 105,
        value: 7.5,
        unit: 'kW',
        errors: []
      }
    }
  ],
  edges: [
    {
      id: 'edge-vfd-1',
      source: 'ac-source-5',
      target: 'mcb-vfd',
      type: 'wire',
      data: {
        type: 'L1',
        section: 6,
        material: 'Copper',
        current: 25,
        length: 8,
        ambientTemperature: 30,
        voltageDrop: 0.8,
        temperature: 42,
        isOverheating: false
      }
    },
    {
      id: 'edge-vfd-2',
      source: 'mcb-vfd',
      target: 'vfd-1',
      type: 'wire',
      data: {
        type: 'L1',
        section: 6,
        material: 'Copper',
        current: 25,
        length: 10,
        ambientTemperature: 30,
        voltageDrop: 1.0,
        temperature: 44,
        isOverheating: false
      }
    },
    {
      id: 'edge-vfd-3',
      source: 'vfd-1',
      target: 'motor-vfd',
      type: 'wire',
      data: {
        type: 'L1',
        section: 4,
        material: 'Copper',
        current: 18.5,
        length: 15,
        ambientTemperature: 30,
        voltageDrop: 1.5,
        temperature: 48,
        isOverheating: false
      }
    }
  ]
};

/**
 * All test schemas collection
 */
export const testSchemas = {
  basicMotorCircuit: basicMotorCircuitSchema,
  rcdProtection: rcdProtectionSchema,
  timerControl: timerControlSchema,
  errorCircuit: errorCircuitSchema,
  vfdControl: vfdControlSchema
};

/**
 * Helper function to load a schema into the canvas
 * 
 * @param schema - The schema to load
 * @param setNodes - React state setter for nodes
 * @param setEdges - React state setter for edges
 * 
 * Example usage:
 * ```typescript
 * import { loadSchema, testSchemas } from './testSchemas';
 * 
 * const handleLoadTestSchema = () => {
 *   loadSchema(testSchemas.basicMotorCircuit, setNodes, setEdges);
 * };
 * ```
 */
export const loadSchema = (
  schema: { nodes: Node<ComponentData>[], edges: Edge<WireData>[] },
  setNodes: React.Dispatch<React.SetStateAction<Node<ComponentData>[]>>,
  setEdges: React.Dispatch<React.SetStateAction<Edge<WireData>[]>>
) => {
  setNodes(schema.nodes as any);
  setEdges(schema.edges as any);
};

/**
 * Helper function to clear the canvas
 */
export const clearCanvas = (
  setNodes: React.Dispatch<React.SetStateAction<Node<any>[]>>,
  setEdges: React.Dispatch<React.SetStateAction<Edge<any>[]>>
) => {
  setNodes([]);
  setEdges([]);
};
