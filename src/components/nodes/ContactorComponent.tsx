import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from '../../lib/utils';
import { Zap } from 'lucide-react';

interface ContactorComponentProps {
  data: any;
  selected?: boolean;
  id: string;
  onToggle?: (id: string) => void;
  isHighlighted?: boolean;
}

const ContactorComponent = ({ data, selected, isHighlighted }: ContactorComponentProps) => {
  const isCoilEnergized = data.isCoilEnergized;
  const isPowered = data.isPowered;
  const coilVoltage = data.coilVoltage || 230;
  const mainContacts = data.mainContacts || 3;
  const auxContacts = data.auxContacts || { NO: 1, NC: 1 };

  return (
    <div
      className={cn(
        'group relative w-[220px] transition-all duration-300 select-none',
        selected && 'ring-2 ring-blue-500 ring-offset-2 ring-offset-bg-primary',
        isCoilEnergized && 'shadow-[0_0_25px_rgba(34,197,94,0.3)]',
        isHighlighted && 'ring-4 ring-accent-orange ring-offset-2 ring-offset-bg-primary animate-pulse shadow-[0_0_30px_rgba(249,115,22,0.6)]'
      )}
    >
      {/* Main Body - Dark Industrial Housing */}
      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #3a3a3a 0%, #2a2a2a 50%, #1f1f1f 100%)',
          boxShadow: `
            0 12px 32px rgba(0,0,0,0.5),
            0 4px 12px rgba(0,0,0,0.4),
            inset 0 2px 4px rgba(255,255,255,0.1),
            inset 0 -2px 4px rgba(0,0,0,0.2)
          `,
          border: '2px solid #4a4a4a'
        }}
      >
        {/* Top Section - Brand */}
        <div className="p-4 pb-3 border-b border-gray-700/50">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[10px] font-bold text-gray-300 tracking-wider uppercase">
              SIM-POWER
            </div>
            <Zap size={18} className={cn(
              'transition-all duration-300',
              isCoilEnergized ? 'text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.8)]' : 'text-gray-700'
            )} />
          </div>
          
          <div className="text-center">
            <div className="text-[11px] font-black text-gray-200 uppercase tracking-wider">
              Power Contactor
            </div>
            <div className="text-[8px] text-gray-400">
              {mainContacts}-Pole • {coilVoltage}V Coil
            </div>
          </div>
        </div>

        {/* Middle Section - Main Contacts */}
        <div className="p-4">
          <div className="text-[8px] text-gray-500 mb-3 uppercase tracking-wider font-semibold">
            Main Contacts
          </div>
          <div className="flex gap-2 justify-center mb-4">
            {['L1', 'L2', 'L3'].slice(0, mainContacts).map((phase) => (
              <div
                key={phase}
                className="flex-1 h-20 rounded-lg relative overflow-hidden"
                style={{
                  background: 'linear-gradient(180deg, #4a4a4a 0%, #353535 100%)',
                  boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.4)'
                }}
              >
                {/* Top Terminal */}
                <div className="absolute inset-x-0 top-0 flex flex-col items-center">
                  <div 
                    className="w-8 h-4 rounded-sm"
                    style={{
                      background: 'linear-gradient(180deg, #606060 0%, #454545 100%)',
                      boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.4)'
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

                {/* Conductor Path */}
                <div className="absolute inset-x-0 top-4 bottom-1/2 flex flex-col items-center">
                  <div className="w-1.5 flex-1 bg-gradient-to-b from-gray-500 to-gray-600" />
                </div>

                {/* Moving Contact (Animated) */}
                <div
                  className={cn(
                    'absolute left-1/2 -translate-x-1/2 w-5 h-4 rounded transition-all duration-150',
                    isCoilEnergized ? 'bg-green-500' : 'bg-gray-600'
                  )}
                  style={{
                    top: isCoilEnergized ? '48%' : '38%',
                    boxShadow: isCoilEnergized 
                      ? '0 0 10px rgba(34,197,94,0.6)' 
                      : '0 1px 3px rgba(0,0,0,0.4)',
                    transform: `translateX(-50%) ${isCoilEnergized ? 'scale(1.1)' : 'scale(1)'}`
                  }}
                >
                  {/* Contact Point */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-gray-400 shadow-inner" />
                  </div>
                </div>

                {/* Bottom Terminal */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
                  <div className="w-1.5 h-1/2 bg-gradient-to-t from-gray-500 to-gray-600" />
                  <div 
                    className="w-8 h-4 rounded-sm"
                    style={{
                      background: 'linear-gradient(180deg, #606060 0%, #454545 100%)',
                      boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.4)'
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

                {/* Phase Label */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[9px] font-bold text-gray-400">
                  {phase}
                </div>

                {/* Power Flow Indicator */}
                {isCoilEnergized && isPowered && (
                  <div className="absolute inset-0 bg-green-500/10 animate-pulse" />
                )}
              </div>
            ))}
          </div>

          {/* Coil Section */}
          <div className="mb-4">
            <div className="text-[8px] text-gray-500 mb-2 uppercase tracking-wider font-semibold">
              Coil A1-A2
            </div>
            <div 
              className={cn(
                'h-12 rounded-lg flex items-center justify-center gap-3 transition-all duration-200',
                isCoilEnergized ? 'bg-green-900/30' : 'bg-gray-800/50'
              )}
              style={{
                boxShadow: isCoilEnergized 
                  ? 'inset 0 0 15px rgba(34,197,94,0.2)' 
                  : 'inset 0 2px 6px rgba(0,0,0,0.4)'
              }}
            >
              {/* Coil Symbol */}
              <div className="relative">
                <div
                  className={cn(
                    'w-10 h-10 rounded-full border-4 transition-all duration-200',
                    isCoilEnergized 
                      ? 'border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.6)]' 
                      : 'border-gray-600'
                  )}
                  style={{
                    borderStyle: 'dashed',
                    animation: isCoilEnergized ? 'spin 2s linear infinite' : 'none'
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Zap 
                    size={18} 
                    className={cn(
                      'transition-all duration-200',
                      isCoilEnergized ? 'text-green-400' : 'text-gray-600'
                    )}
                  />
                </div>
              </div>
              
              {/* Coil Status */}
              <div className="text-center">
                <div className={cn(
                  'text-[9px] font-bold transition-colors',
                  isCoilEnergized ? 'text-green-400' : 'text-gray-500'
                )}>
                  {isCoilEnergized ? 'ENERGIZED' : 'DE-ENERGIZED'}
                </div>
                <div className="text-[7px] text-gray-500">
                  {coilVoltage}V AC
                </div>
              </div>
            </div>
          </div>

          {/* Auxiliary Contacts */}
          <div>
            <div className="text-[8px] text-gray-500 mb-2 uppercase tracking-wider font-semibold">
              Aux Contacts
            </div>
            <div className="flex gap-2">
              {/* NO Contact */}
              <div className="flex-1 h-10 rounded-lg bg-gray-800/50 flex items-center justify-center">
                <div className="text-center">
                  <div className={cn(
                    'text-[8px] font-bold',
                    isCoilEnergized ? 'text-green-400' : 'text-gray-500'
                  )}>
                    NO
                  </div>
                  <div className="text-[7px] text-gray-600">
                    {auxContacts.NO}
                  </div>
                </div>
              </div>
              
              {/* NC Contact */}
              <div className="flex-1 h-10 rounded-lg bg-gray-800/50 flex items-center justify-center">
                <div className="text-center">
                  <div className={cn(
                    'text-[8px] font-bold',
                    isCoilEnergized ? 'text-red-400' : 'text-gray-500'
                  )}>
                    NC
                  </div>
                  <div className="text-[7px] text-gray-600">
                    {auxContacts.NC}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status LED & Manual Button */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div
                className={cn(
                  'h-3.5 w-3.5 rounded-full border-3 transition-all duration-200',
                  isCoilEnergized 
                    ? 'border-green-400 bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.8)]' 
                    : 'border-gray-600 bg-gray-700'
                )}
              />
              <span className="text-[7px] text-gray-500 font-semibold">RUN</span>
            </div>
            
            {/* Manual Override Button */}
            <button
              className="px-3 py-1.5 rounded-md bg-gray-700 text-[7px] text-gray-400 hover:bg-gray-600 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              MANUAL
            </button>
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

      {/* Connection Handles - Main Contacts */}
      {['L1', 'L2', 'L3'].slice(0, mainContacts).map((phase, i) => (
        <Handle
          key={phase}
          type="target"
          position={Position.Top}
          id={`${phase}-in`}
          className="!h-4 !w-4 !bg-gray-600 hover:!bg-gray-400 !border-2 !border-gray-400 !rounded-full"
          style={{ left: `${15 + (i * 30)}%`, top: '-8px' }}
        />
      ))}
      {['L1', 'L2', 'L3'].slice(0, mainContacts).map((phase, i) => (
        <Handle
          key={phase}
          type="source"
          position={Position.Bottom}
          id={`${phase}-out`}
          className="!h-4 !w-4 !bg-gray-600 hover:!bg-gray-400 !border-2 !border-gray-400 !rounded-full"
          style={{ left: `${15 + (i * 30)}%`, bottom: '-8px' }}
        />
      ))}

      {/* Connection Handles - Coil */}
      <Handle
        type="target"
        position={Position.Left}
        id="coil-a1"
        className="!h-3.5 !w-3.5 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-blue-400 !rounded-full"
        style={{ top: '55%' }}
        title="Coil A1"
      />
      <Handle
        type="target"
        position={Position.Left}
        id="coil-a2"
        className="!h-3.5 !w-3.5 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-blue-400 !rounded-full"
        style={{ top: '70%' }}
        title="Coil A2"
      />

      {/* Connection Handles - Aux Contacts */}
      <Handle
        type="source"
        position={Position.Right}
        id="aux-no"
        className="!h-3 !w-3 !bg-green-700 hover:!bg-green-400 !border-2 !border-green-400 !rounded-full"
        style={{ top: '65%' }}
        title="Aux NO"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="aux-nc"
        className="!h-3 !w-3 !bg-red-700 hover:!bg-red-400 !border-2 !border-red-400 !rounded-full"
        style={{ top: '80%' }}
        title="Aux NC"
      />

      {/* CSS for coil spin animation */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default memo(ContactorComponent);
