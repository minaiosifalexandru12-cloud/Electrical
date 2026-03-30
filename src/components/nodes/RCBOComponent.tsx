import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from '../../lib/utils';

interface RCBOComponentProps {
  data: any;
  selected?: boolean;
  id: string;
  onToggle?: (id: string) => void;
  isHighlighted?: boolean;
}

const RCBOComponent = ({ data, selected, id, onToggle, isHighlighted }: RCBOComponentProps) => {
  const isPowered = data.isPowered;
  const isTripped = data.isTripped;
  const isActive = data.isActive !== false;
  const hasError = data.errors && data.errors.length > 0;
  const ratedCurrent = data.ratedCurrent || data.value || 25;
  const sensitivity = data.sensitivity || 30;

  const handleSwitchClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (onToggle) {
      onToggle(id);
    }
  };

  return (
    <div
      className={cn(
        'group relative w-[200px] transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2 ring-offset-bg-primary',
        isTripped && 'animate-pulse',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 ring-offset-bg-primary animate-pulse shadow-[0_0_30px_rgba(249,115,22,0.6)]'
      )}
    >
      {/* DIN Rail Mounting Clip (Top) */}
      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-[180px] h-3 bg-gradient-to-b from-gray-600 to-gray-800 rounded-sm shadow-lg" />
      
      {/* Main Body - Realistic RCBO Housing */}
      <div 
        className="relative rounded-lg overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #fafafa 0%, #f0f0f0 30%, #e5e5e5 50%, #f0f0f0 70%, #fafafa 100%)',
          boxShadow: `
            0 8px 24px rgba(0,0,0,0.2),
            0 2px 8px rgba(0,0,0,0.15),
            inset 0 2px 4px rgba(255,255,255,1),
            inset 0 -2px 4px rgba(0,0,0,0.1),
            inset 0 0 0 1px rgba(0,0,0,0.05)
          `,
          border: '1px solid #c9c9c9'
        }}
      >
        {/* Top Section - Terminal Covers with Screws */}
        <div 
          className="h-10 flex border-b-2"
          style={{
            background: 'linear-gradient(180deg, #d8d8d8 0%, #c0c0c0 50%, #a8a8a8 100%)',
            borderBottomColor: '#888',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.15)'
          }}
        >
          {/* Phase Terminal Cover */}
          <div className="flex-1 border-r border-gray-400 relative flex items-center justify-center">
            {/* Terminal Screw */}
            <div 
              className="w-10 h-6 rounded-sm"
              style={{
                background: 'linear-gradient(180deg, #d0d0d0 0%, #a8a8a8 50%, #909090 100%)',
                boxShadow: `
                  inset 0 2px 4px rgba(0,0,0,0.4),
                  0 1px 2px rgba(255,255,255,0.4),
                  0 2px 4px rgba(0,0,0,0.3)
                `
              }}
            >
              {/* Screw Head */}
              <div className="w-full h-full flex items-center justify-center">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, #606060 0%, #404040 100%)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.6)'
                  }}
                >
                  {/* Screw Slot */}
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-3 h-0.5 bg-gray-900 rounded-full transform rotate-45" />
                  </div>
                </div>
              </div>
            </div>
            <span className="absolute top-1 right-1.5 text-[8px] font-bold text-gray-700">1</span>
          </div>
          
          {/* Neutral Terminal Cover */}
          <div className="flex-1 relative flex items-center justify-center">
            {/* Terminal Screw */}
            <div 
              className="w-10 h-6 rounded-sm"
              style={{
                background: 'linear-gradient(180deg, #b8d0e8 0%, #98b8d8 50%, #80a0c0 100%)',
                boxShadow: `
                  inset 0 2px 4px rgba(0,0,0,0.4),
                  0 1px 2px rgba(255,255,255,0.4),
                  0 2px 4px rgba(0,0,0,0.3)
                `
              }}
            >
              {/* Screw Head */}
              <div className="w-full h-full flex items-center justify-center">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, #506070 0%, #304050 100%)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.6)'
                  }}
                >
                  {/* Screw Slot */}
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-3 h-0.5 bg-gray-900 rounded-full transform rotate-45" />
                  </div>
                </div>
              </div>
            </div>
            <span className="absolute top-1 right-1.5 text-[8px] font-bold text-blue-700">N</span>
          </div>
        </div>

        {/* Middle Section - Brand & Switch */}
        <div className="p-4 pb-3">
          {/* Brand Logo Area */}
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-[10px] font-black text-gray-800 tracking-tight" style={{ fontFamily: 'Arial Black' }}>
                DX³
              </div>
              <div className="text-[8px] text-gray-600 font-medium">
                legrand
              </div>
            </div>
            <div className="text-right">
              <div className="text-[8px] text-gray-700 font-semibold">
                RCBO
              </div>
              <div className="text-[7px] text-gray-500">
                Type A
              </div>
            </div>
          </div>

          {/* Switch Window with Transparent Cover */}
          <div 
            className="relative h-24 rounded-md mb-3 overflow-hidden"
            style={{
              background: 'linear-gradient(180deg, rgba(220,235,250,0.5) 0%, rgba(200,220,245,0.6) 50%, rgba(220,235,250,0.5) 100%)',
              boxShadow: `
                inset 0 3px 8px rgba(0,0,0,0.2),
                0 1px 3px rgba(255,255,255,0.8),
                0 0 0 1px rgba(180,200,220,0.4)
              `,
              border: '1px solid rgba(160,185,210,0.5)',
              backdropFilter: 'blur(2px)'
            }}
          >
            {/* Background Grid Pattern */}
            <div 
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(0,0,0,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0,0,0,0.3) 1px, transparent 1px)
                `,
                backgroundSize: '4px 4px'
              }}
            />

            {/* Switch Lever - Moves UP/DOWN */}
            <div
              className={cn(
                'absolute left-1/2 -translate-x-1/2 w-14 rounded-sm cursor-pointer transition-all duration-200',
                'hover:brightness-110 hover:scale-105'
              )}
              onClick={handleSwitchClick}
              title="Click pentru ON/OFF"
              style={{
                background: isActive && !isTripped
                  ? 'linear-gradient(90deg, #1a1a1a 0%, #2d2d2d 30%, #3d3d3d 50%, #2d2d2d 70%, #1a1a1a 100%)'
                  : 'linear-gradient(90deg, #8b0000 0%, #a52a2a 30%, #b93636 50%, #a52a2a 70%, #8b0000 100%)',
                boxShadow: `
                  0 4px 12px rgba(0,0,0,0.5),
                  inset 0 2px 4px rgba(255,255,255,0.3),
                  inset 0 -2px 4px rgba(0,0,0,0.2)
                `,
                top: isActive && !isTripped ? '10px' : '38px',
                height: '46px',
              }}
            >
              {/* Red Indicator Visible When ON */}
              {isActive && !isTripped && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-9 h-3 bg-red-600 rounded-sm flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(180deg, #dc2626 0%, #b91c1c 100%)',
                    boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.3)'
                  }}
                >
                  <span className="text-[8px] font-black text-white">I</span>
                </div>
              )}
              
              {/* Grip Texture Lines */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-11 h-px rounded"
                    style={{
                      background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 20%, rgba(255,255,255,0.3) 80%, transparent 100%)'
                    }}
                  />
                ))}
              </div>

              {/* Side Grip Texture */}
              <div className="absolute left-0.5 top-1/2 -translate-y-1/2 flex flex-col gap-1.5">
                {[...Array(7)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/20" />
                ))}
              </div>
              <div className="absolute right-0.5 top-1/2 -translate-y-1/2 flex flex-col gap-1.5">
                {[...Array(7)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/20" />
                ))}
              </div>
            </div>

            {/* Position Indicators */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 flex gap-12 text-[8px] font-black">
              <span className={cn(isActive && !isTripped ? 'text-green-700' : 'text-gray-400')}>I</span>
              <span className={cn(!isActive || isTripped ? 'text-red-700' : 'text-gray-400')}>O</span>
            </div>

            {/* Arc Quenching Symbol (decorative) */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-4">
              <div className="w-1.5 h-4 bg-gray-400/40 rounded-full" />
              <div className="w-1.5 h-4 bg-gray-400/40 rounded-full" />
              <div className="w-1.5 h-4 bg-gray-400/40 rounded-full" />
            </div>
          </div>

          {/* Technical Specifications Plate */}
          <div 
            className="rounded-md p-3 mb-2"
            style={{
              background: 'linear-gradient(180deg, #ffffff 0%, #f5f5f5 100%)',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)',
              border: '1px solid #e0e0e0'
            }}
          >
            <div className="flex items-center justify-between mb-2">
              {/* Current Rating Badge */}
              <div 
                className="px-3 py-1.5 rounded-md"
                style={{
                  background: 'linear-gradient(180deg, #ffffff 0%, #f0f0f0 100%)',
                  border: '1px solid #d0d0d0',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              >
                <span className="text-[10px] font-black text-gray-900">C{ratedCurrent}</span>
              </div>
              
              {/* Voltage */}
              <span className="text-[8px] text-gray-700 font-semibold">230V~</span>
              
              {/* Breaking Capacity */}
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-gray-200 border-2 border-gray-400 flex items-center justify-center">
                  <span className="text-[7px] font-bold text-gray-600">6</span>
                </div>
                <span className="text-[7px] text-gray-600">kA</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              {/* Sensitivity */}
              <div className="flex items-center gap-1.5">
                <span className="text-[8px] font-bold text-gray-800">IΔn</span>
                <span className="text-[8px] text-gray-700">{sensitivity}mA</span>
              </div>
              
              {/* RCD Type Symbol */}
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-md bg-yellow-500/20 border border-yellow-600/30 flex items-center justify-center">
                  <span className="text-[7px] font-bold text-yellow-700">A</span>
                </div>
                <span className="text-[7px] text-gray-600">Type A</span>
              </div>
              
              {/* Frequency */}
              <span className="text-[7px] text-gray-600">50Hz</span>
            </div>
          </div>
        </div>

        {/* Bottom Section - Test Button & Output Terminals */}
        <div className="p-3 pt-0">
          {/* Test Button Row */}
          <div className="flex items-center justify-between mb-3">
            {/* Test Button */}
            <button
              className="h-7 w-12 rounded-md text-[7px] font-bold transition-all hover:brightness-110 active:scale-95"
              style={{
                background: 'linear-gradient(180deg, #fbbf24 0%, #f59e0b 60%, #d97706 100%)',
                boxShadow: `
                  0 3px 6px rgba(0,0,0,0.4),
                  inset 0 2px 4px rgba(255,255,255,0.4),
                  0 0 0 1px #b45309
                `,
                border: 'none'
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (onToggle) {
                  onToggle(id);
                }
              }}
            >
              TEST
            </button>
            
            {/* Status LED */}
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  'h-3 w-3 rounded-full border-2 transition-all',
                  isTripped 
                    ? 'border-red-400 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-pulse' 
                    : isPowered && isActive
                      ? 'border-green-400 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]'
                      : 'border-gray-400 bg-gray-400'
                )}
                style={{ boxShadow: isPowered && isActive && !isTripped ? '0 0 8px rgba(34,197,94,0.6)' : undefined }}
              />
              <span className="text-[6px] text-gray-600 font-semibold">PWR</span>
            </div>
          </div>

          {/* Output Terminals */}
          <div 
            className="flex h-8 border-t-2"
            style={{
              background: 'linear-gradient(180deg, #d8d8d8 0%, #c0c0c0 50%, #a8a8a8 100%)',
              borderTopColor: '#888',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.15)'
            }}
          >
            {/* Phase Output Terminal */}
            <div className="flex-1 border-r border-gray-400 relative flex items-center justify-center">
              <div 
                className="w-10 h-5 rounded-sm"
                style={{
                  background: 'linear-gradient(180deg, #d0d0d0 0%, #a8a8a8 50%, #909090 100%)',
                  boxShadow: `
                    inset 0 2px 4px rgba(0,0,0,0.4),
                    0 1px 2px rgba(255,255,255,0.4),
                    0 2px 4px rgba(0,0,0,0.3)
                  `
                }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, #606060 0%, #404040 100%)',
                      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.6)'
                    }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-3 h-0.5 bg-gray-900 rounded-full transform rotate-45" />
                    </div>
                  </div>
                </div>
              </div>
              <span className="absolute bottom-1 right-1.5 text-[7px] font-bold text-gray-700">2</span>
            </div>
            
            {/* Neutral Output Terminal */}
            <div className="flex-1 relative flex items-center justify-center">
              <div 
                className="w-10 h-5 rounded-sm"
                style={{
                  background: 'linear-gradient(180deg, #b8d0e8 0%, #98b8d8 50%, #80a0c0 100%)',
                  boxShadow: `
                    inset 0 2px 4px rgba(0,0,0,0.4),
                    0 1px 2px rgba(255,255,255,0.4),
                    0 2px 4px rgba(0,0,0,0.3)
                  `
                }}
              >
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
            </div>
          </div>
        </div>

        {/* Screw Indicators (4 corners) */}
        {[
          { top: 'top-1.5 left-1.5' },
          { top: 'top-1.5 right-1.5' },
          { top: 'bottom-1.5 left-1.5' },
          { top: 'bottom-1.5 right-1.5' }
        ].map((pos, i) => (
          <div 
            key={i}
            className={`absolute ${pos.top} h-2.5 w-2.5 rounded-full bg-gray-500 shadow-inner`}
            style={{
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5), 0 1px 2px rgba(255,255,255,0.3)'
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2 h-0.5 bg-gray-700 rounded-full transform rotate-45" />
            </div>
          </div>
        ))}

        {/* Error/Warning Overlay */}
        {hasError && (
          <div className="absolute inset-0 bg-orange-500/20 backdrop-blur-[1px] rounded-lg pointer-events-none animate-pulse">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="bg-orange-600 text-white px-4 py-2.5 rounded-lg shadow-xl">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[9px] font-black">EROARE</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Trip Overlay */}
        {isTripped && (
          <div className="absolute inset-0 bg-red-600/25 rounded-lg pointer-events-none backdrop-blur-[1px]">
            <div className="absolute top-2 right-2">
              <div className="bg-red-600 text-white px-3 py-1.5 rounded-md shadow-lg animate-pulse">
                <span className="text-[8px] font-black">TRIP</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DIN Rail Mounting Clip (Bottom) */}
      <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-[180px] h-3 bg-gradient-to-b from-gray-600 to-gray-800 rounded-sm shadow-lg" />

      {/* Connection Handles - Input (Top) */}
      <Handle
        type="target"
        position={Position.Top}
        id="L-in"
        className="!h-3.5 !w-3.5 !bg-gray-600 hover:!bg-gray-400 !border-2 !border-gray-300 !rounded-full"
        style={{ left: '25%', top: '-8px' }}
      />
      <Handle
        type="target"
        position={Position.Top}
        id="N-in"
        className="!h-3.5 !w-3.5 !bg-blue-500 hover:!bg-blue-300 !border-2 !border-gray-300 !rounded-full"
        style={{ left: '75%', top: '-8px' }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="PE-in"
        className="!h-3 !w-3 !bg-green-600 hover:!bg-green-400 !border-2 !border-green-400 !rounded-full"
        style={{ top: '50%' }}
      />

      {/* Connection Handles - Output (Bottom) */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="L-out"
        className="!h-3.5 !w-3.5 !bg-gray-600 hover:!bg-gray-400 !border-2 !border-gray-300 !rounded-full"
        style={{ left: '25%', bottom: '-8px' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="N-out"
        className="!h-3.5 !w-3.5 !bg-blue-500 hover:!bg-blue-300 !border-2 !border-gray-300 !rounded-full"
        style={{ left: '75%', bottom: '-8px' }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="PE-out"
        className="!h-3 !w-3 !bg-green-600 hover:!bg-green-400 !border-2 !border-green-400 !rounded-full"
        style={{ top: '50%' }}
      />
    </div>
  );
};

export default memo(RCBOComponent);
