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
  Radio,
  Bell,
  CircleDot,
  Split,
  Cable,
  CircleOff,
  KeyRound,
  Lock,
  Server,
  Flame,
  Wind,
  Box,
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
  { type: 'main-switch', label: 'Întrerupător Principal', icon: Power, category: 'Protection', subcategory: 'Disconnect', description: '3-phase load break switch' },
  { type: 'mcb', label: 'Siguranță Automată (MCB)', icon: ShieldAlert, category: 'Protection', subcategory: 'Circuit Breakers', description: 'B/C/D curve, 6-63A' },
  { type: 'mccb', label: 'Disjunctor (MCCB)', icon: ShieldAlert, category: 'Protection', subcategory: 'Circuit Breakers', description: '100-630A' },
  { type: 'rcbo', label: 'RCBO (Diferențial+MCB)', icon: ShieldAlert, category: 'Protection', subcategory: 'Circuit Breakers', description: 'Protecție completă' },
  { type: 'afdd', label: 'AFDD (Arc Fault)', icon: ShieldAlert, category: 'Protection', subcategory: 'Circuit Breakers', description: 'Protecție arc electric' },
  
  // Protection - RCDs
  { type: 'rcd', label: 'RCD (Diferențial)', icon: ShieldAlert, category: 'Protection', subcategory: 'RCD', description: '30/100/300mA' },
  { type: 'rccb', label: 'RCCB', icon: ShieldAlert, category: 'Protection', subcategory: 'RCD', description: 'Residual current breaker' },
  
  // Protection - Other
  { type: 'fuse-holder', label: 'Port-Siguranță', icon: ShieldAlert, category: 'Protection', subcategory: 'Fuses', description: 'gG/aM fuse support' },
  { type: 'surge-arrester', label: 'Paratrăsnet (SPD)', icon: Zap, category: 'Protection', subcategory: 'Surge', description: 'Supratensiune' },
  { type: 'thermal-relay', label: 'Releu Termic', icon: Thermometer, category: 'Protection', subcategory: 'Motor Protection', description: 'Suprasarcină motor' },
  
  // Switching - Contactors
  { type: 'contactor', label: 'Contactor', icon: Zap, category: 'Switching', subcategory: 'Contactors', description: '3-pole main contactor' },
  { type: 'motor-starter', label: 'Demaror Motor (DOL)', icon: RotateCw, category: 'Switching', subcategory: 'Starters', description: 'Direct-On-Line starter' },
  { type: 'soft-starter', label: 'Soft Starter', icon: Gauge, category: 'Switching', subcategory: 'Starters', description: 'Pornire lină motor' },
  { type: 'vfd', label: 'VFD / Inverter', icon: Waves, category: 'Switching', subcategory: 'Drives', description: 'Frecvență variabilă' },
  
  // Control - Buttons
  { type: 'no-button', label: 'Buton NO', icon: ToggleRight, category: 'Control', subcategory: 'Buttons', description: 'Normal deschis' },
  { type: 'nc-button', label: 'Buton NC', icon: ToggleLeft, category: 'Control', subcategory: 'Buttons', description: 'Normal închis' },
  { type: 'emergency-stop', label: 'Buton Urgență', icon: CircleOff, category: 'Control', subcategory: 'Emergency', description: 'Ciupercă E-Stop' },
  { type: 'selector-switch', label: 'Selector', icon: CircleDot, category: 'Control', subcategory: 'Switches', description: '2/3 poziții' },
  { type: 'key-switch', label: 'Cheie', icon: KeyRound, category: 'Control', subcategory: 'Switches', description: 'Cu cheie' },
  { type: 'buton-sonerie', label: 'Buton Sonerie', icon: Bell, category: 'Control', subcategory: 'Buttons', description: 'Sonerie apartament' },
  
  // Control - Switches
  { type: 'light-switch', label: 'Întrerupător Lumină', icon: ToggleRight, category: 'Control', subcategory: 'Switches', description: 'Simplu' },
  { type: 'switch', label: 'Comutator', icon: ToggleRight, category: 'Control', subcategory: 'Switches', description: 'Cap scară' },
  { type: 'comutator', label: 'Comutator Dual', icon: ToggleRight, category: 'Control', subcategory: 'Switches', description: 'Dublu' },
  
  // Control - Sensors
  { type: 'limit-switch', label: 'Limit Switch', icon: Lock, category: 'Control', subcategory: 'Sensors', description: 'Poziție mecanică' },
  { type: 'pressure-switch', label: 'Presostat', icon: Gauge, category: 'Control', subcategory: 'Sensors', description: 'Presiune' },
  { type: 'temperature-switch', label: 'Termostat', icon: Thermometer, category: 'Control', subcategory: 'Sensors', description: 'Temperatură' },
  { type: 'float-switch', label: 'Plutitor', icon: Waves, category: 'Control', subcategory: 'Sensors', description: 'Nivel lichid' },
  
  // Control - Relay Contacts
  { type: 'no-contact', label: 'Contact NO', icon: ToggleRight, category: 'Control', subcategory: 'Relay Contacts', description: 'Normal deschis' },
  { type: 'nc-contact', label: 'Contact NC', icon: ToggleLeft, category: 'Control', subcategory: 'Relay Contacts', description: 'Normal închis' },
  { type: 'coil', label: 'Bobină Releu', icon: Cable, category: 'Control', subcategory: 'Relay Contacts', description: 'Bobină' },
  
  // Timing
  { type: 'time-relay', label: 'Releu Timp', icon: Clock, category: 'Timing & Logic', subcategory: 'Timers', description: 'Multifuncție' },
  { type: 'on-delay-timer', label: 'Timer On-Delay', icon: Clock, category: 'Timing & Logic', subcategory: 'Timers', description: 'Întârziere pornire' },
  { type: 'off-delay-timer', label: 'Timer Off-Delay', icon: Clock, category: 'Timing & Logic', subcategory: 'Timers', description: 'Întârziere oprire' },
  { type: 'star-delta-timer', label: 'Timer Stea-Triunghi', icon: Split, category: 'Timing & Logic', subcategory: 'Timers', description: 'Pornire motor' },
  { type: 'counter', label: 'Contor Ore', icon: Clock, category: 'Timing & Logic', subcategory: 'Counters', description: 'Ore funcționare' },
  
  // PLC & Logic
  { type: 'plc', label: 'PLC', icon: Server, category: 'Timing & Logic', subcategory: 'PLC', description: 'Automat programabil' },
  
  // Monitoring - Indicators
  { type: 'lamp', label: 'Bec Semnalizare', icon: Lightbulb, category: 'Monitoring', subcategory: 'Indicators', description: 'LED pilot' },
  { type: 'buzzer', label: 'Buzzer', icon: Bell, category: 'Monitoring', subcategory: 'Alarms', description: 'Avertizare sonoră' },
  { type: 'siren', label: 'Sirenă', icon: Radio, category: 'Monitoring', subcategory: 'Alarms', description: 'Alarmă' },
  
  // Monitoring - Meters
  { type: 'voltmeter', label: 'Voltmetru', icon: Activity, category: 'Monitoring', subcategory: 'Meters', description: 'Tensiune' },
  { type: 'ammeter', label: 'Ampermetru', icon: Activity, category: 'Monitoring', subcategory: 'Meters', description: 'Curent' },
  { type: 'frequency-meter', label: 'Frecvențmetru', icon: Waves, category: 'Monitoring', subcategory: 'Meters', description: 'Frecvență' },
  { type: 'power-meter', label: 'Watmetru', icon: Zap, category: 'Monitoring', subcategory: 'Meters', description: 'Putere' },
  { type: 'energy-meter', label: 'Contor Energie', icon: Clock, category: 'Monitoring', subcategory: 'Meters', description: 'kWh' },
  
  // Installation Components
  { type: 'socket', label: 'Priză Schuko', icon: CircleDot, category: 'Installation', subcategory: 'Sockets', description: '16A 2P+PE' },
  { type: 'lighting-point', label: 'Punct Iluminat', icon: Lightbulb, category: 'Installation', subcategory: 'Lighting', description: 'Bec/Lampă' },
  { type: 'junction-box', label: 'Cutie Derivație', icon: Box, category: 'Installation', subcategory: 'Boxes', description: 'Conexiuni' },
  { type: 'electrical-panel', label: 'Tablou Electric', icon: Server, category: 'Installation', subcategory: 'Panels', description: 'Distribuție' },
  { type: 'neutral-bar', label: 'Bară Neutru', icon: Cable, category: 'Installation', subcategory: 'Bars', description: 'Distribuție N' },
  { type: 'phase-bar', label: 'Bară Faze', icon: Cable, category: 'Installation', subcategory: 'Bars', description: 'Distribuție L' },
  { type: 'ground-bar', label: 'Bară Împământare', icon: Cable, category: 'Installation', subcategory: 'Bars', description: 'Bară PE' },
  { type: 'terminal', label: 'Bornă', icon: Cable, category: 'Installation', subcategory: 'Terminals', description: 'Conexiune' },
  { type: 'ground', label: 'Împământare', icon: CircleDot, category: 'Installation', subcategory: 'Grounding', description: 'Simbol PE' },
  
  // Motors & Actuators
  { type: 'motor', label: 'Motor Trifazat', icon: RotateCw, category: 'Output Devices', subcategory: 'Motors', description: 'Asincron 400V' },
  { type: 'pump', label: 'Pompa Apă', icon: Waves, category: 'Output Devices', subcategory: 'Actuators', description: 'Circulație' },
  { type: 'fan', label: 'Ventilator', icon: Wind, category: 'Output Devices', subcategory: 'Actuators', description: 'Ventilație' },
  { type: 'heater', label: 'Încălzitor', icon: Flame, category: 'Output Devices', subcategory: 'Heating', description: 'Rezistență' },
  { type: 'solenoid', label: 'Electrovană', icon: Cable, category: 'Output Devices', subcategory: 'Actuators', description: 'Control fluid' },
  { type: 'capacitor', label: 'Condensator', icon: Box, category: 'Output Devices', subcategory: 'Power Factor', description: 'Compensare' },
];

const Sidebar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    'Power Sources': true,
    'Protection': true,
    'Switching': true,
    'Installation': true,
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
    <div className="flex h-full w-80 flex-col border-r border-border-secondary bg-bg-primary">
      {/* Header */}
      <div className="flex h-16 items-center gap-3 border-b border-border-secondary px-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue to-accent-blue text-white shadow-lg shadow-accent-blue/50">
          <Zap size={22} strokeWidth={2.5} />
        </div>
        <div>
          <span className="block font-bold tracking-tight text-text-primary">SIM-POWER PRO</span>
          <span className="block text-[10px] text-text-muted">Electrical CAD Simulator</span>
        </div>
        <div className="ml-auto flex gap-1.5">
          <div className="h-2 w-2 rounded-full bg-industrial-700" />
          <div className="h-2 w-2 rounded-full bg-industrial-700" />
          <div className="h-2 w-2 rounded-full bg-industrial-700" />
        </div>
      </div>

      {/* Search */}
      <div className="border-b border-border-secondary p-4">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-blue transition-colors" size={16} />
          <input
            type="text"
            placeholder="Caută componente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-border-secondary bg-bg-secondary py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-1 focus:ring-accent-blue/50 transition-all"
          />
        </div>
        {searchTerm && (
          <div className="mt-2 text-[10px] text-text-muted">
            Găsite {filteredComponents.length} component{filteredComponents.length !== 1 ? 'e' : 'ă'}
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
                className="flex w-full items-center gap-2 py-2 text-[10px] font-bold uppercase tracking-widest text-text-muted hover:text-text-secondary transition-colors"
              >
                <ChevronRight size={14} className={`transform transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                {category}
                <span className="ml-auto rounded-full bg-bg-tertiary px-2 py-0.5 text-[9px] text-text-muted">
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
                          <h4 className="mb-2 text-[9px] font-semibold uppercase tracking-wider text-text-muted">
                            {subcategory}
                          </h4>
                        )}
                        <div className="grid grid-cols-1 gap-1.5">
                          {subcategoryItems.map((component) => {
                            const Icon = component.icon;
                            return (
                              <div
                                key={component.type}
                                className="group flex cursor-grab items-center gap-3 rounded-lg border border-border-secondary bg-bg-secondary/50 p-2.5 transition-all hover:border-border-primary hover:bg-bg-secondary active:cursor-grabbing"
                                onDragStart={(event) => onDragStart(event, component.type)}
                                draggable
                              >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-secondary bg-bg-tertiary text-text-muted group-hover:border-border-primary group-hover:text-text-primary group-hover:shadow-[0_0_10px_rgba(255,255,255,0.05)] transition-all">
                                  <Icon size={18} strokeWidth={1.5} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="truncate text-[11px] font-semibold text-text-secondary group-hover:text-text-primary">
                                    {component.label}
                                  </p>
                                  {component.description && (
                                    <p className="truncate text-[9px] text-text-muted">
                                      {component.description}
                                    </p>
                                  )}
                                </div>
                                <div className="text-industrial-700 group-hover:text-text-muted opacity-0 group-hover:opacity-100 transition-all">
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
      <div className="border-t border-border-secondary bg-bg-secondary/30 p-4">
        <div className="space-y-2">
          <div className="flex items-start gap-2 rounded-lg bg-accent-blue/10 border border-accent-blue/20 p-3 text-[10px] text-accent-blue">
            <ShieldAlert size={14} className="shrink-0 mt-0.5" />
            <p>Verifică întotdeauna conexiunile înainte de simulare.</p>
          </div>
          <div className="flex items-center justify-between text-[9px] text-text-muted">
            <span>Conform I7-2011, PE 116-94</span>
            <span>v2.0.0</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
