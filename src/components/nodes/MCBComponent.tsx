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
  const width = poles * 56;

  return (
    <div
      className={cn(
        'group relative transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2 ring-offset-bg-primary',
        isTripped && 'animate-pulse',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 ring-offset-bg-primary animate-pulse shadow-[0_0_30px_rgba(249,115,22,0.6)]'
      )}
      style={{ width: `${width + 24}px` }}
    >
      {/* DIN Rail Mounting Clip (Top) */}
      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-gradient-to-b from-gray-600 to-gray-800 rounded-sm shadow-lg" style={{ width: `${width}px`, height: '3px' }} />

      {/* Main Body */}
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
        {/* Poles Section */}
        <div className="flex">
          {[...Array(poles)].map((_, poleIndex) => (
            <div 
              key={poleIndex}
              className="flex-1 border-r border-gray-300 last:border-r-0"
              style={{ width: '56px' }}
            >
              {/* Top Terminal */}
              <div 
                className="h-11 flex items-center justify-center border-b-2"
                style={{
                  background: 'linear-gradient(180deg, #d8d8d8 0%, #c0c0c0 50%, #a8a8a8 100%)',
                  borderBottomColor: '#888',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.15)'
                }}
              >
                <div 
                  className="w-11 h-7 rounded-sm"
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
                      className="w-5 h-5 rounded-full"
                      style={{
                        background: 'linear-gradient(135deg, #606060 0%, #404040 100%)',
                        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.6)'
                      }}
                    >
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-4 h-0.5 bg-gray-900 rounded-full transform rotate-45" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Switch Window */}
              <div className="p-3 pb-2">
                <div 
                  className="relative h-16 rounded-md mb-2 overflow-hidden"
                  style={{
                    background: 'linear-gradient(180deg, rgba(220,235,250,0.5) 0%, rgba(200,220,245,0.6) 50%, rgba(220,235,250,0.5) 100%)',
                    boxShadow: `
                      inset 0 3px 8px rgba(0,0,0,0.2),
                      0 1px 3px rgba(255,255,255,0.8),
                      0 0 0 1px rgba(180,200,220,0.4)
                    `,
                    border: '1px solid rgba(160,185,210,0.5)'
                  }}
                >
                  {/* Switch Lever */}
                  <div
                    className={cn(
                      'absolute left-1/2 -translate-x-1/2 w-11 rounded-sm cursor-pointer transition-all duration-200',
                      'hover:brightness-110 hover:scale-105'
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onToggle) onToggle(id);
                    }}
                    style={{
                      background: isActive && !isTripped
                        ? 'linear-gradient(90deg, #1a1a1a 0%, #2d2d2d 30%, #3d3d3d 50%, #2d2d2d 70%, #1a1a1a 100%)'
                        : 'linear-gradient(90deg, #8b0000 0%, #a52a2a 30%, #b93636 50%, #a52a2a 70%, #8b0000 100%)',
                      boxShadow: `
                        0 4px 12px rgba(0,0,0,0.5),
                        inset 0 2px 4px rgba(255,255,255,0.3),
                        inset 0 -2px 4px rgba(0,0,0,0.2)
                      `,
                      top: isActive && !isTripped ? '8px' : '28px',
                      height: '52px',
                    }}
                  >
                    {/* ON Indicator */}
                    {isActive && !isTripped && (
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-7 h-3 bg-red-600 rounded-sm flex items-center justify-center"
                        style={{
                          background: 'linear-gradient(180deg, #dc2626 0%, #b91c1c 100%)',
                          boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.3)'
                        }}
                      >
                        <span className="text-[8px] font-black text-white">I</span>
                      </div>
                    )}
                    
                    {/* Grip Lines */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="w-9 h-px rounded"
                          style={{
                            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 20%, rgba(255,255,255,0.3) 80%, transparent 100%)'
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Position Indicators */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 flex gap-8 text-[8px] font-black">
                    <span className={cn(isActive && !isTripped ? 'text-green-700' : 'text-gray-400')}>I</span>
                    <span className={cn(!isActive || isTripped ? 'text-red-700' : 'text-gray-400')}>O</span>
                  </div>
                </div>

                {/* Current Rating */}
                <div className="text-center">
                  <div 
                    className="inline-block px-3 py-1.5 rounded-md"
                    style={{
                      background: 'linear-gradient(180deg, #ffffff 0%, #f0f0f0 100%)',
                      border: '1px solid #d0d0d0',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                  >
                    <span className="text-[11px] font-black text-gray-900">{tripCurve}{ratedCurrent}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Terminal */}
              <div 
                className="h-11 flex items-center justify-center border-t-2"
                style={{
                  background: 'linear-gradient(180deg, #d8d8d8 0%, #c0c0c0 50%, #a8a8a8 100%)',
                  borderTopColor: '#888',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.15)'
                }}
              >
                <div 
                  className="w-11 h-7 rounded-sm"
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
                      className="w-5 h-5 rounded-full"
                      style={{
                        background: 'linear-gradient(135deg, #606060 0%, #404040 100%)',
                        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.6)'
                      }}
                    >
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-4 h-0.5 bg-gray-900 rounded-full transform rotate-45" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Side Info Panel */}
        <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[7px] text-gray-600 space-y-0.5" style={{ writingMode: 'vertical-rl' }}>
          <div>230/400V~</div>
          <div>6kA</div>
          <div>IEC 60898</div>
        </div>

        {/* Status LED (only on first pole) */}
        <div className="absolute bottom-2 left-3 flex items-center gap-1.5">
          <div
            className={cn(
              'h-3 w-3 rounded-full border-2 transition-all',
              isTripped 
                ? 'border-red-400 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-pulse' 
                : isPowered && isActive
                  ? 'border-green-400 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]'
                  : 'border-gray-400 bg-gray-400'
            )}
          />
          <span className="text-[6px] text-gray-600 font-semibold">ON</span>
        </div>

        {/* Trip Overlay */}
        {isTripped && (
          <div className="absolute inset-0 bg-red-600/25 rounded-lg pointer-events-none">
            <div className="absolute top-2 right-2">
              <div className="bg-red-600 text-white px-3 py-1.5 rounded-md shadow-lg animate-pulse">
                <span className="text-[8px] font-black">TRIP</span>
              </div>
            </div>
          </div>
        )}

        {/* Screw Indicators */}
        {[
          { top: 'top-1 left-1' },
          { top: 'top-1 right-1' },
          { top: 'bottom-1 left-1' },
          { top: 'bottom-1 right-1' }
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
      </div>

      {/* DIN Rail Mounting Clip (Bottom) */}
      <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-gradient-to-b from-gray-600 to-gray-800 rounded-sm shadow-lg" style={{ width: `${width}px`, height: '3px' }} />

      {/* Connection Handles */}
      {[...Array(poles)].map((_, i) => (
        <Fragment key={i}>
          <Handle
            type="target"
            position={Position.Top}
            id={`L${i + 1}-in`}
            className="!h-4 !w-4 !bg-gray-600 hover:!bg-gray-400 !border-2 !border-gray-300 !rounded-full"
            style={{ left: `${12 + (i * (56 / poles))}%`, top: '-9px' }}
          />
          <Handle
            type="source"
            position={Position.Bottom}
            id={`L${i + 1}-out`}
            className="!h-4 !w-4 !bg-gray-600 hover:!bg-gray-400 !border-2 !border-gray-300 !rounded-full"
            style={{ left: `${12 + (i * (56 / poles))}%`, bottom: '-9px' }}
          />
        </Fragment>
      ))}
    </div>
  );
};

export default memo(MCBComponent);
