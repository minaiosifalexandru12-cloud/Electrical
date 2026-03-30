import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { cn } from '../../lib/utils';
import { RotateCw } from 'lucide-react';

const MotorComponent = ({ data, selected }: NodeProps<any>) => {
  const isPowered = data.isPowered;
  const phases = data.phases;
  const hasAllPhases = phases?.L1 && phases?.L2 && phases?.L3;
  const isRunning = isPowered && hasAllPhases;
  const motorDirection = data.motorDirection || 'STOPPED';

  return (
    <div
      className={cn(
        'group relative w-[220px] rounded-xl border-2 transition-all duration-300',
        selected && 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]',
        isRunning
          ? 'border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.3)]'
          : 'border-gray-600'
      )}
    >
      {/* Motor Housing */}
      <div
        className="p-5"
        style={{
          background: 'linear-gradient(180deg, #4a5568 0%, #2d3748 50%, #1a202c 100%)',
          borderRadius: '12px',
        }}
      >
        {/* Top Section - Terminal Box */}
        <div
          className="mb-4 p-3 rounded-lg"
          style={{
            background: 'linear-gradient(180deg, #3d4a5c 0%, #2a3544 100%)',
            boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.3)'
          }}
        >
          <div className="text-[8px] text-gray-400 mb-2 uppercase tracking-wider text-center">
            Terminal Box
          </div>
          <div className="flex justify-center gap-4">
            {['L1', 'L2', 'L3'].map((phase) => (
              <div key={phase} className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    'w-4 h-4 rounded-full border-2 transition-all duration-300',
                    phases?.[phase as 'L1' | 'L2' | 'L3']
                      ? 'border-yellow-400 bg-yellow-500/20 shadow-[0_0_8px_rgba(234,179,8,0.5)]'
                      : 'border-gray-600 bg-gray-700'
                  )}
                />
                <span className="text-[7px] font-bold text-gray-400">{phase}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Motor Body */}
        <div className="relative mb-4">
          {/* Motor Housing Outline */}
          <div
            className="h-24 rounded-xl relative overflow-hidden"
            style={{
              background: 'linear-gradient(180deg, #5a6675 0%, #3d4a5c 50%, #2a3544 100%)',
              boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.4), 0 4px 12px rgba(0,0,0,0.3)'
            }}
          >
            {/* Cooling Fins */}
            <div className="absolute inset-0 flex flex-col justify-between py-2 px-3">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="h-1 rounded bg-gray-700/50"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, #4a5568 20%, #4a5568 80%, transparent 100%)'
                  }}
                />
              ))}
            </div>

            {/* Rotor (Animated) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className={cn(
                  'w-16 h-16 rounded-full transition-all duration-500',
                  isRunning ? 'scale-110' : 'scale-100'
                )}
                style={{
                  background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 50%, #374151 100%)',
                  boxShadow: isRunning 
                    ? '0 0 20px rgba(34,197,94,0.3), inset 0 2px 4px rgba(255,255,255,0.1)'
                    : '0 2px 8px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.1)',
                  animation: isRunning ? 'spin 0.5s linear infinite' : 'none',
                }}
              >
                {/* Rotor Details */}
                <div className="absolute inset-2 rounded-full border-2 border-dashed border-gray-500/50" />
                <div className="absolute inset-4 rounded-full bg-gray-600/30" />
                
                {/* Center Shaft */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-gray-400 shadow-inner" />
                </div>

                {/* Rotation Direction Indicator */}
                {isRunning && (
                  <div className="absolute -inset-2">
                    <RotateCw 
                      size={56} 
                      className="text-green-500/20 animate-spin"
                      style={{ animationDuration: '2s' }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Status Indicator Ring */}
            <div className="absolute inset-0 rounded-xl border-4 border-transparent">
              {isRunning && (
                <div
                  className="absolute inset-0 rounded-xl border-4 border-green-500/30 animate-pulse"
                />
              )}
            </div>
          </div>

          {/* Motor Shaft (Front) */}
          <div className="absolute -right-3 top-1/2 -translate-y-1/2">
            <div
              className="w-4 h-12 rounded-r-lg"
              style={{
                background: 'linear-gradient(180deg, #9ca3af 0%, #6b7280 50%, #4b5563 100%)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
              }}
            >
              {/* Shaft Keyway */}
              <div className="w-full h-full flex items-center justify-center">
                <div
                  className={cn(
                    'w-1 h-6 rounded transition-all duration-300',
                    isRunning ? 'bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.8)]' : 'bg-gray-600'
                  )}
                  style={{
                    animation: isRunning ? 'shaftPulse 0.25s linear infinite' : 'none'
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Motor Information Plate */}
        <div
          className="mb-3 p-2 rounded"
          style={{
            background: 'linear-gradient(180deg, #fbbf24 0%, #d97706 100%)',
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.2)'
          }}
        >
          <div className="text-[7px] font-bold text-gray-900 mb-1 uppercase tracking-wider text-center">
            Motor Data
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
            <div className="flex justify-between">
              <span className="text-[7px] text-gray-800">P:</span>
              <span className="text-[7px] font-bold text-gray-900">{data.motorPower || 3} kW</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[7px] text-gray-800">I:</span>
              <span className="text-[7px] font-bold text-gray-900">{data.motorCurrent || 7} A</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[7px] text-gray-800">n:</span>
              <span className="text-[7px] font-bold text-gray-900">{data.motorSpeed || 1450}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[7px] text-gray-800">f:</span>
              <span className="text-[7px] font-bold text-gray-900">50 Hz</span>
            </div>
          </div>
        </div>

        {/* Status Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Power LED */}
            <div className="flex flex-col items-center gap-0.5">
              <div
                className={cn(
                  'h-2.5 w-2.5 rounded-full border-2 transition-all duration-300',
                  isRunning
                    ? 'border-green-400 bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]'
                    : 'border-gray-600 bg-gray-700'
                )}
              />
              <span className="text-[6px] text-gray-500">RUN</span>
            </div>

            {/* Phase Indicators */}
            <div className="flex gap-1">
              {['L1', 'L2', 'L3'].map((phase) => (
                <div
                  key={phase}
                  className={cn(
                    'h-1.5 w-1.5 rounded-full transition-all duration-300',
                    phases?.[phase as 'L1' | 'L2' | 'L3']
                      ? 'bg-yellow-500 shadow-[0_0_4px_rgba(234,179,8,0.6)]'
                      : 'bg-gray-700'
                  )}
                />
              ))}
            </div>
          </div>

          {/* Direction Indicator */}
          <div className="flex items-center gap-1.5">
            <div className="text-[7px] text-gray-500 uppercase">Dir:</div>
            <div
              className={cn(
                'px-2 py-0.5 rounded text-[7px] font-bold uppercase transition-all',
                motorDirection === 'CW' 
                  ? 'bg-green-500/20 text-green-400'
                  : motorDirection === 'CCW'
                    ? 'bg-blue-500/20 text-blue-400'
                    : 'bg-gray-700 text-gray-500'
              )}
            >
              {motorDirection}
            </div>
          </div>
        </div>
      </div>

      {/* Connection Handles - Power */}
      {['L1', 'L2', 'L3'].map((phase, i) => (
        <Handle
          key={phase}
          type="target"
          position={Position.Top}
          id={phase}
          className="!h-3 !w-3 !bg-yellow-600 hover:!bg-yellow-500 !border-2 !border-yellow-400"
          style={{ left: `${25 + (i * 25)}%`, top: '-6px' }}
        />
      ))}

      {/* Connection Handles - Control */}
      <Handle
        type="target"
        position={Position.Left}
        id="control-1"
        className="!h-2 !w-2 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-blue-400"
        style={{ top: '30%' }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="control-2"
        className="!h-2 !w-2 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-blue-400"
        style={{ top: '50%' }}
      />

      {/* CSS Animations */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes shaftPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default memo(MotorComponent);
