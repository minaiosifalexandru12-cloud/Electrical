import { Node, Edge } from '@xyflow/react';
import { ComponentData, WireData, WireType, WireMaterial, MCBType, RCDType, ElectricalError } from '../types/electrical';
import { getErrorDetails } from '../lib/electricalUtils';
import {
  Settings2,
  Trash2,
  Activity,
  Clock,
  Zap,
  ShieldAlert,
  RotateCw,
  HelpCircle,
  Thermometer,
  ZapOff,
  AlertTriangle,
  Cpu,
  Power,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';

interface PropertiesPanelProps {
  selectedNode: Node<ComponentData> | null;
  selectedEdge: Edge<WireData> | null;
  globalErrors?: ElectricalError[];
  onUpdateNode: (id: string, data: Partial<ComponentData>) => void;
  onUpdateEdge: (id: string, data: Partial<WireData>) => void;
  onDeleteNode: (id: string) => void;
  onDeleteEdge: (id: string) => void;
  forceShowErrors?: boolean;
  onCloseErrors?: () => void;
}

const PropertiesPanel = ({
  selectedNode,
  selectedEdge,
  globalErrors = [],
  onUpdateNode,
  onUpdateEdge,
  onDeleteNode,
  onDeleteEdge,
  forceShowErrors = false,
  onCloseErrors
}: PropertiesPanelProps) => {
  if (!selectedNode && !selectedEdge) {
    // Show errors panel if forced
    if (forceShowErrors && globalErrors && globalErrors.length > 0) {
      return (
        <div className="flex h-full w-80 flex-col border-l border-border-secondary bg-bg-card">
          <div className="flex h-14 items-center gap-3 border-b border-border-secondary px-5">
            <ShieldAlert size={18} className="text-accent-orange" />
            <span className="text-sm font-bold uppercase tracking-widest text-text-primary">
              Defecțiuni ({globalErrors.length})
            </span>
            <button
              onClick={onCloseErrors}
              className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-bg-tertiary hover:text-text-primary transition-all"
            >
              <X size={18} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-industrial-800 scrollbar-track-transparent">
            {globalErrors.map((error: any, idx: number) => {
              const errorInfo = getErrorDetails(error.type);
              return (
                <div key={idx} className="mb-4 rounded-xl border-2 border-accent-orange/30 bg-accent-orange/10 overflow-hidden">
                  <div className="bg-accent-orange/20 px-4 py-3 border-b border-accent-orange/30">
                    <div className="flex items-center gap-2">
                      <AlertTriangle size={16} className="text-accent-orange" />
                      <div>
                        <p className="text-[11px] font-black text-accent-orange uppercase tracking-wider">
                          {errorInfo.title}
                        </p>
                        <p className="text-[9px] text-orange-300/80">{error.message}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] text-text-muted uppercase">Severitate</span>
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[8px] font-bold uppercase",
                        error.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400' :
                        error.severity === 'WARNING' ? 'bg-orange-500/20 text-orange-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      )}>
                        {error.severity}
                      </span>
                    </div>
                    {error.component && (
                      <div className="rounded-lg bg-bg-secondary p-2">
                        <span className="text-[9px] text-text-muted uppercase">Componentă:</span>
                        <p className="text-[10px] font-bold text-text-primary">{error.component}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-[9px] font-bold text-text-muted uppercase mb-1">Descriere</p>
                      <p className="text-[10px] text-text-secondary leading-relaxed">
                        {errorInfo.description}
                      </p>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-text-muted uppercase mb-1">Cauze Posibile</p>
                      <ul className="space-y-0.5">
                        {errorInfo.causes.map((cause: string, i: number) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-[8px] text-accent-orange mt-0.5">•</span>
                            <span className="text-[9px] text-text-secondary">{cause}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-text-muted uppercase mb-1">Soluții de Remediere</p>
                      <ol className="space-y-0.5">
                        {errorInfo.solutions.map((solution: string, i: number) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-[8px] text-accent-green mt-0.5 font-bold">{i + 1}.</span>
                            <span className="text-[9px] text-text-secondary">{solution}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-2 mt-3">
                      <div className="flex items-start gap-2">
                        <AlertTriangle size={12} className="text-red-400 shrink-0 mt-0.5" />
                        <p className="text-[8px] text-red-300 leading-relaxed">
                          {errorInfo.warning}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    
    return (
      <div className="flex h-full w-80 flex-col items-center justify-center border-l border-industrial-800 bg-industrial-950 p-6 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-industrial-900 border border-industrial-800 text-industrial-600 shadow-inner">
          <Settings2 size={32} strokeWidth={1.5} />
        </div>
        <h3 className="mb-2 text-sm font-bold uppercase tracking-widest text-industrial-400">
          No Selection
        </h3>
        <p className="text-xs leading-relaxed text-industrial-600">
          Select a component or wire on the canvas to view and edit its properties.
        </p>
        <div className="mt-6 flex items-center gap-2 text-[10px] text-industrial-500">
          <HelpCircle size={14} />
          <p>Click on any element to configure</p>
        </div>
      </div>
    );
  }

  // Handle Edge Selection (Wire Settings)
  if (selectedEdge) {
    const data = selectedEdge.data as WireData;
    return (
      <div className="flex h-full w-80 flex-col border-l border-industrial-800 bg-industrial-950">
        <div className="flex h-14 items-center gap-3 border-b border-industrial-800 px-5">
          <Zap size={18} className="text-yellow-500" />
          <span className="text-sm font-bold uppercase tracking-widest text-industrial-100">
            Wire Properties
          </span>
          <button
            onClick={() => onDeleteEdge(selectedEdge.id)}
            className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 text-red-500 transition-all hover:bg-red-500 hover:text-white"
          >
            <Trash2 size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-industrial-800 scrollbar-track-transparent">
          {/* Wire Type */}
          <div className="mb-5">
            <label className="mb-2 block text-[11px] font-semibold text-industrial-300">Conductor Type</label>
            <select
              value={data.type}
              onChange={(e) => onUpdateEdge(selectedEdge.id, { type: e.target.value as WireType })}
              className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2.5 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
            >
              <option value="L1">L1 (Phase 1 - Brown)</option>
              <option value="L2">L2 (Phase 2 - Black)</option>
              <option value="L3">L3 (Phase 3 - Grey)</option>
              <option value="N">N (Neutral - Blue)</option>
              <option value="PE">PE (Protective Earth - Green/Yellow)</option>
              <option value="DC+">DC+ (Positive - Red)</option>
              <option value="DC-">DC- (Negative - Black)</option>
              <option value="SIGNAL">Signal/Control (White)</option>
            </select>
          </div>

          {/* Cross Section */}
          <div className="mb-5">
            <label className="mb-2 block text-[11px] font-semibold text-industrial-300">Cross-Section (mm²)</label>
            <select
              value={data.section}
              onChange={(e) => onUpdateEdge(selectedEdge.id, { section: Number(e.target.value) })}
              className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2.5 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
            >
              <option value={0.5}>0.5 mm² (Signal)</option>
              <option value={0.75}>0.75 mm² (Control)</option>
              <option value={1}>1.0 mm² (Control)</option>
              <option value={1.5}>1.5 mm² (Lighting)</option>
              <option value={2.5}>2.5 mm² (Sockets)</option>
              <option value={4}>4.0 mm² (Appliances)</option>
              <option value={6}>6.0 mm² (Cookers)</option>
              <option value={10}>10 mm² (Distribution)</option>
              <option value={16}>16 mm² (Main Supply)</option>
              <option value={25}>25 mm² (Industrial)</option>
              <option value={35}>35 mm² (Industrial)</option>
              <option value={50}>50 mm² (Industrial)</option>
            </select>
          </div>

          {/* Material */}
          <div className="mb-5">
            <label className="mb-2 block text-[11px] font-semibold text-industrial-300">Conductor Material</label>
            <div className="flex gap-2">
              {['Copper', 'Aluminum'].map((m) => (
                <button
                  key={m}
                  onClick={() => onUpdateEdge(selectedEdge.id, { material: m as WireMaterial })}
                  className={cn(
                    "flex-1 rounded-md border py-2.5 text-[10px] font-bold uppercase transition-all",
                    data.material === m
                      ? "border-blue-500 bg-blue-500/10 text-blue-400"
                      : "border-industrial-800 bg-industrial-900 text-industrial-500"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Length */}
          <div className="mb-5">
            <label className="mb-2 block text-[11px] font-semibold text-industrial-300">Cable Length (m)</label>
            <input
              type="number"
              value={data.length || 10}
              onChange={(e) => onUpdateEdge(selectedEdge.id, { length: Number(e.target.value) })}
              className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
            />
          </div>

          {/* Real-time Measurements */}
          <div className="space-y-3 rounded-xl border border-industrial-800 bg-industrial-900/50 p-4">
            <h4 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-industrial-500">
              <Activity size={12} />
              Live Measurements
            </h4>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-industrial-950 p-3 border border-industrial-800">
                <div className="text-[9px] text-industrial-500 uppercase mb-1">Current</div>
                <div className="text-sm font-mono font-bold text-cyan-400">
                  {(data.current || 0).toFixed(2)} A
                </div>
              </div>
              
              <div className="rounded-lg bg-industrial-950 p-3 border border-industrial-800">
                <div className="text-[9px] text-industrial-500 uppercase mb-1">Voltage Drop</div>
                <div className="text-sm font-mono font-bold text-purple-400">
                  {(data.voltageDrop || 0).toFixed(2)} V
                </div>
              </div>
              
              <div className="rounded-lg bg-industrial-950 p-3 border border-industrial-800">
                <div className="text-[9px] text-industrial-500 uppercase mb-1">Temperature</div>
                <div className={cn(
                  "text-sm font-mono font-bold",
                  (data.temperature || 30) > 70 ? "text-red-400" : "text-green-400"
                )}>
                  {(data.temperature || 30).toFixed(0)} °C
                </div>
              </div>
              
              <div className="rounded-lg bg-industrial-950 p-3 border border-industrial-800">
                <div className="text-[9px] text-industrial-500 uppercase mb-1">Load</div>
                <div className="text-sm font-mono font-bold text-yellow-400">
                  {data.section ? (((data.current || 0) / (16 * data.section)) * 100).toFixed(0) : 0}%
                </div>
              </div>
            </div>

            {data.isOverheating && (
              <div className="mt-2 flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/30 p-2 text-red-500 animate-pulse">
                <Thermometer size={14} />
                <span className="text-[10px] font-bold uppercase">Overheating Warning!</span>
              </div>
            )}
          </div>

          {/* Cable Info */}
          <div className="mt-5 rounded-xl border border-blue-500/20 bg-blue-900/10 p-4">
            <div className="flex items-start gap-2">
              <HelpCircle size={14} className="text-blue-400 mt-0.5" />
              <div className="text-[10px] text-blue-300 space-y-1">
                <p><strong>Current Capacity:</strong> ~{16 * (data.section || 1)}A for Cu</p>
                <p><strong>Max Temp:</strong> 70°C (PVC insulation)</p>
                <p><strong>Color Code:</strong> IEC 60446</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Handle Node Selection
  if (!selectedNode) return null;
  
  const data = selectedNode.data;
  const errors = data.errors || [];
  const isTripped = data.isTripped;
  const isBlown = data.isBlown;

  // Component type categories
  const isProtectionDevice = ['mcb', 'mccb', 'rcd', 'rccb', 'rcbo', 'fuse-holder', 'thermal-relay', 'surge-arrester'].includes(data.type);
  const isSwitchingDevice = ['contactor', 'motor-starter', 'soft-starter', 'vfd', 'main-switch', 'selector-switch', 'key-switch'].includes(data.type);
  const isTimer = ['time-relay', 'on-delay-timer', 'off-delay-timer', 'star-delta-timer'].includes(data.type);
  const isMotor = ['motor', 'servo-motor', 'stepper-motor', 'pump', 'fan'].includes(data.type);
  const isMeter = ['voltmeter', 'ammeter', 'frequency-meter', 'power-meter', 'energy-meter'].includes(data.type);
  const isManualControl = ['main-switch', 'no-button', 'nc-button', 'selector-switch', 'key-switch', 'emergency-stop'].includes(data.type);

  return (
    <div className="flex h-full w-80 flex-col border-l border-industrial-800 bg-industrial-950">
      {/* Header */}
      <div className="flex h-14 items-center gap-3 border-b border-industrial-800 px-5">
        <Settings2 size={18} className="text-blue-500" />
        <span className="text-sm font-bold uppercase tracking-widest text-industrial-100">
          {data.type.replace(/-/g, ' ').toUpperCase()}
        </span>
        <button
          onClick={() => onDeleteNode(selectedNode.id)}
          className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 text-red-500 transition-all hover:bg-red-500 hover:text-white"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-industrial-800 scrollbar-track-transparent">
        {/* Error Alerts Section */}
        {errors.length > 0 && (
          <div className="mb-5 space-y-4">
            <h4 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-accent-orange">
              <ShieldAlert size={14} />
              Defecțiuni Detectate ({errors.length})
            </h4>
            {errors.map((error: any, idx: number) => {
              const errorInfo = getErrorDetails(error.type);
              return (
                <div key={idx} className="rounded-xl border-2 border-accent-orange/30 bg-accent-orange/10 overflow-hidden">
                  {/* Error Header */}
                  <div className="bg-accent-orange/20 px-4 py-3 border-b border-accent-orange/30">
                    <div className="flex items-center gap-2">
                      <AlertTriangle size={16} className="text-accent-orange" />
                      <div>
                        <p className="text-[11px] font-black text-accent-orange uppercase tracking-wider">
                          {errorInfo.title}
                        </p>
                        <p className="text-[9px] text-orange-300/80">{error.message}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Error Details */}
                  <div className="p-4 space-y-3">
                    {/* Severity Badge */}
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] text-text-muted uppercase">Severitate</span>
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[8px] font-bold uppercase",
                        error.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400' :
                        error.severity === 'WARNING' ? 'bg-orange-500/20 text-orange-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      )}>
                        {error.severity}
                      </span>
                    </div>
                    
                    {/* Description */}
                    <div>
                      <p className="text-[9px] font-bold text-text-muted uppercase mb-1">Descriere</p>
                      <p className="text-[10px] text-text-secondary leading-relaxed">
                        {errorInfo.description}
                      </p>
                    </div>
                    
                    {/* Causes */}
                    <div>
                      <p className="text-[9px] font-bold text-text-muted uppercase mb-1">Cauze Posibile</p>
                      <ul className="space-y-0.5">
                        {errorInfo.causes.map((cause: string, i: number) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-[8px] text-accent-orange mt-0.5">•</span>
                            <span className="text-[9px] text-text-secondary">{cause}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Solutions */}
                    <div>
                      <p className="text-[9px] font-bold text-text-muted uppercase mb-1">Soluții de Remediere</p>
                      <ol className="space-y-0.5">
                        {errorInfo.solutions.map((solution: string, i: number) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-[8px] text-accent-green mt-0.5 font-bold">{i + 1}.</span>
                            <span className="text-[9px] text-text-secondary">{solution}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    
                    {/* Warning */}
                    <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-2 mt-3">
                      <div className="flex items-start gap-2">
                        <AlertTriangle size={12} className="text-red-400 shrink-0 mt-0.5" />
                        <p className="text-[8px] text-red-300 leading-relaxed">
                          {errorInfo.warning}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Component Info Card */}
        <div className="mb-5 rounded-xl border border-industrial-800 bg-industrial-900/50 p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-industrial-800 text-industrial-400">
              <Cpu size={14} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-industrial-500">
              Component Info
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center py-1.5 border-b border-industrial-800">
              <span className="text-[10px] text-industrial-500">ID</span>
              <span className="text-[9px] font-mono text-industrial-300 truncate max-w-[180px]">{selectedNode.id}</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-industrial-800">
              <span className="text-[10px] text-industrial-500">Type</span>
              <span className="text-[9px] font-semibold capitalize text-blue-400">{data.type.replace(/-/g, ' ')}</span>
            </div>
            <div className="flex justify-between items-center py-1.5">
              <span className="text-[10px] text-industrial-500">Label</span>
              <span className="text-[9px] font-semibold text-industrial-300 truncate max-w-[180px]">{data.label}</span>
            </div>
          </div>
        </div>

        {/* Manual Control */}
        {isManualControl && (
          <div className="mb-5">
            <h4 className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-industrial-500">
              <Power size={12} />
              Manual Control
            </h4>
            <button
              onClick={() => onUpdateNode(selectedNode.id, { isActive: !data.isActive })}
              className={cn(
                "w-full rounded-lg border py-3 text-xs font-bold uppercase tracking-wider transition-all",
                data.isActive
                  ? "border-green-500 bg-green-500/10 text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.2)]"
                  : "border-red-500 bg-red-500/10 text-red-500"
              )}
            >
              {data.type === 'emergency-stop' ? (
                data.isActive ? 'STOP PRESSED - RESET' : 'NORMAL (Closed)'
              ) : data.type === 'nc-button' ? (
                data.isActive ? 'PRESSED (Open)' : 'NORMAL (Closed)'
              ) : (
                data.isActive ? 'ON / CLOSED' : 'OFF / OPEN'
              )}
            </button>
            {data.type === 'emergency-stop' && !data.isActive && (
              <button
                onClick={() => onUpdateNode(selectedNode.id, { isActive: false })}
                className="w-full mt-2 rounded-lg border border-yellow-500/30 bg-yellow-500/10 py-2 text-[10px] font-bold uppercase text-yellow-500 hover:bg-yellow-500/20 transition-all"
              >
                ↻ Reset E-Stop
              </button>
            )}
          </div>
        )}

        {/* Protection Device Settings */}
        {isProtectionDevice && (
          <>
            <div className="mb-5">
              <h4 className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-industrial-500">
                <ShieldAlert size={12} />
                Protection Settings
              </h4>
              
              {/* Rated Current */}
              {(data.type === 'mcb' || data.type === 'mccb' || data.type === 'thermal-relay' || data.type === 'rcbo') && (
                <div className="mb-4">
                  <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                    Rated Current (In)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={data.ratedCurrent || data.value || 0}
                      onChange={(e) => onUpdateNode(selectedNode.id, { ratedCurrent: Number(e.target.value), value: Number(e.target.value) })}
                      className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                    />
                    <div className="flex items-center justify-center rounded-md border border-industrial-800 bg-industrial-950 px-3 text-xs font-bold text-industrial-500">
                      A
                    </div>
                  </div>
                </div>
              )}

              {/* MCB Trip Curve */}
              {(data.type === 'mcb' || data.type === 'mccb') && (
                <div className="mb-4">
                  <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                    Trip Curve Characteristic
                  </label>
                  <select
                    value={data.tripCurve || 'C'}
                    onChange={(e) => onUpdateNode(selectedNode.id, { tripCurve: e.target.value as MCBType })}
                    className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                  >
                    <option value="B">Type B (3-5x In) - Resistive loads</option>
                    <option value="C">Type C (5-10x In) - Motors, general</option>
                    <option value="D">Type D (10-20x In) - High inrush</option>
                    <option value="K">Type K (8-12x In) - Transformers</option>
                    <option value="Z">Type Z (2-3x In) - Sensitive electronics</option>
                  </select>
                </div>
              )}

              {/* RCD Sensitivity */}
              {(data.type === 'rcd' || data.type === 'rccb' || data.type === 'rcbo') && (
                <>
                  <div className="mb-4">
                    <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                      Residual Current Sensitivity (IΔn)
                    </label>
                    <select
                      value={data.sensitivity || 30}
                      onChange={(e) => onUpdateNode(selectedNode.id, { sensitivity: Number(e.target.value), value2: Number(e.target.value) })}
                      className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                    >
                      <option value={10}>10 mA - Extra protection</option>
                      <option value={30}>30 mA - Personal protection</option>
                      <option value={100}>100 mA - Fire protection</option>
                      <option value={300}>300 mA - Fire protection</option>
                      <option value={500}>500 mA - Equipment protection</option>
                    </select>
                  </div>
                  <div className="mb-4">
                    <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                      RCD Type
                    </label>
                    <select
                      value={data.rcdType || 'A'}
                      onChange={(e) => onUpdateNode(selectedNode.id, { rcdType: e.target.value as RCDType })}
                      className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                    >
                      <option value="AC">Type AC - AC only</option>
                      <option value="A">Type A - AC + pulsating DC</option>
                      <option value="F">Type F - All types + frequencies</option>
                      <option value="B">Type B - All + smooth DC</option>
                    </select>
                  </div>
                </>
              )}

              {/* Fuse Settings */}
              {data.type === 'fuse-holder' && (
                <>
                  <div className="mb-4">
                    <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                      Fuse Rated Current
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={data.fuseRatedCurrent || data.value || 0}
                        onChange={(e) => onUpdateNode(selectedNode.id, { fuseRatedCurrent: Number(e.target.value), value: Number(e.target.value) })}
                        className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                      />
                      <div className="flex items-center justify-center rounded-md border border-industrial-800 bg-industrial-950 px-3 text-xs font-bold text-industrial-500">
                        A
                      </div>
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                      Fuse Type
                    </label>
                    <select
                      value={data.fuseType || 'gG'}
                      onChange={(e) => onUpdateNode(selectedNode.id, { fuseType: e.target.value as 'gG' | 'aM' | 'fast' | 'slow' })}
                      className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                    >
                      <option value="gG">gG - General purpose</option>
                      <option value="aM">aM - Motor protection</option>
                      <option value="fast">Fast-acting</option>
                      <option value="slow">Slow-blow / Time-delay</option>
                    </select>
                  </div>
                </>
              )}

              {/* Thermal Class */}
              {data.type === 'thermal-relay' && (
                <div className="mb-4">
                  <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                    Thermal Trip Class
                  </label>
                  <select
                    value={data.thermalClass || '10'}
                    onChange={(e) => onUpdateNode(selectedNode.id, { thermalClass: e.target.value as any })}
                    className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                  >
                    <option value="10A">Class 10A - Light duty</option>
                    <option value="10">Class 10 - Standard</option>
                    <option value="20">Class 20 - Heavy duty</option>
                    <option value="30">Class 30 - Very heavy duty</option>
                  </select>
                </div>
              )}

              {/* Reset Button */}
              {(data.isTripped || data.isBlown) && (
                <button
                  onClick={() => onUpdateNode(selectedNode.id, { isTripped: false, isBlown: false, errors: [] })}
                  className="w-full rounded-lg bg-orange-600 py-2.5 text-[10px] font-bold uppercase text-white hover:bg-orange-500 transition-colors shadow-lg shadow-orange-900/20"
                >
                  ↻ Reset {data.isBlown ? 'Fuse' : 'Breaker'}
                </button>
              )}
            </div>
          </>
        )}

        {/* Contactor/Relay Settings */}
        {isSwitchingDevice && !['main-switch', 'selector-switch', 'key-switch'].includes(data.type) && (
          <div className="mb-5">
            <h4 className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-industrial-500">
              <Zap size={12} />
              Coil Settings
            </h4>
            
            <div className="mb-4">
              <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                Coil Voltage
              </label>
              <select
                value={data.coilVoltage || 230}
                onChange={(e) => onUpdateNode(selectedNode.id, { coilVoltage: Number(e.target.value) })}
                className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
              >
                <option value={24}>24V AC/DC</option>
                <option value={48}>48V AC</option>
                <option value={110}>110V AC</option>
                <option value={230}>230V AC</option>
                <option value={400}>400V AC</option>
              </select>
            </div>

            {data.type === 'contactor' && (
              <>
                <div className="mb-4">
                  <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                    Main Contacts
                  </label>
                  <select
                    value={data.mainContacts || 3}
                    onChange={(e) => onUpdateNode(selectedNode.id, { mainContacts: Number(e.target.value) })}
                    className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                  >
                    <option value={1}>1 NO (Single phase)</option>
                    <option value={2}>2 NO</option>
                    <option value={3}>3 NO (Three phase)</option>
                    <option value={4}>4 NO</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                    Auxiliary Contacts
                  </label>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <div className="text-[9px] text-industrial-500 mb-1">NO</div>
                      <input
                        type="number"
                        value={data.auxContacts?.NO || 1}
                        onChange={(e) => onUpdateNode(selectedNode.id, { auxContacts: { NO: Number(e.target.value), NC: data.auxContacts?.NC || 1 } })}
                        className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-2 py-1.5 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="text-[9px] text-industrial-500 mb-1">NC</div>
                      <input
                        type="number"
                        value={data.auxContacts?.NC || 1}
                        onChange={(e) => onUpdateNode(selectedNode.id, { auxContacts: { NO: data.auxContacts?.NO || 1, NC: Number(e.target.value) } })}
                        className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-2 py-1.5 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Manual coil test */}
            <button
              onClick={() => onUpdateNode(selectedNode.id, { isCoilEnergized: !data.isCoilEnergized })}
              className={cn(
                "w-full rounded-lg border py-2.5 text-xs font-bold uppercase tracking-wider transition-all",
                data.isCoilEnergized
                  ? "border-blue-500 bg-blue-500/10 text-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                  : "border-industrial-700 bg-industrial-900 text-industrial-500"
              )}
            >
              {data.isCoilEnergized ? 'Coil Energized (ON)' : 'Coil De-energized (OFF)'}
            </button>
          </div>
        )}

        {/* Timer Settings */}
        {isTimer && (
          <div className="mb-5">
            <h4 className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-industrial-500">
              <Clock size={12} />
              Timer Settings
            </h4>
            
            <div className="mb-4">
              <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                Timer Mode
              </label>
              <select
                value={data.timerMode || 'ON_DELAY'}
                onChange={(e) => onUpdateNode(selectedNode.id, { timerMode: e.target.value as any })}
                className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
              >
                <option value="ON_DELAY">On-Delay (Delay on make)</option>
                <option value="OFF_DELAY">Off-Delay (Delay on break)</option>
                <option value="STAR_DELTA">Star-Delta Start</option>
                <option value="PULSE">Pulse Timer</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                Time Setting
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step={0.1}
                  value={data.timerValue || 5}
                  onChange={(e) => onUpdateNode(selectedNode.id, { timerValue: Number(e.target.value), value: Number(e.target.value) })}
                  className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                />
                <div className="flex items-center justify-center rounded-md border border-industrial-800 bg-industrial-950 px-3 text-xs font-bold text-industrial-500">
                  s
                </div>
              </div>
            </div>

            {/* Timer status */}
            <div className="rounded-lg bg-industrial-900/50 border border-industrial-800 p-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] text-industrial-500">Elapsed</span>
                <span className="text-[10px] font-mono text-cyan-400">{(data.timerElapsed || 0).toFixed(1)}s / {data.timerValue}s</span>
              </div>
              <div className="h-2 w-full rounded-full bg-industrial-800 overflow-hidden">
                <div 
                  className={cn(
                    "h-full rounded-full transition-all",
                    data.state ? "bg-green-500" : "bg-blue-500"
                  )}
                  style={{ width: `${Math.min(100, ((data.timerElapsed || 0) / (data.timerValue || 1)) * 100)}%` }}
                />
              </div>
              <div className="mt-2 text-center">
                <span className={cn(
                  "text-[9px] font-bold uppercase",
                  data.state ? "text-green-500" : "text-industrial-500"
                )}>
                  Output: {data.state ? 'ACTIVE' : 'INACTIVE'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Motor Settings */}
        {isMotor && (
          <div className="mb-5">
            <h4 className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-industrial-500">
              <RotateCw size={12} />
              Motor Settings
            </h4>
            
            <div className="mb-4">
              <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                Motor Power
              </label>
              <select
                value={data.motorPower || 3}
                onChange={(e) => onUpdateNode(selectedNode.id, { motorPower: Number(e.target.value) })}
                className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
              >
                <option value={0.12}>0.12 kW (1/6 HP)</option>
                <option value={0.18}>0.18 kW (1/4 HP)</option>
                <option value={0.25}>0.25 kW (1/3 HP)</option>
                <option value={0.37}>0.37 kW (1/2 HP)</option>
                <option value={0.55}>0.55 kW (3/4 HP)</option>
                <option value={0.75}>0.75 kW (1 HP)</option>
                <option value={1.1}>1.1 kW (1.5 HP)</option>
                <option value={1.5}>1.5 kW (2 HP)</option>
                <option value={2.2}>2.2 kW (3 HP)</option>
                <option value={3}>3.0 kW (4 HP)</option>
                <option value={4}>4.0 kW (5.5 HP)</option>
                <option value={5.5}>5.5 kW (7.5 HP)</option>
                <option value={7.5}>7.5 kW (10 HP)</option>
                <option value={11}>11 kW (15 HP)</option>
                <option value={15}>15 kW (20 HP)</option>
                <option value={18.5}>18.5 kW (25 HP)</option>
                <option value={22}>22 kW (30 HP)</option>
                <option value={30}>30 kW (40 HP)</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                Connection Type
              </label>
              <div className="flex gap-2">
                {['STAR', 'DELTA'].map((conn) => (
                  <button
                    key={conn}
                    onClick={() => onUpdateNode(selectedNode.id, { motorConnection: conn as any })}
                    className={cn(
                      "flex-1 rounded-md border py-2 text-[10px] font-bold uppercase transition-all",
                      data.motorConnection === conn
                        ? "border-blue-500 bg-blue-500/10 text-blue-400"
                        : "border-industrial-800 bg-industrial-900 text-industrial-500"
                    )}
                  >
                    {conn}
                  </button>
                ))}
              </div>
            </div>

            {/* Motor status */}
            <div className="rounded-xl border border-industrial-800 bg-industrial-900/50 p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-industrial-500">Status</span>
                <span className={cn(
                  "text-[10px] font-bold uppercase",
                  data.motorDirection === 'STOPPED' ? "text-industrial-500" : "text-green-500"
                )}>
                  {data.motorDirection || 'STOPPED'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-industrial-500">Speed</span>
                <span className="text-[10px] font-mono text-cyan-400">{data.motorSpeed || 1450} RPM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-industrial-500">Frequency</span>
                <span className="text-[10px] font-mono text-cyan-400">{data.motorFrequency || 50} Hz</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-industrial-500">FL Current</span>
                <span className="text-[10px] font-mono text-yellow-400">{data.motorCurrent || 7} A</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-industrial-500">Start Current</span>
                <span className="text-[10px] font-mono text-orange-400">{data.startingCurrent || 49} A</span>
              </div>
            </div>
          </div>
        )}

        {/* VFD Settings */}
        {data.type === 'vfd' && (
          <div className="mb-5">
            <h4 className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-industrial-500">
              <Activity size={12} />
              VFD Parameters
            </h4>
            
            <div className="mb-4">
              <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                Output Frequency
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={data.outputFrequency || 50}
                  onChange={(e) => onUpdateNode(selectedNode.id, { outputFrequency: Number(e.target.value) })}
                  className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                />
                <div className="flex items-center justify-center rounded-md border border-industrial-800 bg-industrial-950 px-3 text-xs font-bold text-industrial-500">
                  Hz
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="mb-1.5 block text-[11px] font-semibold text-industrial-300">
                Ramp Up Time
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={data.rampUpTime || 5}
                  onChange={(e) => onUpdateNode(selectedNode.id, { rampUpTime: Number(e.target.value) })}
                  className="w-full rounded-md border border-industrial-800 bg-industrial-900 px-3 py-2 text-xs text-industrial-100 focus:border-blue-500/50 focus:outline-none"
                />
                <div className="flex items-center justify-center rounded-md border border-industrial-800 bg-industrial-950 px-3 text-xs font-bold text-industrial-500">
                  s
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Measurement Display */}
        {isMeter && (
          <div className="mb-5">
            <h4 className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-industrial-500">
              <Activity size={12} />
              Measurement
            </h4>
            
            <div className="rounded-xl border border-industrial-800 bg-industrial-900/50 p-4">
              <div className="text-center">
                <div className="text-[10px] text-industrial-500 uppercase mb-2">
                  {data.type === 'voltmeter' ? 'Voltage' :
                   data.type === 'ammeter' ? 'Current' :
                   data.type === 'frequency-meter' ? 'Frequency' :
                   data.type === 'power-meter' ? 'Power' : 'Energy'}
                </div>
                <div className={cn(
                  "text-3xl font-mono font-bold",
                  data.isPowered ? "text-cyan-400" : "text-industrial-600"
                )}>
                  {data.type === 'voltmeter' ? (data.measuredVoltage || 0).toFixed(1) :
                   data.type === 'ammeter' ? (data.measuredCurrent || 0).toFixed(3) :
                   data.type === 'frequency-meter' ? (data.measuredFrequency || 0).toFixed(2) :
                   data.type === 'power-meter' ? (data.measuredPower || 0).toFixed(2) :
                   (data.measuredEnergy || 0).toFixed(3)}
                </div>
                <div className="text-[10px] font-bold text-industrial-500 mt-1">
                  {data.type === 'voltmeter' ? 'V' :
                   data.type === 'ammeter' ? 'A' :
                   data.type === 'frequency-meter' ? 'Hz' :
                   data.type === 'power-meter' ? 'kW' : 'kWh'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Power Status */}
        <div className="mb-5">
          <h4 className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-industrial-500">
            <Zap size={12} />
            Status
          </h4>
          
          <div className="space-y-2 rounded-xl border border-industrial-800 bg-industrial-900/50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-industrial-400">Power Supply</span>
              <div className={cn(
                "flex h-3 w-3 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.5)] transition-all",
                data.isPowered ? "bg-yellow-500 shadow-yellow-500/50 animate-pulse" : "bg-industrial-800"
              )} />
            </div>

            {isTripped && (
              <div className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-2.5 text-red-500 animate-pulse">
                <ZapOff size={14} />
                <span className="text-[10px] font-bold uppercase">Device Tripped</span>
              </div>
            )}

            {isBlown && (
              <div className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-2.5 text-red-500 animate-pulse">
                <ZapOff size={14} />
                <span className="text-[10px] font-bold uppercase">Fuse Blown</span>
              </div>
            )}

            {data.type === 'thermal-relay' && data.thermalStatus && (
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-industrial-400">Thermal Status</span>
                <span className={cn(
                  "text-[10px] font-bold uppercase",
                  data.thermalStatus === 'HOT' ? "text-red-500" :
                  data.thermalStatus === 'WARM' ? "text-orange-500" :
                  "text-green-500"
                )}>
                  {data.thermalStatus}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Help Tip */}
        <div className="border-t border-industrial-800 bg-industrial-900/30 p-4">
          <div className="flex gap-3 text-[10px] text-industrial-500 leading-relaxed">
            <HelpCircle size={16} className="shrink-0 text-industrial-600 mt-0.5" />
            <p>
              {isProtectionDevice ? 'Protection devices automatically trip on faults. Check wiring and reset after fixing the issue.' :
               isTimer ? 'Timers activate their output after the set delay when powered. Configure mode for different behaviors.' :
               isMotor ? 'Motors require all 3 phases to run. Phase loss can cause damage - ensure proper protection is installed.' :
               'Connect components according to IEC standards. Always verify connections before simulation.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertiesPanel;
