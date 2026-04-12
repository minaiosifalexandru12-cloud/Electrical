import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from '../../lib/utils';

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
  const motorPower = data.motorPower || 3;
  const motorDirection = data.motorDirection || 'STOPPED';

  return (
    <div
      className={cn(
        'group relative w-[140px] transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2',
        isRunning && 'shadow-[0_0_15px_rgba(34,197,94,0.3)]',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 animate-pulse'
      )}
    >
      {/* Motor Symbol (Standard EN 60617) */}
      <div
        className="relative rounded-full overflow-hidden bg-white"
        style={{
          width: '120px',
          height: '120px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          border: '3px solid #333'
        }}
      >
        {/* Circle Background */}
        <div className="absolute inset-2 rounded-full bg-gray-50" />

        {/* M Symbol */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="80" height="80" viewBox="0 0 80 80">
            {/* M Letter */}
            <text 
              x="40" y="55" 
              textAnchor="middle" 
              fontSize="48" 
              fontWeight="bold" 
              fill={isRunning ? '#22c55e' : '#333'}
              fontFamily="Arial"
            >
              M
            </text>
            
            {/* Rotation Arrow */}
            {isRunning && (
              <>
                <path 
                  d="M 65 25 Q 70 40, 60 55" 
                  fill="none" 
                  stroke="#22c55e" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                  style={{ animation: 'spin 1s linear infinite', transformOrigin: 'center' }}
                />
                <polygon points="60,50 65,60 55,55" fill="#22c55e" />
              </>
            )}
          </svg>
        </div>

        {/* Status Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-1 bg-gray-100 rounded px-1.5 py-0.5 border border-gray-400">
            <div
              className={cn(
                'h-2 w-2 rounded-full transition-all',
                isRunning ? 'bg-green-500' : 'bg-gray-400'
              )}
            />
            <span className="text-[6px] font-bold text-gray-700">
              {motorDirection}
            </span>
          </div>
        </div>

        {/* Power Rating */}
        <div className="absolute top-2 right-2">
          <div className="bg-yellow-400 rounded px-1 py-0.5 border border-yellow-600">
            <span className="text-[7px] font-black text-gray-900">{motorPower}kW</span>
          </div>
        </div>
      </div>

      {/* Connection Handles */}
      <Handle
        type="target"
        position={Position.Top}
        id="L1"
        className="!h-3 !w-3 !bg-brown-600 hover:!bg-brown-400 !border-2 !border-gray-400"
        style={{ left: '20%', top: '-8px' }}
      />
      <Handle
        type="target"
        position={Position.Top}
        id="L2"
        className="!h-3 !w-3 !bg-gray-800 hover:!bg-gray-600 !border-2 !border-gray-400"
        style={{ left: '50%', top: '-8px' }}
      />
      <Handle
        type="target"
        position={Position.Top}
        id="L3"
        className="!h-3 !w-3 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-gray-400"
        style={{ left: '80%', top: '-8px' }}
      />
      <Handle
        type="target"
        position={Position.Right}
        id="PE"
        className="!h-3 !w-3 !bg-green-600 hover:!bg-green-400 !border-2 !border-green-400"
        style={{ top: '50%' }}
        title="Împământare (PE) - OBLIGATORIU"
      />

      {/* CSS Animation */}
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
