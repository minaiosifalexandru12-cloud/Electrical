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
        'group relative w-[120px] transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2',
        isTripped && 'animate-pulse',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 animate-pulse'
      )}
    >
      {/* Main Body - Simple Rectangle */}
      <div
        className="relative rounded-md overflow-hidden"
        style={{
          background: '#ffffff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          border: '2px solid #333'
        }}
      >
        {/* Top Terminal Labels */}
        <div className="flex border-b-2 border-gray-800">
          <div className="flex-1 p-1.5 text-center border-r border-gray-800 bg-gray-100">
            <span className="text-[10px] font-bold text-gray-900">L</span>
          </div>
          <div className="flex-1 p-1.5 text-center bg-blue-50">
            <span className="text-[10px] font-bold text-blue-700">N</span>
          </div>
        </div>

        {/* Switch Symbol Area */}
        <div 
          className="relative h-20 flex items-center justify-center"
          onClick={handleSwitchClick}
        >
          {/* Switch Symbol (Standard EN 60617) */}
          <svg width="80" height="60" viewBox="0 0 80 60">
            {/* Contact Points */}
            <circle cx="15" cy="15" r="3" fill={isActive && !isTripped ? '#22c55e' : '#ef4444'} stroke="#333" strokeWidth="2" />
            <circle cx="65" cy="45" r="3" fill={isActive && !isTripped ? '#22c55e' : '#ef4444'} stroke="#333" strokeWidth="2" />
            
            {/* Switch Lever */}
            <line 
              x1="15" y1="15" x2={isActive && !isTripped ? "60" : "55"} y2={isActive && !isTripped ? "40" : "20"} 
              stroke="#333" strokeWidth="3" strokeLinecap="round"
              style={{ transition: 'all 0.2s ease' }}
            />
            
            {/* Arc Symbol (RCBO) */}
            <path d="M 40 30 Q 50 20, 60 30" fill="none" stroke="#333" strokeWidth="1.5" />
            
            {/* Thermal/Magnetic Symbol */}
            <rect x="35" y="25" width="10" height="5" fill="none" stroke="#333" strokeWidth="1.5" />
            <path d="M 35 30 Q 30 35, 35 40" fill="none" stroke="#333" strokeWidth="1.5" />
          </svg>

          {/* Status Indicator */}
          <div className="absolute top-1 right-1">
            <div
              className={cn(
                'h-2.5 w-2.5 rounded-full transition-all',
                isTripped ? 'bg-red-500 animate-pulse' : 
                isPowered && isActive ? 'bg-green-500' : 'bg-gray-400'
              )}
            />
          </div>
        </div>

        {/* Rating Badge */}
        <div className="flex items-center justify-between p-2 border-t-2 border-gray-800 bg-gray-50">
          <div className="text-[11px] font-black text-gray-900">
            C{ratedCurrent}
          </div>
          <div className="text-[8px] text-blue-700 font-semibold">
            {sensitivity}mA
          </div>
        </div>

        {/* Error Overlay */}
        {hasError && (
          <div className="absolute inset-0 bg-orange-500/20 rounded-md pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        )}

        {/* Trip Overlay */}
        {isTripped && (
          <div className="absolute inset-0 bg-red-600/10 rounded-md pointer-events-none">
            <div className="absolute top-1 right-1">
              <div className="bg-red-600 text-white px-1.5 py-0.5 rounded text-[6px] font-black">
                TRIP
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Connection Handles */}
      <Handle
        type="target"
        position={Position.Top}
        id="L-in"
        className="!h-3 !w-3 !bg-gray-800 hover:!bg-gray-600 !border-2 !border-gray-400"
        style={{ left: '25%', top: '-6px' }}
      />
      <Handle
        type="target"
        position={Position.Top}
        id="N-in"
        className="!h-3 !w-3 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-gray-400"
        style={{ left: '75%', top: '-6px' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="L-out"
        className="!h-3 !w-3 !bg-gray-800 hover:!bg-gray-600 !border-2 !border-gray-400"
        style={{ left: '25%', bottom: '-6px' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="N-out"
        className="!h-3 !w-3 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-gray-400"
        style={{ left: '75%', bottom: '-6px' }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="PE-in"
        className="!h-2.5 !w-2.5 !bg-green-600 hover:!bg-green-400 !border-2 !border-green-400"
        style={{ top: '50%' }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="PE-out"
        className="!h-2.5 !w-2.5 !bg-green-600 hover:!bg-green-400 !border-2 !border-green-400"
        style={{ top: '50%' }}
      />
    </div>
  );
};

export default memo(RCBOComponent);
