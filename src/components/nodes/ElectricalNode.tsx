import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import {
  Power,
  Zap,
  ToggleRight,
  ToggleLeft,
  Lightbulb,
  Clock,
  ShieldAlert,
  RotateCw,
  Activity,
  Battery,
  Gauge,
  Thermometer,
  Droplet,
  Wind,
  Flame,
  Waves,
  Timer,
  Radio,
  Bell,
  CircleDot,
  Split,
  Box,
  Cable,
  CircleOff,
  KeyRound,
  Lock,
  Server,
  Waves as WaveForm,
  AlertTriangle,
  XCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';

const iconMap: Record<string, React.ComponentType<any>> = {
  // Power Sources
  'ac-source': Power,
  'dc-source': Power,
  'battery': Battery,
  'generator': Zap,
  'transformer': Split,
  
  // Protection
  'main-switch': Power,
  'mcb': ShieldAlert,
  'mccb': ShieldAlert,
  'rcd': ShieldAlert,
  'rcbo': ShieldAlert,
  'rccb': ShieldAlert,
  'fuse-holder': ShieldAlert,
  'surge-arrester': Zap,
  'thermal-relay': Thermometer,
  
  // Switching
  'contactor': Zap,
  'motor-starter': RotateCw,
  'soft-starter': Gauge,
  'vfd': WaveForm,
  
  // Control
  'no-button': ToggleRight,
  'nc-button': ToggleLeft,
  'emergency-stop': CircleOff,
  'selector-switch': CircleDot,
  'key-switch': KeyRound,
  'limit-switch': Lock,
  'pressure-switch': Gauge,
  'temperature-switch': Thermometer,
  'float-switch': Waves,
  'no-contact': ToggleRight,
  'nc-contact': ToggleLeft,
  'coil': Cable,
  
  // Timing
  'time-relay': Clock,
  'on-delay-timer': Timer,
  'off-delay-timer': Timer,
  'star-delta-timer': Split,
  'counter': Clock,
  'plc': Server,
  
  // Monitoring
  'lamp': Lightbulb,
  'buzzer': Bell,
  'siren': Radio,
  'voltmeter': Activity,
  'ammeter': Activity,
  'frequency-meter': WaveForm,
  'power-meter': Zap,
  'energy-meter': Clock,
  
  // Output Devices
  'motor': RotateCw,
  'servo-motor': RotateCw,
  'stepper-motor': RotateCw,
  'solenoid': Cable,
  'valve': Droplet,
  'pump': Waves,
  'fan': Wind,
  'heater': Flame,
  'capacitor': Box,
  
  // Distribution
  'terminal': Cable,
  'ground': CircleDot,
  'neutral-bar': Cable,
  'phase-bar': Cable,
};

const ElectricalNode = ({ data, selected }: NodeProps<any>) => {
  const Icon = iconMap[data.type] || Zap;
  const isPowered = data.isPowered;
  const isTripped = data.isTripped;
  const isBlown = data.isBlown;
  const isCoilEnergized = data.isCoilEnergized;
  const errors = data.errors || [];
  const thermalStatus = data.thermalStatus;
  const motorDirection = data.motorDirection;
  const state = data.state;

  // Determine if component is in a "good" powered state
  const isWorking = isPowered && !isTripped && !isBlown && !errors.length;
  
  // Motor rotation animation
  const isMotorRotating = data.type === 'motor' && motorDirection !== 'STOPPED';
  
  // Flashing for timers
  const isTimerActive = ['time-relay', 'on-delay-timer', 'off-delay-timer'].includes(data.type) && state;

  // Get status color
  const getStatusColor = () => {
    if (isTripped || isBlown) return 'text-red-500 border-red-600 bg-red-950/20';
    if (errors.length > 0) return 'text-orange-500 border-orange-600 bg-orange-950/20';
    if (isWorking) return 'text-green-500 border-green-600 bg-green-950/20';
    if (isCoilEnergized) return 'text-blue-500 border-blue-600 bg-blue-950/20';
    return 'text-industrial-400 border-industrial-700 bg-industrial-900';
  };

  const statusColor = getStatusColor();

  return (
    <div
      className={cn(
        'group relative min-w-[160px] rounded-lg border-[3px] bg-industrial-900 p-4 transition-all duration-300',
        'shadow-[inset_0_2px_4px_rgba(255,255,255,0.05),0_10px_15px_-3px_rgba(0,0,0,0.3)]',
        selected && 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.4)]',
        isTripped && 'border-red-600 animate-pulse shadow-[0_0_20px_rgba(220,38,38,0.3)]',
        isBlown && 'border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.3)]',
        isPowered && !isTripped && 'border-yellow-500/60 shadow-[0_0_15px_rgba(234,179,8,0.25)]',
        errors.length > 0 && 'border-orange-500'
      )}
    >
      {/* Cable Entry/Exit Points */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex gap-2">
        <div className="w-4 h-3 bg-industrial-800 border-2 border-industrial-700 rounded-t-sm shadow-md" />
      </div>
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        <div className="w-4 h-3 bg-industrial-800 border-2 border-industrial-700 rounded-b-sm shadow-md" />
      </div>

      {/* Status LED Indicator */}
      <div className={cn(
        'absolute top-2 right-2 h-2.5 w-2.5 rounded-full border border-black/50 transition-all',
        isTripped || isBlown ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse' :
        errors.length > 0 ? 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]' :
        isPowered ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]' :
        'bg-industrial-800'
      )} />

      {/* Error/Warning Popup */}
      {errors.length > 0 && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-50 whitespace-nowrap rounded-lg bg-gradient-to-r from-orange-600 to-red-600 px-4 py-2 text-[10px] font-bold text-white shadow-xl animate-bounce">
          <div className="flex items-center gap-2">
            <AlertTriangle size={12} />
            {errors[0].message}
          </div>
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 bg-gradient-to-r from-orange-600 to-red-600" />
        </div>
      )}

      {/* Trip/Blown Indicator */}
      {(isTripped || isBlown) && (
        <div className="absolute -top-12 right-2 z-50 flex items-center gap-1 rounded-md bg-red-600 px-2 py-1 text-[9px] font-bold text-white shadow-lg">
          <XCircle size={10} />
          {isBlown ? 'BLOWN' : 'TRIPPED'}
        </div>
      )}

      <div className="flex flex-col items-center gap-3">
        {/* Main Icon Container */}
        <div className={cn(
          'relative flex h-16 w-16 items-center justify-center rounded-xl border-2 transition-all duration-300',
          'shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]',
          statusColor,
          isMotorRotating && 'animate-spin duration-[2000ms]',
          isTimerActive && 'animate-pulse'
        )}>
          {/* Internal reflection/glass effect */}
          <div className="absolute inset-0.5 rounded-[10px] bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
          
          {/* Powered glow effect */}
          {isPowered && !isTripped && !isBlown && (
            <div className="absolute inset-0 rounded-xl bg-yellow-500/10 blur-md" />
          )}

          <Icon size={36} strokeWidth={1.25} className="relative z-10" />

          {/* Additional status badges */}
          {data.type === 'motor' && isMotorRotating && (
            <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 border-2 border-industrial-900">
              <RotateCw size={10} className="animate-spin" />
            </div>
          )}

          {data.type === 'contactor' && isCoilEnergized && (
            <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 border-2 border-industrial-900">
              <Zap size={10} />
            </div>
          )}

          {data.type === 'thermal-relay' && thermalStatus === 'HOT' && (
            <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 border-2 border-industrial-900">
              <Thermometer size={10} />
            </div>
          )}
        </div>

        {/* Label and Info */}
        <div className="text-center w-full space-y-1">
          {/* Component Type */}
          <p className="text-[9px] font-black uppercase tracking-[0.15em] text-industrial-500 leading-tight">
            {data.type.replace(/-/g, ' ')}
          </p>
          
          {/* Component Label */}
          <p className="text-[11px] font-bold text-industrial-100 line-clamp-2 min-h-[28px]">
            {data.label}
          </p>

          {/* Primary Value Display */}
          {data.value !== undefined && (
            <div className="flex items-center justify-center gap-1 rounded bg-industrial-950/70 py-1 px-2.5 border border-industrial-800 shadow-inner">
              {data.type.includes('meter') ? (
                <>
                  <span className="text-[11px] font-mono font-bold text-cyan-400">
                    {data.type === 'voltmeter' ? (data.measuredVoltage || data.value)?.toFixed(1) :
                     data.type === 'ammeter' ? (data.measuredCurrent || data.value)?.toFixed(2) :
                     data.type === 'frequency-meter' ? (data.measuredFrequency || data.value)?.toFixed(1) :
                     data.value}
                  </span>
                  <span className="text-[8px] font-black text-industrial-500 uppercase">
                    {data.unit || (data.type === 'voltmeter' ? 'V' : data.type === 'ammeter' ? 'A' : 'Hz')}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[11px] font-mono font-bold text-blue-400">
                    {data.value}
                  </span>
                  <span className="text-[8px] font-black text-industrial-500 uppercase">
                    {data.unit || 's'}
                  </span>
                </>
              )}
            </div>
          )}

          {/* Secondary Value (e.g., sensitivity for RCD) */}
          {data.value2 !== undefined && (
            <div className="flex items-center justify-center gap-1 rounded bg-industrial-950/50 py-0.5 px-2 border border-industrial-800">
              <span className="text-[9px] font-mono font-bold text-purple-400">
                {data.value2}
              </span>
              <span className="text-[7px] font-black text-industrial-600 uppercase">
                {data.unit2 || ''}
              </span>
            </div>
          )}

          {/* Status Indicators */}
          <div className="flex flex-wrap justify-center gap-1">
            {isTripped && (
              <span className="rounded bg-red-600/20 px-1.5 py-0.5 text-[8px] font-black text-red-500 uppercase border border-red-600/30">
                TRIPPED
              </span>
            )}
            {isBlown && (
              <span className="rounded bg-red-600/20 px-1.5 py-0.5 text-[8px] font-black text-red-500 uppercase border border-red-600/30">
                BLOWN
              </span>
            )}
            {thermalStatus === 'HOT' && (
              <span className="rounded bg-orange-600/20 px-1.5 py-0.5 text-[8px] font-black text-orange-500 uppercase border border-orange-600/30">
                HOT
              </span>
            )}
            {motorDirection === 'CW' && (
              <span className="rounded bg-green-600/20 px-1.5 py-0.5 text-[8px] font-black text-green-500 uppercase border border-green-600/30">
                RUN
              </span>
            )}
            {isCoilEnergized && (
              <span className="rounded bg-blue-600/20 px-1.5 py-0.5 text-[8px] font-black text-blue-500 uppercase border border-blue-600/30">
                ON
              </span>
            )}
          </div>

          {/* Timer Progress Bar */}
          {['time-relay', 'on-delay-timer', 'off-delay-timer'].includes(data.type) && data.timerValue && (
            <div className="w-full mt-1">
              <div className="flex justify-between text-[7px] text-industrial-500 mb-0.5">
                <span>{data.timerElapsed?.toFixed(1)}s</span>
                <span>{data.timerValue}s</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-industrial-800 overflow-hidden">
                <div 
                  className={cn(
                    'h-full rounded-full transition-all duration-100',
                    state ? 'bg-green-500' : 'bg-blue-500'
                  )}
                  style={{ width: `${Math.min(100, ((data.timerElapsed || 0) / data.timerValue) * 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* Thermal Memory Bar */}
          {data.type === 'thermal-relay' && data.thermalMemory !== undefined && (
            <div className="w-full mt-1">
              <div className="flex justify-between text-[7px] text-industrial-500 mb-0.5">
                <span>Thermal Memory</span>
                <span>{data.thermalMemory.toFixed(0)}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-industrial-800 overflow-hidden">
                <div 
                  className={cn(
                    'h-full rounded-full transition-all',
                    data.thermalMemory > 80 ? 'bg-red-500' :
                    data.thermalMemory > 50 ? 'bg-orange-500' :
                    'bg-green-500'
                  )}
                  style={{ width: `${data.thermalMemory}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Connection Handles */}
      <Handle
        type="target"
        position={Position.Top}
        className="!h-3 !w-3 !bg-industrial-700 hover:!bg-industrial-400 !border-2 !border-industrial-900"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!h-3 !w-3 !bg-industrial-700 hover:!bg-industrial-400 !border-2 !border-industrial-900"
      />

      {/* Special Handles for Contactors/Relays */}
      {(data.type === 'contactor' || data.type === 'motor-starter') && (
        <>
          <Handle
            type="target"
            position={Position.Left}
            id="coil-a1"
            className="!h-2.5 !w-2.5 !bg-blue-700 hover:!bg-blue-500 !top-[35%] !border-2 !border-industrial-900"
            title="Coil A1"
          />
          <Handle
            type="target"
            position={Position.Left}
            id="coil-a2"
            className="!h-2.5 !w-2.5 !bg-blue-700 hover:!bg-blue-500 !top-[65%] !border-2 !border-industrial-900"
            title="Coil A2"
          />
          <Handle
            type="source"
            position={Position.Right}
            id="aux-no"
            className="!h-2 !w-2 !bg-green-700 hover:!bg-green-500 !top-[30%] !border-2 !border-industrial-900"
            title="Aux NO"
          />
          <Handle
            type="source"
            position={Position.Right}
            id="aux-nc"
            className="!h-2 !w-2 !bg-red-700 hover:!bg-red-500 !top-[50%] !border-2 !border-industrial-900"
            title="Aux NC"
          />
        </>
      )}

      {/* Special Handles for 3-Phase Devices */}
      {(data.type === 'mcb' || data.type === 'mccb' || data.type === 'contactor' || data.type === 'thermal-relay') && (
        <>
          <Handle
            type="target"
            position={Position.Top}
            id="L1-in"
            className="!h-2.5 !w-2.5 !bg-yellow-600 hover:!bg-yellow-400 !-left-1 !top-[20%] !border-2 !border-industrial-900"
            title="L1 In"
          />
          <Handle
            type="target"
            position={Position.Top}
            id="L2-in"
            className="!h-2.5 !w-2.5 !bg-yellow-600 hover:!bg-yellow-400 !-left-1 !top-[50%] !border-2 !border-industrial-900"
            title="L2 In"
          />
          <Handle
            type="target"
            position={Position.Top}
            id="L3-in"
            className="!h-2.5 !w-2.5 !bg-yellow-600 hover:!bg-yellow-400 !-left-1 !top-[80%] !border-2 !border-industrial-900"
            title="L3 In"
          />
          <Handle
            type="source"
            position={Position.Bottom}
            id="L1-out"
            className="!h-2.5 !w-2.5 !bg-yellow-600 hover:!bg-yellow-400 !-right-1 !top-[20%] !border-2 !border-industrial-900"
            title="L1 Out"
          />
          <Handle
            type="source"
            position={Position.Bottom}
            id="L2-out"
            className="!h-2.5 !w-2.5 !bg-yellow-600 hover:!bg-yellow-400 !-right-1 !top-[50%] !border-2 !border-industrial-900"
            title="L2 Out"
          />
          <Handle
            type="source"
            position={Position.Bottom}
            id="L3-out"
            className="!h-2.5 !w-2.5 !bg-yellow-600 hover:!bg-yellow-400 !-right-1 !top-[80%] !border-2 !border-industrial-900"
            title="L3 Out"
          />
        </>
      )}
    </div>
  );
};

export default memo(ElectricalNode);
