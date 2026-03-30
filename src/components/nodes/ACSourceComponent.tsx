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
        'group relative w-[160px] transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2 ring-offset-bg-primary',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 animate-pulse',
        isPowered && 'shadow-[0_0_20px_rgba(234,179,8,0.3)]'
      )}
    >
      {/* Main Body - Industrial Gray */}
      <div
        className="relative rounded-lg"
        style={{
          background: 'linear-gradient(180deg, #4a5568 0%, #2d3748 50%, #1a202c 100%)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.1)'
        }}
      >
        {/* Top Section - Brand */}
        <div className="p-3 pb-2 border-b border-gray-600/50">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[9px] font-bold text-gray-300 tracking-wider">
              SIM-POWER
            </div>
            <Zap size={16} className={cn(
              'transition-all',
              isPowered ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]' : 'text-gray-600'
            )} />
          </div>
          
          <div className="text-center">
            <div className="text-[10px] font-black text-gray-200 uppercase tracking-wider">
              {isThreePhase ? '3-Phase AC' : '1-Phase AC'}
            </div>
            <div className="text-[8px] text-gray-400">
              {isThreePhase ? '400V 50Hz' : '230V 50Hz'}
            </div>
          </div>
        </div>

        {/* Middle Section - Terminals */}
        <div className="p-3">
          {isThreePhase ? (
            /* Three Phase Terminals */
            <div className="space-y-2">
              {['L1', 'L2', 'L3', 'N', 'PE'].map((phase) => (
                <div key={phase} className="flex items-center gap-2">
                  <div className="flex-1 flex items-center justify-between">
                    <span className={cn(
                      'text-[8px] font-bold',
                      phase === 'L1' ? 'text-brown-400' :
                      phase === 'L2' ? 'text-gray-300' :
                      phase === 'L3' ? 'text-blue-400' :
                      phase === 'N' ? 'text-blue-500' : 'text-green-400'
                    )}>
                      {phase}
                    </span>
                    <div
                      className={cn(
                        'w-4 h-4 rounded-full border-2 transition-all',
                        isPowered
                          ? phase === 'PE' 
                            ? 'border-green-400 bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]'
                            : 'border-yellow-400 bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]'
                          : 'border-gray-600 bg-gray-700'
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Single Phase Terminals */
            <div className="space-y-3">
              {['L', 'N', 'PE'].map((phase) => (
                <div key={phase} className="flex items-center justify-between">
                  <span className={cn(
                    'text-[9px] font-bold',
                    phase === 'L' ? 'text-gray-300' :
                    phase === 'N' ? 'text-blue-400' : 'text-green-400'
                  )}>
                    {phase === 'L' ? 'Fază (L)' : phase === 'N' ? 'Neutru (N)' : 'Împământare (PE)'}
                  </span>
                  <div
                    className={cn(
                      'w-5 h-5 rounded-full border-2 transition-all',
                      isPowered
                        ? phase === 'PE' 
                          ? 'border-green-400 bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]'
                          : 'border-yellow-400 bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]'
                        : 'border-gray-600 bg-gray-700'
                    )}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Section - Status */}
        <div className="p-2 pt-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div
                className={cn(
                  'h-2.5 w-2.5 rounded-full border transition-all',
                  isPowered 
                    ? 'border-green-400 bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.6)]' 
                    : 'border-gray-600 bg-gray-700'
                )}
              />
              <span className="text-[6px] text-gray-400">PWR</span>
            </div>
            <div className="text-[7px] text-gray-500">
              {isThreePhase ? 'TN-C-S' : '230V'}
            </div>
          </div>
        </div>

        {/* Voltage/Frequency Info */}
        <div className="px-3 pb-3">
          <div className="rounded bg-black/30 p-2 text-center">
            <div className="text-[8px] font-bold text-gray-300">
              {isThreePhase ? '3×230/400V' : '230V'}
            </div>
            <div className="text-[7px] text-gray-500">
              50Hz
            </div>
          </div>
        </div>
      </div>

      {/* Connection Handles - Three Phase */}
      {isThreePhase ? (
        <>
          {/* L1 - Top */}
          <Handle
            type="source"
            position={Position.Top}
            id="L1-out"
            className="!h-3 !w-3 !bg-brown-600 hover:!bg-brown-400 !border-2 !border-gray-400"
            style={{ left: '15%', top: '-6px' }}
          />
          {/* L2 - Top */}
          <Handle
            type="source"
            position={Position.Top}
            id="L2-out"
            className="!h-3 !w-3 !bg-gray-500 hover:!bg-gray-300 !border-2 !border-gray-400"
            style={{ left: '35%', top: '-6px' }}
          />
          {/* L3 - Top */}
          <Handle
            type="source"
            position={Position.Top}
            id="L3-out"
            className="!h-3 !w-3 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-gray-400"
            style={{ left: '55%', top: '-6px' }}
          />
          {/* N - Top */}
          <Handle
            type="source"
            position={Position.Top}
            id="N-out"
            className="!h-3 !w-3 !bg-blue-400 hover:!bg-blue-300 !border-2 !border-gray-400"
            style={{ left: '75%', top: '-6px' }}
          />
          {/* L1 - Bottom (for flexible routing) */}
          <Handle
            type="source"
            position={Position.Bottom}
            id="L1-out-bottom"
            className="!h-3 !w-3 !bg-brown-600 hover:!bg-brown-400 !border-2 !border-gray-400"
            style={{ left: '15%', bottom: '-6px' }}
          />
          {/* L2 - Bottom */}
          <Handle
            type="source"
            position={Position.Bottom}
            id="L2-out-bottom"
            className="!h-3 !w-3 !bg-gray-500 hover:!bg-gray-300 !border-2 !border-gray-400"
            style={{ left: '35%', bottom: '-6px' }}
          />
          {/* L3 - Bottom */}
          <Handle
            type="source"
            position={Position.Bottom}
            id="L3-out-bottom"
            className="!h-3 !w-3 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-gray-400"
            style={{ left: '55%', bottom: '-6px' }}
          />
          {/* N - Bottom */}
          <Handle
            type="source"
            position={Position.Bottom}
            id="N-out-bottom"
            className="!h-3 !w-3 !bg-blue-400 hover:!bg-blue-300 !border-2 !border-gray-400"
            style={{ left: '75%', bottom: '-6px' }}
          />
          {/* PE - Side */}
          <Handle
            type="source"
            position={Position.Right}
            id="PE-out"
            className="!h-3 !w-3 !bg-green-600 hover:!bg-green-400 !border-2 !border-green-400"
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
            className="!h-3 !w-3 !bg-gray-500 hover:!bg-gray-300 !border-2 !border-gray-400"
            style={{ left: '30%', top: '-6px' }}
          />
          <Handle
            type="source"
            position={Position.Top}
            id="N-out"
            className="!h-3 !w-3 !bg-blue-400 hover:!bg-blue-300 !border-2 !border-gray-400"
            style={{ left: '70%', top: '-6px' }}
          />
          {/* Single Phase - Bottom outputs (for flexible routing) */}
          <Handle
            type="source"
            position={Position.Bottom}
            id="L-out-bottom"
            className="!h-3 !w-3 !bg-gray-500 hover:!bg-gray-300 !border-2 !border-gray-400"
            style={{ left: '30%', bottom: '-6px' }}
          />
          <Handle
            type="source"
            position={Position.Bottom}
            id="N-out-bottom"
            className="!h-3 !w-3 !bg-blue-400 hover:!bg-blue-300 !border-2 !border-gray-400"
            style={{ left: '70%', bottom: '-6px' }}
          />
          {/* PE - Side */}
          <Handle
            type="source"
            position={Position.Right}
            id="PE-out"
            className="!h-3 !w-3 !bg-green-600 hover:!bg-green-400 !border-2 !border-green-400"
            style={{ top: '50%' }}
          />
        </>
      )}
    </div>
  );
};

export default memo(ACSourceComponent);
