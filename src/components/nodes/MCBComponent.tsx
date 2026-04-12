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
  const width = poles * 36;

  return (
    <div
      className={cn(
        'group relative transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2',
        isTripped && 'animate-pulse',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 animate-pulse'
      )}
      style={{ width: `${width + 20}px` }}
    >
      {/* Main Body - Simple Rectangle per Pole */}
      <div className="flex rounded-md overflow-hidden" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
        {[...Array(poles)].map((_, poleIndex) => (
          <div 
            key={poleIndex}
            className="flex-1 bg-white border-2 border-gray-800 overflow-hidden"
          >
            {/* Top Terminal */}
            <div className="h-6 flex items-center justify-center border-b-2 border-gray-800 bg-gray-100">
              <div className="w-4 h-4 rounded-full bg-gray-800 shadow-inner" />
            </div>

            {/* Switch Symbol (Standard EN 60617) */}
            <div 
              className="relative h-14 flex items-center justify-center cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                if (onToggle) onToggle(id);
              }}
            >
              <svg width="28" height="40" viewBox="0 0 28 40">
                {/* Contact Points */}
                <circle cx="14" cy="8" r="2" fill={isActive && !isTripped ? '#22c55e' : '#ef4444'} stroke="#333" strokeWidth="1.5" />
                <circle cx="14" cy="32" r="2" fill={isActive && !isTripped ? '#22c55e' : '#ef4444'} stroke="#333" strokeWidth="1.5" />
                
                {/* Switch Lever */}
                <line 
                  x1="14" y1="8" x2={isActive && !isTripped ? "22" : "20"} y2={isActive && !isTripped ? "30" : "12"} 
                  stroke="#333" strokeWidth="2" strokeLinecap="round"
                  style={{ transition: 'all 0.2s ease' }}
                />
                
                {/* Thermal Symbol (Bimetal) */}
                <path d="M 8 18 Q 14 15, 20 18" fill="none" stroke="#333" strokeWidth="1" />
              </svg>

              {/* Status LED */}
              <div className="absolute top-1 right-1">
                <div
                  className={cn(
                    'h-2 w-2 rounded-full transition-all',
                    isTripped ? 'bg-red-500 animate-pulse' : 
                    isPowered && isActive ? 'bg-green-500' : 'bg-gray-400'
                  )}
                />
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center justify-center p-1 border-t-2 border-gray-800 bg-gray-50">
              <span className="text-[10px] font-black text-gray-900">{tripCurve}{ratedCurrent}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Connection Handles */}
      {[...Array(poles)].map((_, i) => (
        <Fragment key={i}>
          <Handle
            type="target"
            position={Position.Top}
            id={`L${i + 1}-in`}
            className="!h-3 !w-3 !bg-gray-800 hover:!bg-gray-600 !border-2 !border-gray-400"
            style={{ left: `${15 + (i * (36 / poles))}%`, top: '-6px' }}
          />
          <Handle
            type="source"
            position={Position.Bottom}
            id={`L${i + 1}-out`}
            className="!h-3 !w-3 !bg-gray-800 hover:!bg-gray-600 !border-2 !border-gray-400"
            style={{ left: `${15 + (i * (36 / poles))}%`, bottom: '-6px' }}
          />
        </Fragment>
      ))}
    </div>
  );
};

export default memo(MCBComponent);
