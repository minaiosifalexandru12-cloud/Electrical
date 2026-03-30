import { memo, Fragment } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from '../../lib/utils';

interface MCBComponentProps {
  data: any;
  selected?: boolean;
  id: string;
  onToggle?: (id: string) => void;
  isHighlighted?: boolean;
}

const MCBComponent = ({ data, selected, id, onToggle, isHighlighted }: MCBComponentProps) => {
  const isPowered = data.isPowered;
  const isTripped = data.isTripped;
  const isActive = data.isActive !== false;
  const ratedCurrent = data.ratedCurrent || data.value || 16;
  const tripCurve = data.tripCurve || 'C';
  const poles = data.poles || 1;
  const width = poles * 54;

  return (
    <div
      className={cn(
        'group relative transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2 ring-offset-bg-primary',
        isTripped && 'animate-pulse',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 ring-offset-bg-primary animate-pulse shadow-[0_0_30px_rgba(249,115,22,0.6)]'
      )}
      style={{ width: `${width + 20}px` }}
    >
      {/* DIN Rail Mounting Clip (Top) */}
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 bg-gray-700 rounded-sm" style={{ width: `${width}px`, height: '2px' }} />

      {/* Main Body */}
      <div
        className="relative rounded-md overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #f8f9fa 0%, #e9ecef 15%, #dee2e6 50%, #e9ecef 85%, #f8f9fa 100%)',
          boxShadow: `
            0 4px 12px rgba(0,0,0,0.15),
            0 1px 3px rgba(0,0,0,0.2),
            inset 0 1px 2px rgba(255,255,255,0.9),
            inset 0 -1px 2px rgba(0,0,0,0.1)
          `,
          border: '1px solid #ced4da'
        }}
      >
        {/* Poles Section */}
        <div className="flex">
          {[...Array(poles)].map((_, poleIndex) => (
            <div 
              key={poleIndex}
              className="flex-1 border-r border-gray-300 last:border-r-0"
              style={{ width: '54px' }}
            >
              {/* Top Terminal */}
              <div 
                className="h-6 flex items-center justify-center border-b border-gray-300"
                style={{
                  background: 'linear-gradient(180deg, #d0d0d0 0%, #b0b0b0 100%)',
                  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.2)'
                }}
              >
                <div 
                  className="w-6 h-4 rounded-sm"
                  style={{
                    background: 'linear-gradient(180deg, #c9c9c9 0%, #a8a8a8 100%)',
                    boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.4)'
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-gray-800 shadow-inner" />
                  </div>
                </div>
              </div>

              {/* Switch Window */}
              <div className="p-2 pb-1">
                <div 
                  className="relative h-14 rounded-sm overflow-hidden mb-1"
                  style={{
                    background: 'linear-gradient(180deg, rgba(220,230,240,0.4) 0%, rgba(200,215,230,0.5) 100%)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(180,200,220,0.3)'
                  }}
                >
                  {/* Switch Lever */}
                  <div
                    className={cn(
                      'absolute left-1/2 -translate-x-1/2 w-9 rounded-sm cursor-pointer transition-all duration-200',
                      'hover:brightness-110'
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onToggle) onToggle(id);
                    }}
                    style={{
                      background: isActive && !isTripped
                        ? 'linear-gradient(90deg, #1a1a1a 0%, #333333 50%, #1a1a1a 100%)'
                        : 'linear-gradient(90deg, #8b0000 0%, #a52a2a 50%, #8b0000 100%)',
                      boxShadow: '0 3px 6px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.2)',
                      top: isActive && !isTripped ? '6px' : '20px',
                      height: '38px',
                    }}
                  >
                    {/* ON Indicator */}
                    {isActive && !isTripped && (
                      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-6 h-2 bg-red-600 rounded-sm flex items-center justify-center">
                        <span className="text-[6px] font-black text-white">I</span>
                      </div>
                    )}
                    
                    {/* Grip Lines */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="w-7 h-px rounded bg-white/20" />
                      ))}
                    </div>
                  </div>

                  {/* Position Indicators */}
                  <div className="absolute top-1 left-1/2 -translate-x-1/2 flex gap-7 text-[6px] font-black">
                    <span className={cn(isActive && !isTripped ? 'text-green-700' : 'text-gray-400')}>I</span>
                    <span className={cn(!isActive || isTripped ? 'text-red-700' : 'text-gray-400')}>O</span>
                  </div>
                </div>

                {/* Current Rating */}
                <div className="text-center">
                  <div 
                    className="inline-block px-2 py-0.5 rounded-sm"
                    style={{
                      background: 'linear-gradient(180deg, #fff 0%, #f0f0f0 100%)',
                      border: '1px solid #d0d0d0',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
                    }}
                  >
                    <span className="text-[9px] font-black text-gray-900">{tripCurve}{ratedCurrent}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Terminal */}
              <div 
                className="h-6 flex items-center justify-center border-t border-gray-300"
                style={{
                  background: 'linear-gradient(180deg, #d0d0d0 0%, #b0b0b0 100%)',
                  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.2)'
                }}
              >
                <div 
                  className="w-6 h-4 rounded-sm"
                  style={{
                    background: 'linear-gradient(180deg, #c9c9c9 0%, #a8a8a8 100%)',
                    boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.4)'
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-gray-800 shadow-inner" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Side Info Panel */}
        <div className="absolute right-1 top-1/2 -translate-y-1/2 text-[6px] text-gray-500 space-y-0.5 writing-mode-vertical" style={{ writingMode: 'vertical-rl' }}>
          <div>230/400V~</div>
          <div>6kA</div>
          <div>IEC 60898</div>
        </div>

        {/* Status LED (only on first pole) */}
        <div className="absolute bottom-1 left-2 flex items-center gap-1">
          <div
            className={cn(
              'h-2 w-2 rounded-full border-2 transition-all',
              isTripped 
                ? 'border-red-400 bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.8)] animate-pulse' 
                : isPowered && isActive
                  ? 'border-green-400 bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.6)]'
                  : 'border-gray-400 bg-gray-400'
            )}
          />
          <span className="text-[5px] text-gray-500 font-semibold">ON</span>
        </div>

        {/* Trip Overlay */}
        {isTripped && (
          <div className="absolute inset-0 bg-red-600/25 rounded-md pointer-events-none">
            <div className="absolute top-1 right-1">
              <div className="bg-red-600 text-white px-1.5 py-0.5 rounded-sm shadow-lg animate-pulse">
                <span className="text-[6px] font-black">TRIP</span>
              </div>
            </div>
          </div>
        )}

        {/* Screw Indicators */}
        {[
          { top: 'top-0.5 left-0.5' },
          { top: 'top-0.5 right-0.5' },
          { top: 'bottom-0.5 left-0.5' },
          { top: 'bottom-0.5 right-0.5' }
        ].map((pos, i) => (
          <div 
            key={i}
            className={`absolute ${pos.top} h-1.5 w-1.5 rounded-full bg-gray-400`}
            style={{ boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.5)' }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-1 h-0.5 bg-gray-600 rounded-full transform rotate-45" />
            </div>
          </div>
        ))}
      </div>

      {/* DIN Rail Mounting Clip (Bottom) */}
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-gray-700 rounded-sm" style={{ width: `${width}px`, height: '2px' }} />

      {/* Connection Handles */}
      {[...Array(poles)].map((_, i) => (
        <Fragment key={i}>
          <Handle
            type="target"
            position={Position.Top}
            id={`L${i + 1}-in`}
            className="!h-3 !w-3 !bg-gray-500 hover:!bg-gray-400 !border-2 !border-gray-300"
            style={{ left: `${10 + (i * (54 / poles))}%`, top: '-6px' }}
          />
          <Handle
            type="source"
            position={Position.Bottom}
            id={`L${i + 1}-out`}
            className="!h-3 !w-3 !bg-gray-500 hover:!bg-gray-400 !border-2 !border-gray-300"
            style={{ left: `${10 + (i * (54 / poles))}%`, bottom: '-6px' }}
          />
        </Fragment>
      ))}
    </div>
  );
};

export default memo(MCBComponent);
