import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from '../../lib/utils';
import { Zap } from 'lucide-react';

interface ACSourceComponentProps {
  data: any;
  selected?: boolean;
  isHighlighted?: boolean;
}

const ACSourceComponent = ({ data, selected, isHighlighted }: ACSourceComponentProps) => {
  const isPowered = data.isPowered !== false;
  const isThreePhase = data.isThreePhase !== false;

  return (
    <div
      className={cn(
        'group relative w-[120px] transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2',
        isPowered && 'shadow-[0_0_15px_rgba(234,179,8,0.3)]',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 animate-pulse'
      )}
    >
      {/* AC Source Symbol (Standard EN 60617) */}
      <div
        className="relative rounded-full overflow-hidden bg-white"
        style={{
          width: '100px',
          height: '100px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          border: '3px solid #333'
        }}
      >
        {/* Circle Background */}
        <div className="absolute inset-2 rounded-full bg-gray-50" />

        {/* AC Wave Symbol */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="60" height="60" viewBox="0 0 60 60">
            {/* AC Wave */}
            <path 
              d="M 10 30 Q 20 15, 30 30 Q 40 45, 50 30" 
              fill="none" 
              stroke={isPowered ? '#eab308' : '#333'} 
              strokeWidth="3" 
              strokeLinecap="round"
              style={{ transition: 'stroke 0.3s ease' }}
            />
            
            {/* Phase Labels */}
            {isThreePhase && (
              <>
                <text x="30" y="15" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#333">3~</text>
              </>
            )}
          </svg>
        </div>

        {/* Voltage/Frequency */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
          <div className="bg-gray-100 rounded px-1.5 py-0.5 border border-gray-400">
            <span className="text-[7px] font-bold text-gray-900">
              {isThreePhase ? '400V' : '230V'}
            </span>
          </div>
        </div>

        {/* Status LED */}
        <div className="absolute top-2 right-2">
          <div
            className={cn(
              'h-2.5 w-2.5 rounded-full border-2 transition-all',
              isPowered 
                ? 'border-green-400 bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.6)]' 
                : 'border-gray-400 bg-gray-400'
            )}
          />
        </div>

        {/* Warning Label */}
        <div className="absolute top-2 left-2">
          <div className="bg-yellow-400 rounded px-1 py-0.5 border border-yellow-600">
            <Zap size={10} className="text-gray-900" />
          </div>
        </div>
      </div>

      {/* Connection Handles */}
      {isThreePhase ? (
        <>
          <Handle
            type="source"
            position={Position.Top}
            id="L1-out"
            className="!h-3 !w-3 !bg-brown-600 hover:!bg-brown-400 !border-2 !border-gray-400"
            style={{ left: '15%', top: '-6px' }}
          />
          <Handle
            type="source"
            position={Position.Top}
            id="L2-out"
            className="!h-3 !w-3 !bg-gray-800 hover:!bg-gray-600 !border-2 !border-gray-400"
            style={{ left: '38%', top: '-6px' }}
          />
          <Handle
            type="source"
            position={Position.Top}
            id="L3-out"
            className="!h-3 !w-3 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-gray-400"
            style={{ left: '62%', top: '-6px' }}
          />
          <Handle
            type="source"
            position={Position.Top}
            id="N-out"
            className="!h-3 !w-3 !bg-blue-500 hover:!bg-blue-300 !border-2 !border-gray-400"
            style={{ left: '85%', top: '-6px' }}
          />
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
          <Handle
            type="source"
            position={Position.Top}
            id="L-out"
            className="!h-3 !w-3 !bg-gray-800 hover:!bg-gray-600 !border-2 !border-gray-400"
            style={{ left: '25%', top: '-6px' }}
          />
          <Handle
            type="source"
            position={Position.Top}
            id="N-out"
            className="!h-3 !w-3 !bg-blue-500 hover:!bg-blue-300 !border-2 !border-gray-400"
            style={{ left: '75%', top: '-6px' }}
          />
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
