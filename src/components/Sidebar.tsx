import React, { useState } from 'react';
import {
  Search,
  Zap,
  Power,
  ToggleRight,
  ToggleLeft,
  Lightbulb,
  Clock,
  ShieldAlert,
  RotateCw,
  Activity,
  Battery,
  Gauge,
  Thermometer,
  Waves,
  Timer,
  Radio,
  Bell,
  CircleDot,
  Split,
  Cable,
  CircleOff,
  KeyRound,
  Lock,
  Server,
  Waves as WaveForm
} from 'lucide-react';
import { ComponentType } from '../types/electrical';
import { ChevronRight, Plus } from 'lucide-react';

interface ComponentItem {
  type: ComponentType;
  label: string;
  icon: any;
  category: string;
  subcategory?: string;
  description?: string;
}

const components: ComponentItem[] = [
  // Power Sources
  { type: 'ac-source', label: 'AC 3-Faze', icon: Power, category: 'Power Sources', description: '400V 50Hz - L1/L2/L3/N/PE', subcategory: 'AC Sources' },
  { type: 'ac-source-1ph', label: 'AC 1-Fază', icon: Power, category: 'Power Sources', description: '230V 50Hz - L/N/PE', subcategory: 'AC Sources' },
  { type: 'dc-source', label: 'DC 24V', icon: Power, category: 'Power Sources', description: '24V DC control', subcategory: 'DC Sources' },
  { type: 'battery', label: 'Baterie', icon: Battery, category: 'Power Sources', description: 'Backup DC power', subcategory: 'DC Sources' },
  { type: 'generator', label: 'Generator', icon: Zap, category: 'Power Sources', description: 'Backup AC power', subcategory: 'AC Sources' },
  { type: 'transformer', label: 'Transformator', icon: Split, category: 'Power Sources', description: '400V/230V', subcategory: 'AC Sources' },
  
  // Protection - Circuit Breakers
  { type: 'main-switch', label: 'Main Isolator Switch', icon: Power, category: 'Protection', subcategory: 'Disconnect', description: '3-phase load break switch' },
  { type: 'mcb', label: 'MCB', icon: ShieldAlert, category: 'Protection', subcategory: 'Circuit Breakers', description: 'Miniature circuit breaker B/C/D curve' },
  { type: 'mccb', label: 'MCCB', icon: ShieldAlert, category: 'Protection', subcategory: 'Circuit Breakers', description: 'Molded case circuit breaker' },
  { type: 'rcbo', label: 'RCBO', icon: ShieldAlert, category: 'Protection', subcategory: 'Circuit Breakers', description: 'Combined MCB+RCD protection' },
  
  // Protection - RCDs
  { type: 'rcd', label: 'RCD (RCCB)', icon: ShieldAlert, category: 'Protection', subcategory: 'RCD', description: 'Residual current device 30/300mA' },
  { type: 'rccb', label: 'RCCB', icon: ShieldAlert, category: 'Protection', subcategory: 'RCD', description: 'Residual current circuit breaker' },
  
  // Protection - Fuses & Other
  { type: 'fuse-holder', label: 'Fuse Holder', icon: ShieldAlert, category: 'Protection', subcategory: 'Fuses', description: 'gG/aM fuse support' },
  { type: 'surge-arrester', label: 'Surge Arrester', icon: Zap, category: 'Protection', subcategory: 'Surge', description: 'Lightning/overvoltage protection' },
  { type: 'thermal-relay', label: 'Thermal Overload Relay', icon: Thermometer, category: 'Protection', subcategory: 'Motor Protection', description: 'Motor overload protection' },
  
  // Switching - Contactors
  { type: 'contactor', label: 'Power Contactor', icon: Zap, category: 'Switching', subcategory: 'Contactors', description: '3-pole main contactor' },
  { type: 'motor-starter', label: 'Direct-On-Line Starter', icon: RotateCw, category: 'Switching', subcategory: 'Starters', description: 'DOL motor starter' },
  { type: 'soft-starter', label: 'Soft Starter', icon: Gauge, category: 'Switching', subcategory: 'Starters', description: 'Motor soft start controller' },
  { type: 'vfd', label: 'VFD / Inverter', icon: WaveForm, category: 'Switching', subcategory: 'Drives', description: 'Variable frequency drive' },
  
  // Control - Buttons
  { type: 'no-button', label: 'NO Push Button', icon: ToggleRight, category: 'Control', subcategory: 'Buttons', description: 'Normally open contact' },
  { type: 'nc-button', label: 'NC Push Button', icon: ToggleLeft, category: 'Control', subcategory: 'Buttons', description: 'Normally closed contact' },
  { type: 'emergency-stop', label: 'Emergency Stop', icon: CircleOff, category: 'Control', subcategory: 'Emergency', description: 'Mushroom head E-Stop' },
  { type: 'selector-switch', label: 'Selector Switch', icon: CircleDot, category: 'Control', subcategory: 'Switches', description: '2/3 position selector' },
  { type: 'key-switch', label: 'Key Switch', icon: KeyRound, category: 'Control', subcategory: 'Switches', description: 'Key operated switch' },
  
  // Control - Sensors
  { type: 'limit-switch', label: 'Limit Switch', icon: Lock, category: 'Control', subcategory: 'Sensors', description: 'Mechanical position sensor' },
  { type: 'pressure-switch', label: 'Pressure Switch', icon: Gauge, category: 'Control', subcategory: 'Sensors', description: 'Pressure sensor switch' },
  { type: 'temperature-switch', label: 'Thermostat', icon: Thermometer, category: 'Control', subcategory: 'Sensors', description: 'Temperature switch' },
  { type: 'float-switch', label: 'Float Switch', icon: Waves, category: 'Control', subcategory: 'Sensors', description: 'Level sensor switch' },
  
  // Control - Relay Contacts
  { type: 'no-contact', label: 'NO Auxiliary Contact', icon: ToggleRight, category: 'Control', subcategory: 'Relay Contacts', description: 'Normally open contact block' },
  { type: 'nc-contact', label: 'NC Auxiliary Contact', icon: ToggleLeft, category: 'Control', subcategory: 'Relay Contacts', description: 'Normally closed contact block' },
  { type: 'coil', label: 'Relay Coil', icon: Cable, category: 'Control', subcategory: 'Relay Contacts', description: 'Relay/contactor coil' },
  
  // Timing
  { type: 'time-relay', label: 'Multi-Function Timer', icon: Clock, category: 'Timing & Logic', subcategory: 'Timers', description: 'On/Off delay timer' },
  { type: 'on-delay-timer', label: 'On-Delay Timer', icon: Timer, category: 'Timing & Logic', subcategory: 'Timers', description: 'Delay on make' },
  { type: 'off-delay-timer', label: 'Off-Delay Timer', icon: Timer, category: 'Timing & Logic', subcategory: 'Timers', description: 'Delay on break' },
  { type: 'star-delta-timer', label: 'Star-Delta Timer', icon: Split, category: 'Timing & Logic', subcategory: 'Timers', description: 'Motor start timer' },
  { type: 'counter', label: 'Hour Counter', icon: Clock, category: 'Timing & Logic', subcategory: 'Counters', description: 'Operating hour meter' },

  // PLC & Logic
  { type: 'plc', label: 'PLC Module', icon: Server, category: 'Timing & Logic', subcategory: 'PLC', description: 'Programmable logic controller' },

  // Monitoring - Indicators
  { type: 'lamp', label: 'Indicator Lamp', icon: Lightbulb, category: 'Monitoring', subcategory: 'Indicators', description: 'LED pilot light' },
  { type: 'buzzer', label: 'Buzzer', icon: Bell, category: 'Monitoring', subcategory: 'Alarms', description: 'Audible alarm' },
  { type: 'siren', label: 'Siren', icon: Radio, category: 'Monitoring', subcategory: 'Alarms', description: 'Warning siren' },

  // Monitoring - Meters
  { type: 'voltmeter', label: 'Voltmetru', icon: Activity, category: 'Monitoring', subcategory: 'Meters', description: 'Măsurare tensiune' },
  { type: 'ammeter', label: 'Ampermetru', icon: Activity, category: 'Monitoring', subcategory: 'Meters', description: 'Măsurare curent' },
  { type: 'frequency-meter', label: 'Frecvențmetru', icon: WaveForm, category: 'Monitoring', subcategory: 'Meters', description: 'Măsurare frecvență' },
  { type: 'power-meter', label: 'Watmetru', icon: Zap, category: 'Monitoring', subcategory: 'Meters', description: 'Măsurare putere' },
  { type: 'energy-meter', label: 'Contor Energie', icon: Clock, category: 'Monitoring', subcategory: 'Meters', description: 'Măsurare kWh' },
  
  // Distribution
  { type: 'terminal', label: 'Bornă Conexiune', icon: Cable, category: 'Distribution', description: 'Bornă de conexiuni' },
  { type: 'ground', label: 'Împământare', icon: CircleDot, category: 'Distribution', description: 'Priză de pământ' },
  { type: 'neutral-bar', label: 'Bară Neutru', icon: Cable, category: 'Distribution', description: 'Bară distribuție N' },
  { type: 'phase-bar', label: 'Bară Faze', icon: Cable, category: 'Distribution', description: 'Bară distribuție L' },
];

const Sidebar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    'Power Sources': true,
    'Protection': true,
    'Switching': true,
  });

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => ({ ...prev, [category]: !prev[category] }));
  };

  const filteredComponents = components.filter(c =>
    c.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = Array.from(new Set(components.map(c => c.category)));

  const getSubcategories = (category: string) => {
    return Array.from(new Set(filteredComponents
      .filter(c => c.category === category)
      .map(c => c.subcategory || 'General')
    ));
  };

  return (
    <div className="flex h-full w-80 flex-col border-r border-industrial-800 bg-industrial-950">
      {/* Header */}
      <div className="flex h-16 items-center gap-3 border-b border-industrial-800 px-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-900/50">
          <Zap size={22} strokeWidth={2.5} />
        </div>
        <div>
          <span className="block font-bold tracking-tight text-industrial-100">SIM-POWER PRO</span>
          <span className="block text-[10px] text-industrial-500">Electrical CAD Simulator</span>
        </div>
        <div className="ml-auto flex gap-1.5">
          <div className="h-2 w-2 rounded-full bg-industrial-700" />
          <div className="h-2 w-2 rounded-full bg-industrial-700" />
          <div className="h-2 w-2 rounded-full bg-industrial-700" />
        </div>
      </div>

      {/* Search */}
      <div className="border-b border-industrial-800 p-4">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-industrial-400 group-focus-within:text-blue-500 transition-colors" size={16} />
          <input
            type="text"
            placeholder="Search components..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-industrial-800 bg-industrial-900 py-2.5 pl-10 pr-4 text-sm text-industrial-100 placeholder:text-industrial-500 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all"
          />
        </div>
        {searchTerm && (
          <div className="mt-2 text-[10px] text-industrial-500">
            Found {filteredComponents.length} component{filteredComponents.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>

      {/* Component List */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 scrollbar-thin scrollbar-thumb-industrial-800 scrollbar-track-transparent">
        {categories.map(category => {
          const categoryItems = filteredComponents.filter(c => c.category === category);
          if (categoryItems.length === 0) return null;
          const isExpanded = expandedCategories[category] ?? false;
          const subcategories = getSubcategories(category);

          return (
            <div key={category} className="mb-4">
              <button
                onClick={() => toggleCategory(category)}
                className="flex w-full items-center gap-2 py-2 text-[10px] font-bold uppercase tracking-widest text-industrial-500 hover:text-industrial-300 transition-colors"
              >
                <ChevronRight size={14} className={`transform transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                {category}
                <span className="ml-auto rounded-full bg-industrial-800 px-2 py-0.5 text-[9px] text-industrial-400">
                  {categoryItems.length}
                </span>
              </button>
              
              {isExpanded && (
                <div className="ml-2">
                  {subcategories.map(subcategory => {
                    const subcategoryItems = categoryItems.filter(c => c.subcategory === subcategory || (!c.subcategory && subcategory === 'General'));
                    if (subcategoryItems.length === 0) return null;
                    
                    return (
                      <div key={subcategory} className="mb-3">
                        {subcategory !== 'General' && (
                          <h4 className="mb-2 text-[9px] font-semibold uppercase tracking-wider text-industrial-600">
                            {subcategory}
                          </h4>
                        )}
                        <div className="grid grid-cols-1 gap-1.5">
                          {subcategoryItems.map((component) => {
                            const Icon = component.icon;
                            return (
                              <div
                                key={component.type}
                                className="group flex cursor-grab items-center gap-3 rounded-lg border border-industrial-800 bg-industrial-900/50 p-2.5 transition-all hover:border-industrial-700 hover:bg-industrial-900 active:cursor-grabbing"
                                onDragStart={(event) => onDragStart(event, component.type)}
                                draggable
                              >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-industrial-800 bg-industrial-950 text-industrial-400 group-hover:border-industrial-700 group-hover:text-industrial-100 group-hover:shadow-[0_0_10px_rgba(255,255,255,0.05)] transition-all">
                                  <Icon size={18} strokeWidth={1.5} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="truncate text-[11px] font-semibold text-industrial-300 group-hover:text-industrial-50">
                                    {component.label}
                                  </p>
                                  {component.description && (
                                    <p className="truncate text-[9px] text-industrial-500">
                                      {component.description}
                                    </p>
                                  )}
                                </div>
                                <div className="text-industrial-700 group-hover:text-industrial-400 opacity-0 group-hover:opacity-100 transition-all">
                                  <Plus size={14} />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="border-t border-industrial-800 bg-industrial-900/30 p-4">
        <div className="space-y-2">
          <div className="flex items-start gap-2 rounded-lg bg-blue-900/20 border border-blue-500/20 p-3 text-[10px] text-blue-400">
            <ShieldAlert size={14} className="shrink-0 mt-0.5" />
            <p>Always verify terminal connections and ratings before simulation.</p>
          </div>
          <div className="flex items-center justify-between text-[9px] text-industrial-600">
            <span>IEC 60947 Compliant</span>
            <span>v2.0.0</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
