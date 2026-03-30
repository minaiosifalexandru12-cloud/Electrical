import React, { useRef, useState, useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  Connection,
  Edge,
  Node,
  Panel,
  BackgroundVariant,
  SelectionMode,
  MiniMap,
  useReactFlow,
  ConnectionMode,
} from '@xyflow/react';
import ElectricalNode from './nodes/ElectricalNode';
import RCBOComponent from './nodes/RCBOComponent';
import MCBComponent from './nodes/MCBComponent';
import ContactorComponent from './nodes/ContactorComponent';
import MotorComponent from './nodes/MotorComponent';
import ACSourceComponent from './nodes/ACSourceComponent';
import CustomWireEdge from './edges/CustomWireEdge';
import { ComponentData, WireData } from '../types/electrical';
import { Play, Square, Save, RotateCcw, Share2, Grid3X3, Layers, ZoomIn, ZoomOut } from 'lucide-react';
import { cn } from '../lib/utils';

interface CanvasProps {
  onNodeSelect: (node: Node<ComponentData> | null) => void;
  onEdgeSelect: (edge: Edge<WireData> | null) => void;
  nodes: Node<ComponentData>[];
  edges: Edge<WireData>[];
  onNodesChange: any;
  onEdgesChange: any;
  onConnect: (connection: Connection) => void;
  onDrop: (event: React.DragEvent) => void;
  onDragOver: (event: React.DragEvent) => void;
  isSimulating: boolean;
  onToggleSimulation: () => void;
  onResetSimulation: () => void;
  onToggleNodeSwitch?: (nodeId: string) => void;
  highlightedErrorNode?: string | null;
}

const Canvas = ({
  onNodeSelect,
  onEdgeSelect,
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  onDrop,
  onDragOver,
  isSimulating,
  onToggleSimulation,
  onResetSimulation,
  onToggleNodeSwitch,
  highlightedErrorNode
}: CanvasProps) => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [gridVisible, setGridVisible] = useState(true);
  const { zoomIn, zoomOut } = useReactFlow();

  // Create wrapped node components with toggle handler and error highlighting
  const createWrappedNode = (Component: React.ComponentType<any>) => {
    return (props: any) => {
      const handleToggle = (nodeId: string) => {
        if (onToggleNodeSwitch) {
          onToggleNodeSwitch(nodeId);
        }
      };
      const isHighlighted = highlightedErrorNode === props.id;
      return <Component {...props} onToggle={handleToggle} isHighlighted={isHighlighted} />;
    };
  };

  const nodeTypes = {
    electrical: ElectricalNode,
    rcbo: createWrappedNode(RCBOComponent),
    mcb: createWrappedNode(MCBComponent),
    contactor: createWrappedNode(ContactorComponent),
    motor: createWrappedNode(MotorComponent),
    'ac-source': createWrappedNode(ACSourceComponent),
  };

  const edgeTypes = {
    wire: CustomWireEdge,
    step: CustomWireEdge,
  };

  const handleNodeClick = useCallback((e: React.MouseEvent, node: Node<ComponentData>) => {
    // Check if clicking on switch area (for rcbo, mcb, etc)
    const target = e.target as HTMLElement;
    const isSwitchClick = target.closest('[title*="ON/OFF"]') || target.closest('[title*="T"]');
    
    if (isSwitchClick && ['rcbo', 'mcb', 'mccb', 'main-switch'].includes(node.type || '')) {
      e.stopPropagation();
      if (onToggleNodeSwitch) {
        onToggleNodeSwitch(node.id);
      }
      return;
    }
    
    onNodeSelect(node);
    onEdgeSelect(null);
  }, [onNodeSelect, onEdgeSelect, onToggleNodeSwitch]);

  const handleNodeDoubleClick = useCallback((e: React.MouseEvent, node: Node<ComponentData>) => {
    e.stopPropagation();
    // Toggle switch for RCBO, MCB, and other switchable components
    if (['rcbo', 'mcb', 'mccb', 'main-switch', 'contactor'].includes(node.type || '') && onToggleNodeSwitch) {
      onToggleNodeSwitch(node.id);
    }
  }, [onToggleNodeSwitch]);

  return (
    <div className="relative flex-1 bg-industrial-950" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={handleNodeClick}
        onNodeDoubleClick={handleNodeDoubleClick}
        onEdgeClick={(_, edge) => {
          onEdgeSelect(edge as Edge<WireData>);
          onNodeSelect(null);
        }}
        onPaneClick={() => {
          onNodeSelect(null);
          onEdgeSelect(null);
        }}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes as any}
        edgeTypes={edgeTypes as any}
        fitView
        snapToGrid
        snapGrid={[20, 20]}
        selectionMode={SelectionMode.Partial}
        panOnScroll
        selectionOnDrag
        zoomOnScroll
        zoomOnPinch
        connectionMode={ConnectionMode.Loose}
        defaultEdgeOptions={{
          type: 'step',
          animated: isSimulating,
          style: { stroke: '#6d7a82', strokeWidth: 3 },
        }}
      >
        <Background 
          variant={BackgroundVariant.Lines} 
          gap={40} 
          size={1} 
          color="#2d3236" 
          style={{ visibility: gridVisible ? 'visible' : 'hidden' }}
        />
        
        {/* Main Toolbar */}
        <Panel position="top-center" className="mt-4">
          <div className="flex items-center gap-1 rounded-2xl border border-industrial-800 bg-industrial-950/80 p-1.5 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-1 pr-2 border-r border-industrial-800 px-2">
              <div className={cn(
                "h-2 w-2 rounded-full",
                isSimulating ? "bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.3)]"
              )} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-industrial-400">
                {isSimulating ? 'SIMULATING' : 'READY'}
              </span>
            </div>
            
            <button
              onClick={onToggleSimulation}
              className={cn(
                "flex h-9 items-center gap-2 rounded-xl px-4 text-xs font-bold uppercase tracking-widest transition-all",
                isSimulating 
                  ? "bg-red-600/20 text-red-500 hover:bg-red-600/30" 
                  : "bg-green-600/20 text-green-500 hover:bg-green-600/30"
              )}
            >
              {isSimulating ? (
                <><Square size={16} fill="currentColor" /> STOP</>
              ) : (
                <><Play size={16} fill="currentColor" /> START</>
              )}
            </button>
            
            <button
              onClick={onResetSimulation}
              className="flex h-9 items-center gap-2 rounded-xl px-3 text-industrial-400 hover:bg-industrial-800 hover:text-industrial-100 transition-all"
              title="Reset Simulation"
            >
              <RotateCcw size={16} />
            </button>

            <div className="mx-1 h-6 w-px bg-industrial-800" />

            <button
              onClick={() => setGridVisible(!gridVisible)}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl transition-all",
                gridVisible ? "bg-industrial-800 text-industrial-100" : "text-industrial-500 hover:bg-industrial-800 hover:text-industrial-100"
              )}
              title="Toggle Grid"
            >
              <Grid3X3 size={16} />
            </button>
            
            <button
              className="flex h-9 w-9 items-center justify-center rounded-xl text-industrial-500 hover:bg-industrial-800 hover:text-industrial-100 transition-all"
              title="Save Schematic"
            >
              <Save size={16} />
            </button>

            <button
              className="flex h-9 w-9 items-center justify-center rounded-xl text-industrial-500 hover:bg-industrial-800 hover:text-industrial-100 transition-all"
              title="Export"
            >
              <Share2 size={16} />
            </button>

            <div className="mx-1 h-6 w-px bg-industrial-800" />

            <button
              onClick={() => zoomIn({ duration: 200 })}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-industrial-500 hover:bg-industrial-800 hover:text-industrial-100 transition-all"
              title="Zoom In"
            >
              <ZoomIn size={16} />
            </button>

            <button
              onClick={() => zoomOut({ duration: 200 })}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-industrial-500 hover:bg-industrial-800 hover:text-industrial-100 transition-all"
              title="Zoom Out"
            >
              <ZoomOut size={16} />
            </button>

            <button
              onClick={() => { zoomOut({ duration: 200 }); setTimeout(() => zoomOut({ duration: 200 }), 200); }}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-industrial-500 hover:bg-industrial-800 hover:text-industrial-100 transition-all"
              title="Fit View"
            >
              <Layers size={16} />
            </button>
          </div>
        </Panel>

        {/* Legend / Status Info */}
        <Panel position="bottom-left" className="mb-4 ml-4">
          <div className="flex flex-col gap-2 rounded-xl border border-industrial-800 bg-industrial-950/80 p-4 shadow-xl backdrop-blur-md">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-industrial-500 mb-1">
              Circuit Status
            </h4>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-6 rounded-full bg-yellow-500/50" />
                <span className="text-[9px] text-industrial-400">Powered Line</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-6 rounded-full bg-industrial-700" />
                <span className="text-[9px] text-industrial-400">Inactive Line</span>
              </div>
            </div>
          </div>
        </Panel>

        <Controls 
          className="!bg-industrial-900 !border-industrial-800 !shadow-2xl" 
          showInteractive={false}
        />
        <MiniMap 
          className="!bg-industrial-900 !border-industrial-800"
          nodeColor="#3a4146"
          maskColor="rgba(0, 0, 0, 0.3)"
          style={{ height: 120, width: 160 }}
        />
      </ReactFlow>
    </div>
  );
};

export default Canvas;
