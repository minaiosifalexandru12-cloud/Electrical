import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from '../../lib/utils';
import { RotateCw } from 'lucide-react';

interface MotorComponentProps {
  data: any;
  selected?: boolean;
  id: string;
  isHighlighted?: boolean;
}

const MotorComponent = ({ data, selected, isHighlighted }: MotorComponentProps) => {
  const isPowered = data.isPowered;
  const phases = data.phases;
  const hasAllPhases = phases?.L1 && phases?.L2 && phases?.L3;
  const isRunning = isPowered && hasAllPhases;
  const motorDirection = data.motorDirection || 'STOPPED';
  const motorPower = data.motorPower || 3;
  const motorCurrent = data.motorCurrent || 7;
  const motorSpeed = data.motorSpeed || 1450;

  return (
    <div
      className={cn(
        'group relative w-[240px] transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2 ring-offset-bg-primary',
        isRunning && 'shadow-[0_0_25px_rgba(34,197,94,0.3)]',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 ring-offset-bg-primary animate-pulse shadow-[0_0_30px_rgba(249,115,22,0.6)]'
      )}
    >
      {/* Main Motor Housing */}
      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #4a5a6a 0%, #3a4a5a 40%, #2a3a4a 60%, #3a4a5a 80%, #4a5a6a 100%)',
          boxShadow: `
            0 12px 32px rgba(0,0,0,0.4),
            0 4px 12px rgba(0,0,0,0.3),
            inset 0 2px 4px rgba(255,255,255,0.15),
            inset 0 -2px 4px rgba(0,0,0,0.2)
          `,
          border: '2px solid #5a6a7a'
        }}
      >
        {/* Top Terminal Box */}
        <div 
          className="mx-4 mt-4 mb-3 p-3 rounded-lg"
          style={{
            background: 'linear-gradient(180deg, #3d4a5c 0%, #2a3544 100%)',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.4), 0 2px 4px rgba(0,0,0,0.3)',
            border: '1px solid #4a5a6a'
          }}
        >
          <div className="text-[9px] text-gray-300 mb-3 uppercase tracking-wider text-center font-semibold">
            Terminal Box
          </div>
          <div className="flex justify-center gap-5">
            {['L1', 'L2', 'L3'].map((phase) => (
              <div key={phase} className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    'w-6 h-6 rounded-full border-3 transition-all duration-300',
                    phases?.[phase as 'L1' | 'L2' | 'L3']
                      ? 'border-yellow-400 bg-yellow-500/30 shadow-[0_0_12px_rgba(234,179,8,0.6)]'
                      : 'border-gray-600 bg-gray-700'
                  )}
                  style={{
                    boxShadow: phases?.[phase as 'L1' | 'L2' | 'L3'] ? 'inset 0 2px 4px rgba(0,0,0,0.5), 0 0 8px rgba(234,179,8,0.4)' : undefined
                  }}
                >
                  {/* Terminal Screw */}
                  <div className="w-full h-full flex items-center justify-center">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{
                        background: 'linear-gradient(135deg, #506070 0%, #304050 100%)',
                        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.6)'
                      }}
                    >
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-3 h-0.5 bg-gray-900 rounded-full transform rotate-45" />
                      </div>
                    </div>
                  </div>
                </div>
                <span className={cn(
                  'text-[8px] font-bold',
                  phases?.[phase as 'L1' | 'L2' | 'L3'] ? 'text-yellow-400' : 'text-gray-500'
                )}>
                  {phase}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Motor Body with Cooling Fins */}
        <div className="px-4 pb-4">
          <div 
            className="h-32 rounded-xl relative overflow-hidden"
            style={{
              background: 'linear-gradient(180deg, #5a6a7a 0%, #4a5a6a 50%, #3a4a5a 100%)',
              boxShadow: `
                inset 0 4px 12px rgba(0,0,0,0.5),
                0 4px 12px rgba(0,0,0,0.4),
                inset 0 0 0 2px rgba(255,255,255,0.1)
              `
            }}
          >
            {/* Cooling Fins */}
            <div className="absolute inset-0 flex flex-col justify-between py-3 px-4">
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className="h-1.5 rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, #3a4a5a 20%, #3a4a5a 80%, transparent 100%)',
                    boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.4)'
                  }}
                />
              ))}
            </div>

            {/* Rotor (Animated) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className={cn(
                  'w-20 h-20 rounded-full transition-all duration-500',
                  isRunning ? 'scale-110' : 'scale-100'
                )}
                style={{
                  background: 'linear-gradient(135deg, #7a8a9a 0%, #5a6a7a 50%, #4a5a6a 100%)',
                  boxShadow: isRunning 
                    ? '0 0 25px rgba(34,197,94,0.4), inset 0 2px 4px rgba(255,255,255,0.2)'
                    : '0 4px 12px rgba(0,0,0,0.5), inset 0 2px 4px rgba(255,255,255,0.1)',
                  animation: isRunning ? 'spin 0.5s linear infinite' : 'none'
                }}
              >
                {/* Rotor Details */}
                <div className="absolute inset-1 rounded-full border-2 border-dashed border-gray-500/50" />
                <div className="absolute inset-3 rounded-full bg-gray-600/30" />
                
                {/* Center Shaft */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    className="w-6 h-6 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, #9a9a9a 0%, #6a6a6a 100%)',
                      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.4)'
                    }}
                  >
                    {/* Shaft Keyway */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div 
                        className={cn(
                          'w-1.5 h-4 rounded transition-all duration-300',
                          isRunning ? 'bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.8)]' : 'bg-gray-700'
                        )}
                      />
                    </div>
                  </div>
                </div>

                {/* Rotation Direction Indicator */}
                {isRunning && (
                  <div className="absolute -inset-3">
                    <RotateCw 
                      size={72} 
                      className="text-green-500/30"
                      style={{ animation: 'spin 2s linear infinite' }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Status Indicator Ring */}
            <div className="absolute inset-0 rounded-xl border-4 border-transparent">
              {isRunning && (
                <div className="absolute inset-0 rounded-xl border-4 border-green-500/30 animate-pulse" />
              )}
            </div>

            {/* Motor Shaft (Front) */}
            <div className="absolute -right-4 top-1/2 -translate-y-1/2">
              <div 
                className="w-5 h-14 rounded-r-xl"
                style={{
                  background: 'linear-gradient(180deg, #a0a0a0 0%, #707070 50%, #505050 100%)',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.4)'
                }}
              >
                {/* Shaft Keyway Visible */}
                <div className="w-full h-full flex items-center justify-center">
                  <div 
                    className={cn(
                      'w-2 h-8 rounded transition-all duration-300',
                      isRunning 
                        ? 'bg-green-400 shadow-[0_0_12px_rgba(34,197,94,0.8)] animate-pulse' 
                        : 'bg-gray-600'
                    )}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Motor Nameplate */}
          <div 
            className="mt-3 p-3 rounded-lg"
            style={{
              background: 'linear-gradient(180deg, #fbbf24 0%, #f59e0b 100%)',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2), 0 1px 2px rgba(255,255,255,0.3)',
              border: '1px solid #b45309'
            }}
          >
            <div className="text-[9px] font-black text-gray-900 mb-2 uppercase tracking-wider text-center">
              Motor Data
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              <div className="flex justify-between">
                <span className="text-[8px] text-gray-800 font-semibold">P:</span>
                <span className="text-[8px] font-bold text-gray-900">{motorPower} kW</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[8px] text-gray-800 font-semibold">I:</span>
                <span className="text-[8px] font-bold text-gray-900">{motorCurrent} A</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[8px] text-gray-800 font-semibold">n:</span>
                <span className="text-[8px] font-bold text-gray-900">{motorSpeed}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[8px] text-gray-800 font-semibold">f:</span>
                <span className="text-[8px] font-bold text-gray-900">50 Hz</span>
              </div>
            </div>
          </div>

          {/* Status Section */}
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Power LED */}
              <div className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    'h-3.5 w-3.5 rounded-full border-3 transition-all duration-300',
                    isRunning
                      ? 'border-green-400 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]'
                      : 'border-gray-600 bg-gray-700'
                  )}
                />
                <span className="text-[6px] text-gray-400 font-semibold">RUN</span>
              </div>

              {/* Phase Indicators */}
              <div className="flex gap-1.5">
                {['L1', 'L2', 'L3'].map((phase) => (
                  <div
                    key={phase}
                    className={cn(
                      'h-2.5 w-2.5 rounded-full transition-all duration-300',
                      phases?.[phase as 'L1' | 'L2' | 'L3']
                        ? 'bg-yellow-500 shadow-[0_0_6px_rgba(234,179,8,0.6)]'
                        : 'bg-gray-700'
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Direction Indicator */}
            <div className="flex items-center gap-2">
              <span className="text-[7px] text-gray-400 uppercase font-semibold">Dir:</span>
              <div
                className={cn(
                  'px-2.5 py-1 rounded-md text-[7px] font-bold uppercase transition-all',
                  motorDirection === 'CW' 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : motorDirection === 'CCW'
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : 'bg-gray-700 text-gray-500 border border-gray-600'
                )}
              >
                {motorDirection}
              </div>
            </div>
          </div>
        </div>

        {/* Mounting Feet */}
        <div className="absolute -bottom-2 left-4 w-8 h-3 bg-gray-700 rounded-b-lg shadow-lg" />
        <div className="absolute -bottom-2 right-4 w-8 h-3 bg-gray-700 rounded-b-lg shadow-lg" />
      </div>

      {/* Connection Handles - Power */}
      {['L1', 'L2', 'L3'].map((phase, i) => (
        <Handle
          key={phase}
          type="target"
          position={Position.Top}
          id={phase}
          className="!h-4 !w-4 !bg-yellow-600 hover:!bg-yellow-400 !border-2 !border-yellow-400 !rounded-full"
          style={{ left: `${20 + (i * 30)}%`, top: '-8px' }}
        />
      ))}

      {/* Connection Handles - PE (Ground) - CRITICAL for safety */}
      <Handle
        type="target"
        position={Position.Right}
        id="PE"
        className="!h-3.5 !w-3.5 !bg-green-600 hover:!bg-green-400 !border-2 !border-green-400 !rounded-full"
        style={{ top: '70%' }}
        title="Împământare (PE) - OBLIGATORIU conform PE 116-94"
      />

      {/* Connection Handles - Control */}
      <Handle
        type="target"
        position={Position.Left}
        id="control-1"
        className="!h-2.5 !w-2.5 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-blue-400 !rounded-full"
        style={{ top: '30%' }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="control-2"
        className="!h-2.5 !w-2.5 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-blue-400 !rounded-full"
        style={{ top: '50%' }}
      />

      {/* CSS for spin animation */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default memo(MotorComponent);
