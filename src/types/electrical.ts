export type ComponentType =
  // Power Sources
  | 'ac-source'
  | 'ac-source-1ph'
  | 'dc-source'
  | 'battery'
  | 'generator'
  | 'transformer'
  // Protection Devices
  | 'main-switch'
  | 'mcb'
  | 'mccb'
  | 'rcd'
  | 'rcbo'
  | 'rccb'
  | 'fuse-holder'
  | 'surge-arrester'
  | 'thermal-relay'
  // Switching Devices
  | 'contactor'
  | 'motor-starter'
  | 'soft-starter'
  | 'vfd'
  // Control Elements
  | 'no-button'
  | 'nc-button'
  | 'emergency-stop'
  | 'selector-switch'
  | 'key-switch'
  | 'limit-switch'
  | 'pressure-switch'
  | 'temperature-switch'
  | 'float-switch'
  | 'no-contact'
  | 'nc-contact'
  | 'coil'
  // Timing & Logic
  | 'time-relay'
  | 'on-delay-timer'
  | 'off-delay-timer'
  | 'star-delta-timer'
  | 'counter'
  | 'plc'
  // Monitoring
  | 'lamp'
  | 'buzzer'
  | 'siren'
  | 'voltmeter'
  | 'ammeter'
  | 'frequency-meter'
  | 'power-meter'
  | 'energy-meter'
  // Output Devices
  | 'motor'
  | 'servo-motor'
  | 'stepper-motor'
  | 'solenoid'
  | 'valve'
  | 'pump'
  | 'fan'
  | 'heater'
  | 'capacitor'
  // Special
  | 'terminal'
  | 'ground'
  | 'neutral-bar'
  | 'phase-bar';

export type WireType = 'L1' | 'L2' | 'L3' | 'N' | 'PE' | 'DC+' | 'DC-' | 'SIGNAL';
export type WireMaterial = 'Copper' | 'Aluminum';
export type MCBType = 'B' | 'C' | 'D' | 'K' | 'Z';
export type RCDType = 'AC' | 'A' | 'F' | 'B';
export type MotorConnectionType = 'STAR' | 'DELTA';

export interface WireData {
  type: WireType;
  section: number; // mm²: 0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50
  material: WireMaterial;
  length?: number; // meters
  current?: number; // Amps
  voltage?: number; // Volts
  power?: number; // Watts
  isOverheating?: boolean;
  voltageDrop?: number;
  temperature?: number; // °C
  ambientTemperature?: number; // °C
  
  // Index signature for ReactFlow compatibility
  [key: string]: any;
}

export type ErrorType = 
  | 'SHORT_CIRCUIT'
  | 'OVERLOAD'
  | 'INVALID_CONNECTION'
  | 'PHASE_MISMATCH'
  | 'LEAKAGE'
  | 'EARTH_FAULT'
  | 'UNDER_VOLTAGE'
  | 'OVER_VOLTAGE'
  | 'PHASE_LOSS'
  | 'PHASE_REVERSAL'
  | 'OVER_TEMPERATURE'
  | 'FREQUENCY_ERROR'
  | 'HARMONIC_DISTORTION'
  | 'INSULATION_FAILURE'
  | 'ARC_FAULT'
  | 'MISSING_NEUTRAL'
  | 'MISSING_GROUND'
  | 'NO_POWER'
  | 'OVERCURRENT'
  | 'OVERLOAD_TRIP'
  | 'EARTH_LEAKAGE'
  | 'MISSING_PHASE'
  | 'WIRE_OVERSIZED_PROTECTION'
  | 'MISSING_RCD'
  | 'OVERLOAD_RISK';

export interface ElectricalError {
  type: ErrorType;
  message: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  timestamp?: number;
  component?: string;
  details?: string;
  solutions?: string[];
}

export interface PhaseState {
  L1: boolean;
  L2: boolean;
  L3: boolean;
  N: boolean;
  PE: boolean;
  L?: boolean; // Single phase
  DCp?: boolean; // DC positive
  DCm?: boolean; // DC negative
}

export interface ThreePhaseData {
  L1_current?: number;
  L2_current?: number;
  L3_current?: number;
  L1_voltage?: number;
  L2_voltage?: number;
  L3_voltage?: number;
  L1_power?: number;
  L2_power?: number;
  L3_power?: number;
  totalPower?: number;
  powerFactor?: number;
  frequency?: number;
}

export interface ComponentData {
  label: string;
  type: ComponentType;
  isActive?: boolean;
  isTripped?: boolean;
  isPowered?: boolean;
  value?: number; // Context-dependent: current rating, time delay, voltage, etc.
  value2?: number; // Secondary value (e.g., voltage for MCB, time for thermal)
  unit?: string;
  unit2?: string;
  errors?: ElectricalError[];
  phases?: PhaseState;
  threePhase?: ThreePhaseData;
  
  // Protection device specific
  ratedCurrent?: number; // In (A)
  ratedVoltage?: number; // Un (V)
  breakingCapacity?: number; // kA
  tripCurve?: MCBType;
  rcdType?: RCDType;
  sensitivity?: number; // IΔn (mA) for RCD
  tripTime?: number; // ms
  
  // Contactor/Relay specific
  coilVoltage?: number;
  auxContacts?: { NO: number; NC: number };
  mainContacts?: number;
  isCoilEnergized?: boolean;
  
  // Motor specific
  motorPower?: number; // kW
  motorCurrent?: number; // A
  motorSpeed?: number; // RPM
  motorFrequency?: number; // Hz
  motorConnection?: MotorConnectionType;
  motorDirection?: 'CW' | 'CCW' | 'STOPPED';
  motorSlip?: number;
  startingCurrent?: number;
  
  // Timer specific
  timerMode?: 'ON_DELAY' | 'OFF_DELAY' | 'STAR_DELTA' | 'PULSE';
  timerValue?: number;
  timerRunning?: boolean;
  timerElapsed?: number;
  
  // Thermal relay specific
  thermalClass?: '10A' | '10' | '20' | '30';
  thermalStatus?: 'COLD' | 'WARM' | 'HOT' | 'TRIPPED';
  thermalMemory?: number; // 0-100%
  
  // Fuse specific
  fuseType?: 'gG' | 'aM' | 'fast' | 'slow';
  fuseRatedCurrent?: number;
  isBlown?: boolean;
  
  // Measurement specific
  measuredVoltage?: number;
  measuredCurrent?: number;
  measuredPower?: number;
  measuredFrequency?: number;
  measuredEnergy?: number; // kWh
  
  // VFD/Soft starter specific
  outputFrequency?: number;
  outputVoltage?: number;
  rampUpTime?: number;
  rampDownTime?: number;
  currentLimit?: number;
  
  // Generic state
  state?: boolean | number | string;
  customData?: Record<string, any>;
  
  // Index signature for ReactFlow compatibility
  [key: string]: any;
}

export interface SimulationState {
  nodes: any[];
  edges: any[];
  isSimulating: boolean;
  isMainSwitchOn: boolean;
  globalErrors: ElectricalError[];
  systemFrequency?: number; // Hz
  systemVoltage?: number; // V
}
