import { useState, useCallback, useEffect, useRef } from 'react';
import {
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Node,
} from '@xyflow/react';
import { ComponentData, ComponentType, WireData, ElectricalError, PhaseState, MCBType } from '../types/electrical';
import { validateElectricalInstallation } from '../lib/apartmentElectrical';

// MCB Trip Curves (multiples of rated current vs trip time)
const MCB_TRIP_CURVES: Record<MCBType, { instant: number; thermal: number }> = {
  'B': { instant: 4, thermal: 1.45 }, // Trip at 3-5x In instant, 1.45x In thermal
  'C': { instant: 8, thermal: 1.45 }, // Trip at 5-10x In instant (motors)
  'D': { instant: 14, thermal: 1.45 }, // Trip at 10-20x In In (high inrush)
  'K': { instant: 12, thermal: 1.2 }, // Transformer protection
  'Z': { instant: 4, thermal: 1.2 }, // Sensitive equipment
};

// Wire current carrying capacity (Amps) for Copper in air at 30°C
const WIRE_CAPACITY: Record<number, number> = {
  0.5: 8,
  0.75: 12,
  1: 15,
  1.5: 18,
  2.5: 25,
  4: 32,
  6: 40,
  10: 55,
  16: 70,
  25: 95,
  35: 115,
  50: 140,
};

// Motor full load current estimation (400V 3-phase, cosφ=0.85, η=0.9)
const MOTOR_FLC_CURRENT: Record<number, number> = {
  0.12: 0.35,
  0.18: 0.5,
  0.25: 0.7,
  0.37: 1.0,
  0.55: 1.5,
  0.75: 2.0,
  1.1: 2.8,
  1.5: 3.7,
  2.2: 5.2,
  3: 7.0,
  4: 9.0,
  5.5: 12.0,
  7.5: 16.0,
  11: 23.0,
  15: 31.0,
  18.5: 38.0,
  22: 45.0,
  30: 60.0,
  37: 73.0,
  45: 88.0,
  55: 105.0,
};

// RCD trip characteristics (ms at different multiples of IΔn) - for future use

export const useSimulation = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState<any>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<any>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isMainSwitchOn, setIsMainSwitchOn] = useState(true);
  const [globalErrors, setGlobalErrors] = useState<ElectricalError[]>([]);
  const simulationRef = useRef<number | null>(null);
  const timerStates = useRef<Record<string, { elapsed: number; active: boolean }>>({});
  const thermalStates = useRef<Record<string, { temperature: number; memory: number }>>({});

  const onConnect = useCallback(
    (params: Connection) => {
      const defaultWireData: WireData = {
        type: 'L1',
        section: 1.5,
        material: 'Copper',
        current: 0,
        length: 10,
        ambientTemperature: 30,
      };
      setEdges((eds) => addEdge({ ...params, data: defaultWireData, type: 'wire' }, eds));
    },
    [setEdges]
  );

  const updateNodeData = useCallback((id: string, data: Partial<ComponentData>) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return { ...node, data: { ...node.data, ...data } };
        }
        return node;
      })
    );
  }, [setNodes]);

  const updateEdgeData = useCallback((id: string, data: Partial<WireData>) => {
    setEdges((eds) =>
      eds.map((edge) => {
        if (edge.id === id) {
          return { ...edge, data: { ...edge.data, ...data } };
        }
        return edge;
      })
    );
  }, [setEdges]);

  const deleteNode = useCallback((id: string) => {
    setNodes((nds) => nds.filter((node) => node.id !== id));
    setEdges((eds) => eds.filter((edge) => edge.source !== id && edge.target !== id));
    // Clean up timer/thermal state
    delete timerStates.current[id];
    delete thermalStates.current[id];
  }, [setNodes, setEdges]);

  const deleteEdge = useCallback((id: string) => {
    setEdges((eds) => eds.filter((edge) => edge.id !== id));
  }, [setEdges]);

  const onDrop = useCallback(
    (event: React.DragEvent, reactFlowInstance: any) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow') as ComponentType;

      if (!type) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node<ComponentData> = {
        id: `${type}-${Date.now()}`,
        type: getNodeTypeForComponent(type),
        position,
        data: getDefaultComponentData(type, nodes.length + 1),
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [nodes, setNodes]
  );

  // Helper to determine node type for rendering
  const getNodeTypeForComponent = (type: ComponentType): string => {
    const specialTypes: Record<string, string> = {
      'rcbo': 'rcbo',
      'mcb': 'mcb',
      'mccb': 'mcb',
      'contactor': 'contactor',
      'motor-starter': 'contactor',
      'motor': 'motor',
      'servo-motor': 'motor',
      'stepper-motor': 'motor',
      'ac-source': 'ac-source',
      'ac-source-1ph': 'ac-source',
    };
    return specialTypes[type] || 'electrical';
  };

  // Helper to get default component data
  const getDefaultComponentData = (type: ComponentType, index: number): ComponentData => {
    const baseData: ComponentData = {
      label: `${type.replace(/-/g, ' ').toUpperCase()} ${index}`,
      type,
      isPowered: false,
      isActive: false,
      isTripped: false,
      phases: { L1: false, L2: false, L3: false, N: false, PE: false },
    };

    switch (type) {
      case 'ac-source':
        return {
          ...baseData,
          phases: { L1: true, L2: true, L3: true, N: true, PE: true },
          isPowered: true,
          ratedVoltage: 400,
          value: 230,
          unit: 'V',
          isThreePhase: true,
        };
      
      case 'ac-source-1ph':
        return {
          ...baseData,
          phases: { L1: false, L2: false, L3: false, N: true, PE: true, L: true },
          isPowered: true,
          ratedVoltage: 230,
          value: 230,
          unit: 'V',
          isThreePhase: false,
        };
      
      case 'dc-source':
        return {
          ...baseData,
          phases: { L1: false, L2: false, L3: false, N: false, PE: true, DCp: true, DCm: true },
          isPowered: true,
          ratedVoltage: 24,
          value: 24,
          unit: 'V DC',
        };
      
      case 'mcb':
        return {
          ...baseData,
          ratedCurrent: 16,
          value: 16,
          unit: 'A',
          tripCurve: 'C',
          ratedVoltage: 400,
          breakingCapacity: 6, // 6kA
        };
      
      case 'mccb':
        return {
          ...baseData,
          ratedCurrent: 100,
          value: 100,
          unit: 'A',
          tripCurve: 'C',
          ratedVoltage: 690,
          breakingCapacity: 25,
        };
      
      case 'rcd':
      case 'rccb':
        return {
          ...baseData,
          ratedCurrent: 40,
          value: 40,
          unit: 'A',
          sensitivity: 30, // 30mA
          value2: 30,
          unit2: 'mA',
          rcdType: 'A',
          tripTime: 30,
        };
      
      case 'rcbo':
        return {
          ...baseData,
          ratedCurrent: 16,
          value: 16,
          unit: 'A',
          sensitivity: 30,
          value2: 30,
          unit2: 'mA',
          tripCurve: 'C',
          rcdType: 'A',
          isActive: true, // Switch starts ON
        };
      
      case 'fuse-holder':
        return {
          ...baseData,
          fuseType: 'gG',
          fuseRatedCurrent: 16,
          value: 16,
          unit: 'A',
          isBlown: false,
        };
      
      case 'thermal-relay':
        return {
          ...baseData,
          ratedCurrent: 16,
          value: 16,
          unit: 'A',
          thermalClass: '10',
          thermalStatus: 'COLD',
          thermalMemory: 0,
        };
      
      case 'contactor':
        return {
          ...baseData,
          coilVoltage: 230,
          mainContacts: 3,
          auxContacts: { NO: 1, NC: 1 },
          isCoilEnergized: false,
        };
      
      case 'time-relay':
      case 'on-delay-timer':
        return {
          ...baseData,
          timerMode: 'ON_DELAY',
          timerValue: 5,
          value: 5,
          unit: 's',
          timerRunning: false,
          timerElapsed: 0,
        };
      
      case 'off-delay-timer':
        return {
          ...baseData,
          timerMode: 'OFF_DELAY',
          timerValue: 5,
          value: 5,
          unit: 's',
          timerRunning: false,
          timerElapsed: 0,
        };
      
      case 'star-delta-timer':
        return {
          ...baseData,
          timerMode: 'STAR_DELTA',
          timerValue: 10,
          value: 10,
          unit: 's',
        };
      
      case 'motor':
        return {
          ...baseData,
          motorPower: 3,
          motorCurrent: 7,
          motorSpeed: 1450,
          motorFrequency: 50,
          motorConnection: 'DELTA',
          motorDirection: 'STOPPED',
          startingCurrent: 49, // ~7x FLC
          value: 3,
          unit: 'kW',
        };
      
      case 'vfd':
        return {
          ...baseData,
          ratedCurrent: 16,
          outputFrequency: 50,
          outputVoltage: 400,
          rampUpTime: 5,
          rampDownTime: 5,
          currentLimit: 150,
        };
      
      case 'transformer':
        return {
          ...baseData,
          ratedVoltage: 400,
          value: 230,
          unit: 'V',
        };
      
      case 'lamp':
        return {
          ...baseData,
          value: 230,
          unit: 'V',
        };
      
      case 'emergency-stop':
        return {
          ...baseData,
          isActive: false, // NC, so false means closed/normal
        };
      
      default:
        return baseData;
    }
  };

  const resetSimulation = useCallback(() => {
    setIsSimulating(false);
    setNodes((nds) => nds.map(node => ({
      ...node,
      data: { 
        ...node.data, 
        isPowered: false, 
        isActive: false, 
        isTripped: false, 
        isBlown: false,
        isCoilEnergized: false,
        motorDirection: 'STOPPED' as const,
        thermalStatus: 'COLD' as const,
        thermalMemory: 0,
        timerRunning: false,
        timerElapsed: 0,
        phases: { L1: false, L2: false, L3: false, N: false, PE: false } 
      }
    })));
    setEdges((eds) => eds.map(edge => ({
      ...edge,
      data: { 
        ...edge.data, 
        current: 0, 
        isOverheating: false, 
        voltageDrop: 0,
        temperature: 30
      }
    })));
    timerStates.current = {};
    thermalStates.current = {};
  }, [setNodes, setEdges]);

  // MCB Trip Logic
  const checkMCBTrip = (current: number, ratedCurrent: number, tripCurve: MCBType = 'C'): boolean => {
    const curve = MCB_TRIP_CURVES[tripCurve];
    const multiple = current / ratedCurrent;
    
    // Instantaneous trip (magnetic)
    if (multiple >= curve.instant) {
      return true; // Instant trip at high current
    }
    
    // Thermal trip (inverse time)
    if (multiple >= curve.thermal) {
      // Time to trip decreases with higher current
      // Simplified: trip if overload persists (simulated over iterations)
      return true;
    }
    
    return false;
  };

  // RCD Trip Logic - for future use

  // Thermal Relay Logic (IEC 60947-4-1)
  const updateThermalRelay = (
    thermalState: { temperature: number; memory: number },
    current: number,
    ratedCurrent: number,
    thermalClass: string
  ): { temperature: number; memory: number; shouldTrip: boolean } => {
    const loadRatio = current / ratedCurrent;
    const ambientTemp = 30; // °C
    
    // Class 10: trips in 10s at 7.2x In
    // Class 20: trips in 20s at 7.2x In
    const classMultiplier = thermalClass === '10A' || thermalClass === '10' ? 10 : 
                           thermalClass === '20' ? 20 : 30;
    
    // Heating/cooling time constant
    const timeConstant = classMultiplier / 7.2;
    
    // Calculate temperature rise
    let newTemp = thermalState.temperature;
    let newMemory = thermalState.memory;
    
    if (loadRatio > 1) {
      // Heating up
      const targetTemp = ambientTemp + (loadRatio * loadRatio) * 40; // I²R heating
      newTemp += (targetTemp - newTemp) / timeConstant;
      newMemory = Math.min(100, newMemory + (loadRatio - 1) * 10);
    } else {
      // Cooling down
      newTemp = ambientTemp + (newTemp - ambientTemp) * 0.95;
      newMemory = Math.max(0, newMemory - 2);
    }
    
    // Trip conditions
    const shouldTrip = newTemp > 120 || newMemory >= 100;
    
    return { temperature: newTemp, memory: newMemory, shouldTrip };
  };

  // Fuse Blow Logic
  const checkFuseBlow = (current: number, ratedCurrent: number, fuseType: string): boolean => {
    const multiple = current / ratedCurrent;
    
    // gG (general purpose): blows at 1.6x In in 1 hour, 2.5x In in few seconds
    // aM (motor protection): higher inrush tolerance
    // fast: sensitive to overcurrent
    // slow: tolerates inrush
    
    if (fuseType === 'gG') {
      return multiple > 2.5; // Fast blow at high current
    } else if (fuseType === 'aM') {
      return multiple > 4; // Motor starting tolerant
    } else if (fuseType === 'fast') {
      return multiple > 1.5;
    } else { // slow
      return multiple > 3;
    }
  };

  // Motor Current Calculation
  const calculateMotorCurrent = (
    motorData: ComponentData,
    isPowered: boolean,
    phases: PhaseState
  ): number => {
    if (!isPowered || !phases.L1 || !phases.L2 || !phases.L3) {
      return 0;
    }
    
    const flc = motorData.motorCurrent || MOTOR_FLC_CURRENT[motorData.motorPower || 3] || 7;
    
    // Simplified: assume motor is running at FLC after start
    // In reality, would model acceleration
    return flc;
  };

  // Wire Temperature Calculation
  const calculateWireTemperature = (
    current: number,
    section: number,
    material: string,
    ambientTemp: number
  ): number => {
    const capacity = WIRE_CAPACITY[section] || 25;
    const loadRatio = current / capacity;
    
    // Temperature rise proportional to I²
    const tempRise = loadRatio * loadRatio * 40; // Max ~40°C rise at full capacity
    
    // Material factor (Aluminum runs hotter)
    const materialFactor = material === 'Aluminum' ? 1.15 : 1.0;
    
    return ambientTemp + tempRise * materialFactor;
  };

  // Simulation Loop
  useEffect(() => {
    if (!isSimulating) {
      if (simulationRef.current) clearInterval(simulationRef.current);
      return;
    }

    simulationRef.current = setInterval(() => {
      setNodes((currentNodes) => {
        const nextNodes = currentNodes.map(node => ({
          ...node,
          data: { 
            ...node.data, 
            phases: { L1: false, L2: false, L3: false, N: false, PE: false },
            isPowered: false, 
            errors: [] as ElectricalError[] 
          }
        }));

        const nextEdges = [...edges];
        const newGlobalErrors: ElectricalError[] = [];

        // === PHASE 1: Power Source Initialization ===
        const acSources = nextNodes.filter(n => n.data.type === 'ac-source');
        acSources.forEach(source => {
          source.data.phases = { L1: true, L2: true, L3: true, N: true, PE: true };
          source.data.isPowered = true;
          source.data.threePhase = {
            L1_voltage: 230,
            L2_voltage: 230,
            L3_voltage: 230,
            frequency: 50,
          };
        });

        const mainSwitch = nextNodes.find(n => n.data.type === 'main-switch');
        const isSystemPowered = mainSwitch ? mainSwitch.data.isActive !== false : true;

        if (!isSystemPowered) {
          // System is off, clear all power states
          nextNodes.forEach(node => {
            node.data.phases = { L1: false, L2: false, L3: false, N: false, PE: false };
            node.data.isPowered = false;
            if (node.data.type === 'contactor') {
              node.data.isCoilEnergized = false;
            }
            if (node.data.type === 'motor') {
              node.data.motorDirection = 'STOPPED';
            }
          });
          return nextNodes;
        }

        // === PHASE 2: Power Propagation ===
        let changed = true;
        let iterations = 0;
        const maxIterations = nextEdges.length * 3 + 10;

        while (changed && iterations < maxIterations) {
          changed = false;
          iterations++;

          nextEdges.forEach(edge => {
            const sourceNode = nextNodes.find(n => n.id === edge.source);
            const targetNode = nextNodes.find(n => n.id === edge.target);
            const wireData = edge.data as WireData;

            if (!sourceNode || !targetNode || !wireData) return;

            const wireType = wireData.type;
            let canPassPhase = false;
            let sourcePhases = sourceNode.data.phases || { L1: false, L2: false, L3: false, N: false, PE: false };

            // Determine if device passes power based on type and state
            switch (sourceNode.data.type) {
              case 'ac-source':
              case 'dc-source':
              case 'battery':
              case 'generator':
                canPassPhase = true;
                break;
              
              case 'main-switch':
              case 'selector-switch':
              case 'key-switch':
                canPassPhase = sourceNode.data.isActive !== false;
                break;
              
              case 'no-button':
              case 'limit-switch':
              case 'pressure-switch':
              case 'temperature-switch':
              case 'float-switch':
                canPassPhase = sourceNode.data.isActive === true;
                break;
              
              case 'nc-button':
              case 'emergency-stop':
                // NC contacts pass when NOT active (not pressed)
                canPassPhase = sourceNode.data.isActive !== true;
                break;
              
              case 'mcb':
              case 'mccb':
              case 'rcd':
              case 'rccb':
              case 'rcbo':
              case 'fuse-holder':
                canPassPhase = !sourceNode.data.isTripped && !sourceNode.data.isBlown;
                break;
              
              case 'contactor':
              case 'motor-starter':
                canPassPhase = sourceNode.data.isCoilEnergized === true;
                break;
              
              case 'thermal-relay':
                canPassPhase = sourceNode.data.isTripped !== true;
                break;
              
              case 'no-contact':
                canPassPhase = sourceNode.data.isActive === true;
                break;
              
              case 'nc-contact':
                canPassPhase = sourceNode.data.isActive !== true;
                break;
              
              case 'time-relay':
              case 'on-delay-timer':
              case 'off-delay-timer':
                canPassPhase = sourceNode.data.state === true;
                break;
              
              case 'transformer':
                // Passes if primary is powered
                canPassPhase = sourceNode.data.isPowered === true;
                if (canPassPhase && targetNode) {
                  targetNode.data.threePhase = {
                    L1_voltage: sourceNode.data.value || 230,
                    L2_voltage: sourceNode.data.value || 230,
                    L3_voltage: sourceNode.data.value || 230,
                  };
                }
                break;
              
              default:
                canPassPhase = true; // Pass through for most devices
            }

            // Propagate phase if conditions met
            if (sourcePhases[wireType] && canPassPhase && !targetNode.data.phases?.[wireType]) {
              targetNode.data.phases = { ...targetNode.data.phases!, [wireType]: true };
              targetNode.data.isPowered = targetNode.data.phases.L1 || 
                                          targetNode.data.phases.L2 || 
                                          targetNode.data.phases.L3;
              changed = true;
            }
          });
        }

        // === PHASE 3: Contactor Coil Logic ===
        nextNodes.forEach(node => {
          if (node.data.type === 'contactor' || node.data.type === 'motor-starter') {
            // Check if coil terminals are powered (simplified: check if any phase present at coil)
            const coilPowered = node.data.phases?.L1 || node.data.phases?.N;
            node.data.isCoilEnergized = coilPowered === true;
          }
        });

        // === PHASE 4: Timer Logic ===
        nextNodes.forEach(node => {
          if (['time-relay', 'on-delay-timer', 'off-delay-timer', 'star-delta-timer'].includes(node.data.type)) {
            const timerId = node.id;
            const timerState = timerStates.current[timerId] || { elapsed: 0, active: false };
            const timerValue = node.data.timerValue || node.data.value || 5;
            const inputPowered = node.data.phases?.L1 || node.data.phases?.N;

            if (node.data.timerMode === 'ON_DELAY' || node.data.type === 'on-delay-timer') {
              if (inputPowered && !timerState.active) {
                timerState.active = true;
                timerState.elapsed = 0;
              } else if (!inputPowered) {
                timerState.active = false;
                timerState.elapsed = 0;
                node.data.state = false;
              }

              if (timerState.active) {
                timerState.elapsed += 0.1; // 100ms simulation step
                if (timerState.elapsed >= timerValue) {
                  node.data.state = true;
                }
              }
            } else if (node.data.timerMode === 'OFF_DELAY' || node.data.type === 'off-delay-timer') {
              if (inputPowered) {
                timerState.elapsed = 0;
                node.data.state = true;
              } else if (!timerState.active && timerState.elapsed < timerValue) {
                timerState.active = true;
              }

              if (timerState.active) {
                timerState.elapsed += 0.1;
                if (timerState.elapsed >= timerValue) {
                  node.data.state = false;
                  timerState.active = false;
                } else {
                  node.data.state = true;
                }
              }
            }

            timerStates.current[timerId] = timerState;
            node.data.timerElapsed = timerState.elapsed;
          }
        });

        // === PHASE 5: Current Calculation & Protection ===
        nextEdges.forEach(edge => {
          const wireData = edge.data as WireData;
          const targetNode = nextNodes.find(n => n.id === edge.target);
          
          if (!targetNode) return;

          // Calculate load current based on connected device
          let current = 0;
          
          if (targetNode.data.type === 'motor') {
            current = calculateMotorCurrent(targetNode.data, targetNode.data.isPowered!, targetNode.data.phases!);
          } else if (targetNode.data.type === 'lamp' && targetNode.data.isPowered) {
            current = 0.5; // ~115W lamp
          } else if (targetNode.data.type === 'heater' && targetNode.data.isPowered) {
            current = (targetNode.data.value || 2000) / 230; // P/V
          } else if (targetNode.data.type === 'contactor' && targetNode.data.isCoilEnergized) {
            current = 0.1; // Coil current
          }

          wireData.current = current;

          // Wire temperature calculation
          const ambientTemp = wireData.ambientTemperature || 30;
          const temp = calculateWireTemperature(
            current,
            wireData.section,
            wireData.material,
            ambientTemp
          );
          wireData.temperature = temp;
          wireData.isOverheating = temp > 70; // Warning above 70°C

          // Voltage drop calculation
          const resistivity = wireData.material === 'Copper' ? 0.0175 : 0.028;
          const length = wireData.length || 10;
          wireData.voltageDrop = (current * resistivity * length) / wireData.section;
        });

        // === PHASE 6: Protection Device Tripping ===
        nextNodes.forEach(node => {
          const errors: ElectricalError[] = [];

          // MCB/MCCB Protection
          if (['mcb', 'mccb'].includes(node.data.type)) {
            const ratedCurrent = node.data.ratedCurrent || node.data.value || 16;
            const tripCurve = node.data.tripCurve || 'C';
            
            // Get total downstream current
            const downstreamEdges = nextEdges.filter(e => e.source === node.id);
            const totalCurrent = downstreamEdges.reduce((sum, e) => sum + (e.data?.current || 0), 0);

            if (checkMCBTrip(totalCurrent, ratedCurrent, tripCurve)) {
              node.data.isTripped = true;
              errors.push({
                type: 'OVERLOAD',
                message: `MCB Trip: ${totalCurrent.toFixed(1)}A > ${ratedCurrent}A (${tripCurve}-curve)`,
                severity: 'CRITICAL',
                component: node.data.label,
                timestamp: Date.now(),
              });
            }
          }

          // RCD/RCBO Protection
          if (['rcd', 'rccb', 'rcbo'].includes(node.data.type)) {
            const sensitivity = node.data.sensitivity || 30; // mA
            
            // Simulate leakage detection (difference between L and N current)
            // In real simulation, would calculate actual differential
            const hasLeakage = node.data.phases?.PE === true; // Simplified: PE powered = leakage
            
            if (hasLeakage) {
              node.data.isTripped = true;
              errors.push({
                type: 'LEAKAGE',
                message: `RCD Trip: Earth leakage detected (>${sensitivity}mA)`,
                severity: 'CRITICAL',
                component: node.data.label,
                timestamp: Date.now(),
              });
            }
          }

          // Fuse Protection
          if (node.data.type === 'fuse-holder') {
            const ratedCurrent = node.data.fuseRatedCurrent || node.data.value || 16;
            const fuseType = node.data.fuseType || 'gG';
            
            const downstreamEdges = nextEdges.filter(e => e.source === node.id);
            const totalCurrent = downstreamEdges.reduce((sum, e) => sum + (e.data?.current || 0), 0);

            if (checkFuseBlow(totalCurrent, ratedCurrent, fuseType)) {
              node.data.isBlown = true;
              node.data.isTripped = true;
              errors.push({
                type: 'SHORT_CIRCUIT',
                message: `Fuse Blown: ${totalCurrent.toFixed(1)}A exceeded ${fuseType}${ratedCurrent}A`,
                severity: 'CRITICAL',
                component: node.data.label,
                timestamp: Date.now(),
              });
            }
          }

          // Thermal Relay Protection
          if (node.data.type === 'thermal-relay') {
            const thermalId = node.id;
            const thermalState = thermalStates.current[thermalId] || { temperature: 30, memory: 0 };
            const ratedCurrent = node.data.ratedCurrent || node.data.value || 16;
            const thermalClass = node.data.thermalClass || '10';

            const downstreamEdges = nextEdges.filter(e => e.source === node.id);
            const motorCurrent = downstreamEdges.reduce((sum, e) => sum + (e.data?.current || 0), 0);

            const thermalResult = updateThermalRelay(thermalState, motorCurrent, ratedCurrent, thermalClass);
            thermalStates.current[thermalId] = { 
              temperature: thermalResult.temperature, 
              memory: thermalResult.memory 
            };

            node.data.thermalStatus = thermalResult.temperature > 80 ? 'HOT' :
                                      thermalResult.temperature > 50 ? 'WARM' : 'COLD';
            node.data.thermalMemory = thermalResult.memory;

            if (thermalResult.shouldTrip) {
              node.data.isTripped = true;
              errors.push({
                type: 'OVERLOAD',
                message: `Thermal Trip: Motor overload (${thermalResult.temperature.toFixed(0)}°C)`,
                severity: 'CRITICAL',
                component: node.data.label,
                timestamp: Date.now(),
              });
            }
          }

          // Motor Protection
          if (node.data.type === 'motor') {
            const phases = node.data.phases!;
            
            // Check for phase loss
            const phaseCount = [phases.L1, phases.L2, phases.L3].filter(p => p).length;
            if (phaseCount === 2 && node.data.isPowered) {
              errors.push({
                type: 'PHASE_LOSS',
                message: 'Single-phasing detected! Motor damage risk.',
                severity: 'CRITICAL',
                component: node.data.label,
                timestamp: Date.now(),
              });
            }

            // Set motor direction based on power
            if (phaseCount === 3 && node.data.isPowered) {
              node.data.motorDirection = node.data.motorDirection === 'STOPPED' ? 'CW' : node.data.motorDirection;
            } else {
              node.data.motorDirection = 'STOPPED';
            }
          }

          // Update errors
          if (errors.length > 0) {
            node.data.errors = errors;
            newGlobalErrors.push(...errors);
          }
        });

        // === PHASE 7: Measurement Updates ===
        nextNodes.forEach(node => {
          if (['voltmeter', 'ammeter', 'power-meter', 'frequency-meter', 'energy-meter'].includes(node.data.type)) {
            const phases = node.data.phases!;
            
            if (node.data.type === 'voltmeter' && (phases.L1 || phases.L2 || phases.L3)) {
              node.data.measuredVoltage = 230;
              node.data.value = 230;
            }
            
            if (node.data.type === 'ammeter') {
              const connectedEdge = nextEdges.find(e => e.target === node.id);
              node.data.measuredCurrent = connectedEdge?.data?.current || 0;
              node.data.value = node.data.measuredCurrent;
            }
          }
        });

        // Run electrical installation validation
        const installationErrors = validateElectricalInstallation(nextNodes, nextEdges);
        const allErrors = [...newGlobalErrors, ...installationErrors];
        
        setGlobalErrors(allErrors);
        return nextNodes;
      });
    }, 100); // 100ms simulation step

    return () => {
      if (simulationRef.current) clearInterval(simulationRef.current);
    };
  }, [isSimulating, edges]);

  return {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onDrop,
    isSimulating,
    setIsSimulating,
    updateNodeData,
    updateEdgeData,
    deleteNode,
    deleteEdge,
    resetSimulation,
    isMainSwitchOn,
    setIsMainSwitchOn,
    globalErrors
  };
};
