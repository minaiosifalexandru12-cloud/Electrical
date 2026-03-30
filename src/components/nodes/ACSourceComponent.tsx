import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from '../../lib/utils';
import { Zap } from 'lucide-react';

interface ACSourceComponentProps {
  data: any;
  selected?: boolean;
  id: string;
  isHighlighted?: boolean;
}

const ACSourceComponent = ({ data, selected, isHighlighted }: ACSourceComponentProps) => {
  const isPowered = data.isPowered !== false;
  const isThreePhase = data.isThreePhase !== false;

  return (
    <div
      className={cn(
        'group relative w-[180px] transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2 ring-offset-bg-primary',
        isPowered && 'shadow-[0_0_25px_rgba(234,179,8,0.3)]',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 ring-offset-bg-primary animate-pulse shadow-[0_0_30px_rgba(249,115,22,0.6)]'
      )}
    >
      {/* Main Body - Industrial Gray Housing */}
      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #4a5568 0%, #2d3748 50%, #1a202c 100%)',
          boxShadow: `
            0 12px 32px rgba(0,0,0,0.5),
            0 4px 12px rgba(0,0,0,0.4),
            inset 0 2px 4px rgba(255,255,255,0.15),
            inset 0 -2px 4px rgba(0,0,0,0.2)
          `,
          border: '2px solid #5a6a7a'
        }}
      >
        {/* Top Section - Brand & Status */}
        <div className="p-4 pb-3 border-b border-gray-600/50">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[10px] font-bold text-gray-300 tracking-wider uppercase">
              SIM-POWER
            </div>
            <Zap size={20} className={cn(
              'transition-all duration-300',
              isPowered ? 'text-yellow-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]' : 'text-gray-700'
            )} />
          </div>
          
          <div className="text-center">
            <div className="text-[11px] font-black text-gray-200 uppercase tracking-wider">
              {isThreePhase ? '3-Phase AC' : '1-Phase AC'}
            </div>
            <div className="text-[8px] text-gray-400">
              {isThreePhase ? '400V 50Hz' : '230V 50Hz'}
            </div>
          </div>
        </div>

        {/* Middle Section - Terminals & Indicators */}
        <div className="p-4">
          {isThreePhase ? (
            /* Three Phase Terminals */
            <div className="space-y-3">
              {['L1', 'L2', 'L3', 'N', 'PE'].map((phase) => (
                <div key={phase} className="flex items-center gap-3">
                  <div className="flex-1 flex items-center justify-between">
                    <span className={cn(
                      'text-[9px] font-bold',
                      phase === 'L1' ? 'text-brown-400' :
                      phase === 'L2' ? 'text-gray-300' :
                      phase === 'L3' ? 'text-blue-400' :
                      phase === 'N' ? 'text-blue-500' : 'text-green-400'
                    )}>
                      {phase === 'L1' ? 'L1 (Brown)' :
                       phase === 'L2' ? 'L2 (Black)' :
                       phase === 'L3' ? 'L3 (Gray)' :
                       phase === 'N' ? 'N (Blue)' : 'PE (Green/Yellow)'}
                    </span>
                    <div
                      className={cn(
                        'h-4 w-4 rounded-full border-3 transition-all duration-300',
                        isPowered
                          ? phase === 'PE' 
                            ? 'border-green-400 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]'
                            : 'border-yellow-400 bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.6)]'
                          : 'border-gray-600 bg-gray-700'
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Single Phase Terminals */
            <div className="space-y-4">
              {['L', 'N', 'PE'].map((phase) => (
                <div key={phase} className="flex items-center justify-between">
                  <span className={cn(
                    'text-[10px] font-bold',
                    phase === 'L' ? 'text-gray-300' :
                    phase === 'N' ? 'text-blue-400' : 'text-green-400'
                  )}>
                    {phase === 'L' ? 'Fază (L) - Brown/Black' :
                     phase === 'N' ? 'Neutru (N) - Blue' : 'Împământare (PE) - Green/Yellow'}
                  </span>
                  <div
                    className={cn(
                      'h-5 w-5 rounded-full border-3 transition-all duration-300',
                      isPowered
                        ? phase === 'PE' 
                          ? 'border-green-400 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]'
                          : 'border-yellow-400 bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.6)]'
                        : 'border-gray-600 bg-gray-700'
                    )}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Section - Status & Info */}
        <div className="p-4 pt-0">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div
                className={cn(
                  'h-3.5 w-3.5 rounded-full border-3 transition-all duration-300',
                  isPowered 
                    ? 'border-green-400 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]' 
                    : 'border-gray-600 bg-gray-700'
                )}
              />
              <span className="text-[7px] text-gray-400 font-semibold">PWR</span>
            </div>
            <div className="text-[7px] text-gray-500">
              {isThreePhase ? 'TN-C-S' : '230V'}
            </div>
          </div>

          {/* Voltage/Frequency Info Plate */}
          <div 
            className="p-3 rounded-lg text-center"
            style={{
              background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%)',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)',
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          >
            <div className="text-[10px] font-bold text-gray-300">
              {isThreePhase ? '3×230/400V' : '230V'}
            </div>
            <div className="text-[8px] text-gray-500 mt-1">
              50Hz
            </div>
          </div>
        </div>

        {/* Warning Label */}
        <div className="absolute top-2 right-2">
          <div 
            className="px-2 py-1 rounded-md"
            style={{
              background: 'linear-gradient(180deg, #fbbf24 0%, #f59e0b 100%)',
              boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}
          >
            <span className="text-[6px] font-black text-gray-900 uppercase">Danger</span>
          </div>
        </div>

        {/* Screw Indicators (4 corners) */}
        {[
          { top: 'top-2 left-2' },
          { top: 'top-2 right-2' },
          { top: 'bottom-2 left-2' },
          { top: 'bottom-2 right-2' }
        ].map((pos, i) => (
          <div 
            key={i}
            className={`absolute ${pos.top} h-3 w-3 rounded-full bg-gray-600 shadow-inner`}
            style={{
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5), 0 1px 2px rgba(255,255,255,0.2)'
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2.5 h-0.5 bg-gray-800 rounded-full transform rotate-45" />
            </div>
          </div>
        ))}
      </div>

      {/* Connection Handles - Three Phase */}
      {isThreePhase ? (
        <>
          {/* L1 - Top */}
          <Handle
            type="source"
            position={Position.Top}
            id="L1-out"
            className="!h-4 !w-4 !bg-brown-600 hover:!bg-brown-400 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '12%', top: '-8px' }}
          />
          {/* L2 - Top */}
          <Handle
            type="source"
            position={Position.Top}
            id="L2-out"
            className="!h-4 !w-4 !bg-gray-600 hover:!bg-gray-400 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '31%', top: '-8px' }}
          />
          {/* L3 - Top */}
          <Handle
            type="source"
            position={Position.Top}
            id="L3-out"
            className="!h-4 !w-4 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '50%', top: '-8px' }}
          />
          {/* N - Top */}
          <Handle
            type="source"
            position={Position.Top}
            id="N-out"
            className="!h-4 !w-4 !bg-blue-500 hover:!bg-blue-300 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '69%', top: '-8px' }}
          />
          {/* L1 - Bottom */}
          <Handle
            type="source"
            position={Position.Bottom}
            id="L1-out-bottom"
            className="!h-4 !w-4 !bg-brown-600 hover:!bg-brown-400 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '12%', bottom: '-8px' }}
          />
          {/* L2 - Bottom */}
          <Handle
            type="source"
            position={Position.Bottom}
            id="L2-out-bottom"
            className="!h-4 !w-4 !bg-gray-600 hover:!bg-gray-400 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '31%', bottom: '-8px' }}
          />
          {/* L3 - Bottom */}
          <Handle
            type="source"
            position={Position.Bottom}
            id="L3-out-bottom"
            className="!h-4 !w-4 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '50%', bottom: '-8px' }}
          />
          {/* N - Bottom */}
          <Handle
            type="source"
            position={Position.Bottom}
            id="N-out-bottom"
            className="!h-4 !w-4 !bg-blue-500 hover:!bg-blue-300 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '69%', bottom: '-8px' }}
          />
          {/* PE - Side */}
          <Handle
            type="source"
            position={Position.Right}
            id="PE-out"
            className="!h-4 !w-4 !bg-green-600 hover:!bg-green-400 !border-2 !border-green-400 !rounded-full"
            style={{ top: '50%' }}
          />
        </>
      ) : (
        <>
          {/* Single Phase - Top outputs */}
          <Handle
            type="source"
            position={Position.Top}
            id="L-out"
            className="!h-4 !w-4 !bg-gray-600 hover:!bg-gray-400 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '25%', top: '-8px' }}
          />
          <Handle
            type="source"
            position={Position.Top}
            id="N-out"
            className="!h-4 !w-4 !bg-blue-500 hover:!bg-blue-300 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '75%', top: '-8px' }}
          />
          {/* Single Phase - Bottom outputs */}
          <Handle
            type="source"
            position={Position.Bottom}
            id="L-out-bottom"
            className="!h-4 !w-4 !bg-gray-600 hover:!bg-gray-400 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '25%', bottom: '-8px' }}
          />
          <Handle
            type="source"
            position={Position.Bottom}
            id="N-out-bottom"
            className="!h-4 !w-4 !bg-blue-500 hover:!bg-blue-300 !border-2 !border-gray-400 !rounded-full"
            style={{ left: '75%', bottom: '-8px' }}
          />
          {/* PE - Side */}
          <Handle
            type="source"
            position={Position.Right}
            id="PE-out"
            className="!h-4 !w-4 !bg-green-600 hover:!bg-green-400 !border-2 !border-green-400 !rounded-full"
            style={{ top: '50%' }}
          />
        </>
      )}
    </div>
  );
};

export default memo(ACSourceComponent);
