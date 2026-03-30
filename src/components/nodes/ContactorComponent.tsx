import { memo, Fragment } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { cn } from '../../lib/utils';
import { Zap } from 'lucide-react';

const ContactorComponent = ({ data, selected }: NodeProps<any>) => {
  const isCoilEnergized = data.isCoilEnergized;
  const isPowered = data.isPowered;

  return (
    <div
      className={cn(
        'group relative w-[200px] rounded-lg border-2 transition-all duration-300',
        selected && 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]',
        isCoilEnergized
          ? 'border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.3)]'
          : 'border-gray-600'
      )}
    >
      {/* Main Body */}
      <div
        className="p-4"
        style={{
          background: 'linear-gradient(180deg, #3a3a3a 0%, #2a2a2a 50%, #1f1f1f 100%)',
        }}
      >
        {/* Top Section - Brand */}
        <div className="flex items-center justify-between mb-3">
          <div className="text-[9px] font-bold text-gray-300 tracking-wider">
            SIM-POWER
          </div>
          <div className="text-[8px] text-gray-400 font-semibold">
            CONTACTOR
          </div>
        </div>

        {/* Main Contacts Section (3-phase) */}
        <div className="mb-3">
          <div className="text-[7px] text-gray-500 mb-1.5 uppercase tracking-wider">
            Main Contacts
          </div>
          <div className="flex gap-1.5 justify-center">
            {['L1', 'L2', 'L3'].map((phase) => (
              <div
                key={phase}
                className="flex-1 h-16 rounded relative overflow-hidden"
                style={{
                  background: 'linear-gradient(180deg, #4a4a4a 0%, #353535 100%)',
                  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.3)'
                }}
              >
                {/* Contact Path */}
                <div className="absolute inset-x-0 top-0 bottom-1/2 flex flex-col items-center">
                  {/* Top Terminal */}
                  <div
                    className="w-6 h-3 rounded-sm"
                    style={{
                      background: 'linear-gradient(180deg, #606060 0%, #454545 100%)'
                    }}
                  />
                  
                  {/* Conductor Path */}
                  <div className="w-1 flex-1 bg-gradient-to-b from-gray-500 to-gray-600" />
                </div>

                {/* Moving Contact (animated) */}
                <div
                  className={cn(
                    'absolute left-1/2 -translate-x-1/2 w-4 h-3 rounded transition-all duration-150',
                    isCoilEnergized ? 'bg-green-500' : 'bg-gray-600'
                  )}
                  style={{
                    top: isCoilEnergized ? '45%' : '35%',
                    boxShadow: isCoilEnergized 
                      ? '0 0 8px rgba(34,197,94,0.6)' 
                      : '0 1px 2px rgba(0,0,0,0.3)',
                    transform: `translateX(-50%) ${isCoilEnergized ? 'scale(1.1)' : 'scale(1)'}`
                  }}
                >
                  {/* Contact Point */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-gray-400 shadow-inner" />
                  </div>
                </div>

                {/* Bottom Terminal */}
                <div
                  className="absolute inset-x-0 bottom-0 flex flex-col items-center"
                >
                  <div className="w-1 h-1/2 bg-gradient-to-t from-gray-500 to-gray-600" />
                  <div
                    className="w-6 h-3 rounded-sm"
                    style={{
                      background: 'linear-gradient(180deg, #606060 0%, #454545 100%)'
                    }}
                  />
                </div>

                {/* Phase Label */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8px] font-bold text-gray-400">
                  {phase}
                </div>

                {/* Power Flow Indicator */}
                {isCoilEnergized && isPowered && (
                  <div className="absolute inset-0 bg-green-500/10 animate-pulse" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Coil Section */}
        <div className="mb-3">
          <div className="text-[7px] text-gray-500 mb-1.5 uppercase tracking-wider">
            Coil A1-A2
          </div>
          <div
            className={cn(
              'h-10 rounded-lg flex items-center justify-center gap-2 transition-all duration-200',
              isCoilEnergized ? 'bg-green-900/30' : 'bg-gray-800/50'
            )}
            style={{
              boxShadow: isCoilEnergized 
                ? 'inset 0 0 10px rgba(34,197,94,0.2)' 
                : 'inset 0 2px 4px rgba(0,0,0,0.3)'
            }}
          >
            {/* Coil Symbol */}
            <div className="relative">
              <div
                className={cn(
                  'w-8 h-8 rounded-full border-4 transition-all duration-200',
                  isCoilEnergized 
                    ? 'border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]' 
                    : 'border-gray-600'
                )}
                style={{
                  borderStyle: 'dashed',
                  animation: isCoilEnergized ? 'spin 2s linear infinite' : 'none'
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap 
                  size={16} 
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
                'text-[8px] font-bold transition-colors',
                isCoilEnergized ? 'text-green-400' : 'text-gray-500'
              )}>
                {isCoilEnergized ? 'ENERGIZED' : 'DE-ENERGIZED'}
              </div>
              <div className="text-[7px] text-gray-500">
                {data.coilVoltage || 230}V AC
              </div>
            </div>
          </div>
        </div>

        {/* Auxiliary Contacts */}
        <div>
          <div className="text-[7px] text-gray-500 mb-1.5 uppercase tracking-wider">
            Aux Contacts
          </div>
          <div className="flex gap-2">
            {/* NO Contact */}
            <div className="flex-1 h-8 rounded bg-gray-800/50 flex items-center justify-center">
              <div className="text-center">
                <div className={cn(
                  'text-[7px] font-bold',
                  isCoilEnergized ? 'text-green-400' : 'text-gray-500'
                )}>
                  NO
                </div>
                <div className="text-[6px] text-gray-600">
                  {data.auxContacts?.NO || 0}
                </div>
              </div>
            </div>
            
            {/* NC Contact */}
            <div className="flex-1 h-8 rounded bg-gray-800/50 flex items-center justify-center">
              <div className="text-center">
                <div className={cn(
                  'text-[7px] font-bold',
                  isCoilEnergized ? 'text-red-400' : 'text-gray-500'
                )}>
                  NC
                </div>
                <div className="text-[6px] text-gray-600">
                  {data.auxContacts?.NC || 0}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status LED */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                'h-2.5 w-2.5 rounded-full border-2 transition-all duration-200',
                isCoilEnergized 
                  ? 'border-green-400 bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]' 
                  : 'border-gray-600 bg-gray-700'
              )}
            />
            <span className="text-[7px] text-gray-500">RUN</span>
          </div>
          
          {/* Manual Override Button */}
          <button
            className="px-2 py-1 rounded bg-gray-700 text-[6px] text-gray-400 hover:bg-gray-600 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            MANUAL
          </button>
        </div>
      </div>

      {/* Connection Handles - Main Contacts */}
      {['L1', 'L2', 'L3'].map((phase, i) => (
        <Fragment key={phase}>
          <Handle
            type="target"
            position={Position.Top}
            id={`${phase}-in`}
            className="!h-3 !w-3 !bg-gray-500 hover:!bg-gray-400 !border-2 !border-gray-400"
            style={{ 
              left: `${20 + (i * 30)}%`,
              top: '-6px'
            }}
          />
          <Handle
            type="source"
            position={Position.Bottom}
            id={`${phase}-out`}
            className="!h-3 !w-3 !bg-gray-500 hover:!bg-gray-400 !border-2 !border-gray-400"
            style={{ 
              left: `${20 + (i * 30)}%`,
              bottom: '-6px'
            }}
          />
        </Fragment>
      ))}

      {/* Connection Handles - Coil */}
      <Handle
        type="target"
        position={Position.Left}
        id="coil-a1"
        className="!h-2.5 !w-2.5 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-blue-400"
        style={{ top: '60%' }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="coil-a2"
        className="!h-2.5 !w-2.5 !bg-blue-600 hover:!bg-blue-400 !border-2 !border-blue-400"
        style={{ top: '75%' }}
      />

      {/* CSS for spinning animation */}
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
