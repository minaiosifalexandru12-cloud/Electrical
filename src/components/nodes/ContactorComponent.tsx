import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from '../../lib/utils';
import { Zap } from 'lucide-react';

interface ContactorComponentProps {
  data: any;
  selected?: boolean;
  id: string;
  isHighlighted?: boolean;
}

const ContactorComponent = ({ data, selected, isHighlighted }: ContactorComponentProps) => {
  const isCoilEnergized = data.isCoilEnergized;
  const mainContacts = data.mainContacts || 3;

  return (
    <div
      className={cn(
        'group relative w-[160px] transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2',
        isCoilEnergized && 'shadow-[0_0_15px_rgba(34,197,94,0.3)]',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 animate-pulse'
      )}
    >
      {/* Main Body - Simple Rectangle */}
      <div
        className="relative rounded-md overflow-hidden bg-white"
        style={{
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          border: '2px solid #333'
        }}
      >
        {/* Top Label */}
        <div className="p-2 border-b-2 border-gray-800 bg-gray-100 flex items-center justify-between">
          <span className="text-[9px] font-bold text-gray-700 uppercase">Contactor</span>
          <Zap size={14} className={cn(
            isCoilEnergized ? 'text-green-500' : 'text-gray-400'
          )} />
        </div>

        {/* Main Contacts (3 Lines Symbol) */}
        <div className="p-3 flex gap-3 justify-center">
          {['L1', 'L2', 'L3'].slice(0, mainContacts).map((phase) => (
            <div key={phase} className="flex flex-col items-center">
              {/* Contact Symbol (Normally Open) */}
              <svg width="24" height="40" viewBox="0 0 24 40">
                {/* Top Contact */}
                <circle cx="12" cy="6" r="2" fill="#333" />
                <circle cx="12" cy="34" r="2" fill="#333" />
                
                {/* Contact Line (Open or Closed) */}
                <line 
                  x1="12" y1="6" x2={isCoilEnergized ? "12" : "18"} y2={isCoilEnergized ? "34" : "12"} 
                  stroke="#333" strokeWidth="2" strokeLinecap="round"
                  style={{ transition: 'all 0.15s ease' }}
                />
                
                {/* Closed Indicator */}
                {isCoilEnergized && (
                  <circle cx="12" cy="20" r="2" fill="#22c55e" />
                )}
              </svg>
              <span className="text-[7px] font-bold text-gray-600 mt-1">{phase}</span>
            </div>
          ))}
        </div>

        {/* Coil Symbol */}
        <div className="p-2 border-t-2 border-gray-800 bg-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Coil Rectangle Symbol */}
            <div 
              className={cn(
                'w-5 h-3 border-2 border-gray-800 transition-all',
                isCoilEnergized ? 'bg-green-200' : 'bg-gray-200'
              )}
            />
            <span className="text-[7px] text-gray-600">Coil A1-A2</span>
          </div>
          <div
            className={cn(
              'h-2.5 w-2.5 rounded-full transition-all',
              isCoilEnergized ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
            )}
          />
        </div>
      </div>

      {/* Connection Handles - Main Contacts */}
      {['L1', 'L2', 'L3'].slice(0, mainContacts).map((phase, i) => (
        <Handle
          key={phase}
          type="target"
          position={Position.Top}
          id={`${phase}-in`}
          className="!h-3 !w-3 !bg-gray-800 hover:!bg-gray-600 !border-2 !border-gray-400"
          style={{ left: `${20 + (i * 30)}%`, top: '-6px' }}
        />
      ))}
      {['L1', 'L2', 'L3'].slice(0, mainContacts).map((phase, i) => (
        <Handle
          key={phase}
          type="source"
          position={Position.Bottom}
          id={`${phase}-out`}
          className="!h-3 !w-3 !bg-gray-800 hover:!bg-gray-600 !border-2 !border-gray-400"
          style={{ left: `${20 + (i * 30)}%`, bottom: '-6px' }}
        />
      ))}

      {/* Coil Handles */}
      <Handle
        type="target"
        position={Position.Left}
        id="coil-a1"
        className="!h-2.5 !w-2.5 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-blue-400"
        style={{ top: '50%' }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="coil-a2"
        className="!h-2.5 !w-2.5 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-blue-400"
        style={{ top: '65%' }}
      />
    </div>
  );
};

export default memo(ContactorComponent);
