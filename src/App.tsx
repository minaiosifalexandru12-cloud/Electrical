import React, { useState, useCallback } from 'react';
import { ReactFlowProvider, Node, Edge, useReactFlow } from '@xyflow/react';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import PropertiesPanel from './components/PropertiesPanel';
import SettingsModal from './components/SettingsModal';
import TheoryPanel from './components/TheoryPanel';
import { useSimulation } from './hooks/useSimulation';
import { ThemeProvider } from './contexts/ThemeContext';
import { ShieldAlert, Settings, BookOpen, Download, FileJson, FileText, Database } from 'lucide-react';
import { ComponentData, WireData } from './types/electrical';
import { exportSchema, generateComplianceReport, printReport, exportI7ComplianceReport } from './lib/schemaExport';
import { testSchemas, loadSchema as loadTestSchema } from './testSchemas';

const AppContent = () => {
  const [selectedNode, setSelectedNode] = useState<Node<ComponentData> | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<Edge<WireData> | null>(null);
  const [highlightedErrorNode, setHighlightedErrorNode] = useState<string | null>(null);
  const [showErrorPanel, setShowErrorPanel] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isTheoryOpen, setIsTheoryOpen] = useState(false);
  const [showSchemaMenu, setShowSchemaMenu] = useState(false);
  const reactFlowInstance = useReactFlow();

  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onDrop,
    isSimulating,
    setIsSimulating,
    updateNodeData,
    updateEdgeData,
    deleteNode,
    deleteEdge,
    resetSimulation,
    globalErrors,
    setNodes,
    setEdges
  } = useSimulation();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      onDrop(event, reactFlowInstance);
    },
    [onDrop, reactFlowInstance]
  );

  const toggleSimulation = () => {
    setIsSimulating(!isSimulating);
  };

  const toggleNodeSwitch = useCallback((nodeId: string) => {
    // Toggle the isActive state of the node
    const node = nodes.find(n => n.id === nodeId);
    if (node) {
      updateNodeData(nodeId, { isActive: !node.data.isActive });
    }
  }, [nodes, updateNodeData]);

  const handleErrorClick = useCallback(() => {
    // Find the first component with an error and select it
    if (globalErrors.length > 0) {
      // Cycle through errors - find next error component
      let nextErrorIndex = 0;
      if (highlightedErrorNode) {
        const currentIndex = globalErrors.findIndex(e => e.component === nodes.find(n => n.id === highlightedErrorNode)?.data.label);
        nextErrorIndex = (currentIndex + 1) % globalErrors.length;
      }
      
      const errorComponent = globalErrors[nextErrorIndex].component;
      const nodeWithErrors = nodes.find(n => n.data.label === errorComponent || n.data.errors?.length > 0);
      
      if (nodeWithErrors) {
        setSelectedNode(nodeWithErrors);
        setHighlightedErrorNode(nodeWithErrors.id);
        setShowErrorPanel(true);
        // Center view on the node
        reactFlowInstance.fitView({ 
          nodes: [nodeWithErrors], 
          padding: 0.3,
          duration: 500
        });
      }
    }
  }, [globalErrors, nodes, reactFlowInstance, highlightedErrorNode]);

  const handleI7Report = useCallback(() => {
    exportI7ComplianceReport(nodes, edges);
  }, [nodes, edges]);

  const handleExportSchema = useCallback(() => {
    exportSchema(nodes, edges, 'Schema_Electrica');
  }, [nodes, edges]);

  const handlePrintReport = useCallback(() => {
    const report = generateComplianceReport(nodes, edges, globalErrors);
    printReport(report);
  }, [nodes, edges, globalErrors]);

  const handleLoadTestSchema = useCallback((schemaKey: string) => {
    const schema = testSchemas[schemaKey as keyof typeof testSchemas];
    if (schema) {
      // Reset simulation first
      resetSimulation();
      // Load the test schema
      setTimeout(() => {
        loadTestSchema(schema, setNodes, setEdges);
        setShowSchemaMenu(false);
      }, 100);
    }
  }, [resetSimulation, setNodes, setEdges]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg-primary text-text-primary">
      <Sidebar />
      <div className="relative flex flex-1 flex-col overflow-hidden">
        {/* Top Header / Breadcrumb */}
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-border-secondary bg-bg-primary px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-sm font-bold uppercase tracking-widest text-text-primary">
              New Schematic <span className="text-text-muted ml-2">v1.2.0</span>
            </h1>
          </div>

          {/* Error Banner */}
          {globalErrors.length > 0 && (
            <button
              onClick={handleErrorClick}
              className="flex animate-pulse items-center gap-2 rounded-full bg-accent-orange/20 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-accent-orange border border-accent-orange/30 hover:bg-accent-orange/30 transition-all cursor-pointer"
              title="Click pentru a vedea eroarea (ciclează prin toate erorile)"
            >
              <ShieldAlert size={14} />
              {globalErrors.length} Defecțiuni ({highlightedErrorNode ? `${globalErrors.findIndex(e => e.component === nodes.find(n => n.id === highlightedErrorNode)?.data.label) + 1}/${globalErrors.length}` : globalErrors[0].type})
            </button>
          )}

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-lg bg-bg-secondary px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-blue shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
              Project: Advanced Power Grid
            </div>

            {/* Test Schema Button */}
            <div className="relative">
              <button
                onClick={() => setShowSchemaMenu(!showSchemaMenu)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-secondary bg-bg-secondary text-text-muted hover:border-accent-green hover:text-accent-green transition-all"
                title="Încarcă Schema Test"
              >
                <Database size={18} />
              </button>

              {/* Schema Menu */}
              {showSchemaMenu && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-lg border border-border-secondary bg-bg-secondary shadow-xl z-50">
                  <div className="p-2 border-b border-border-secondary">
                    <p className="text-[10px] font-bold uppercase text-text-primary">Test Schemas</p>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    <button
                      onClick={() => handleLoadTestSchema('basicMotorCircuit')}
                      className="w-full px-4 py-2.5 text-left text-[11px] text-text-secondary hover:bg-bg-tertiary transition-all border-b border-border-secondary/50"
                    >
                      <div className="font-bold text-text-primary">Basic Motor Circuit</div>
                      <div className="text-[9px] text-text-muted mt-0.5">MCB + Contactor + Thermal + Motor</div>
                    </button>
                    <button
                      onClick={() => handleLoadTestSchema('rcdProtection')}
                      className="w-full px-4 py-2.5 text-left text-[11px] text-text-secondary hover:bg-bg-tertiary transition-all border-b border-border-secondary/50"
                    >
                      <div className="font-bold text-text-primary">RCD Protection</div>
                      <div className="text-[9px] text-text-muted mt-0.5">RCD + RCBO + Fuse + Socket</div>
                    </button>
                    <button
                      onClick={() => handleLoadTestSchema('timerControl')}
                      className="w-full px-4 py-2.5 text-left text-[11px] text-text-secondary hover:bg-bg-tertiary transition-all border-b border-border-secondary/50"
                    >
                      <div className="font-bold text-text-primary">Timer Control</div>
                      <div className="text-[9px] text-text-muted mt-0.5">On-Delay Timer + Contactor + Lamp</div>
                    </button>
                    <button
                      onClick={() => handleLoadTestSchema('errorCircuit')}
                      className="w-full px-4 py-2.5 text-left text-[11px] text-text-secondary hover:bg-bg-tertiary transition-all border-b border-border-secondary/50"
                    >
                      <div className="font-bold text-text-primary">Error Circuit</div>
                      <div className="text-[9px] text-text-muted mt-0.5">Tripped MCB + Blown Fuse + Errors</div>
                    </button>
                    <button
                      onClick={() => handleLoadTestSchema('vfdControl')}
                      className="w-full px-4 py-2.5 text-left text-[11px] text-text-secondary hover:bg-bg-tertiary transition-all"
                    >
                      <div className="font-bold text-text-primary">VFD Speed Control</div>
                      <div className="text-[9px] text-text-muted mt-0.5">VFD + Motor + Meters</div>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Export Schema Button */}
            <button
              onClick={handleExportSchema}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-secondary bg-bg-secondary text-text-muted hover:border-accent-blue hover:text-accent-blue transition-all"
              title="Exportă Schema (JSON)"
            >
              <Download size={18} />
            </button>

            {/* Print Report Button */}
            <button
              onClick={handlePrintReport}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-secondary bg-bg-secondary text-text-muted hover:border-accent-blue hover:text-accent-blue transition-all"
              title="Raport Conformitate (PDF)"
            >
              <FileJson size={18} />
            </button>

            {/* I7-2011 Compliance Report Button */}
            <button
              onClick={handleI7Report}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-secondary bg-bg-secondary text-text-muted hover:border-accent-green hover:text-accent-green transition-all"
              title="Raport Conformitate I7-2011"
            >
              <FileText size={18} />
            </button>

            {/* Theory Button */}
            <button
              onClick={() => setIsTheoryOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-secondary bg-bg-secondary text-text-muted hover:border-accent-blue hover:text-accent-blue transition-all"
              title="Teorie Electrică"
            >
              <BookOpen size={18} />
            </button>

            {/* Settings Button */}
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-secondary bg-bg-secondary text-text-muted hover:border-border-primary hover:text-text-primary transition-all"
              title="Setări"
            >
              <Settings size={18} />
            </button>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex flex-1 overflow-hidden">
          <Canvas
            onNodeSelect={setSelectedNode}
            onEdgeSelect={setSelectedEdge}
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={handleDrop}
            onDragOver={onDragOver}
            isSimulating={isSimulating}
            onToggleSimulation={toggleSimulation}
            onResetSimulation={resetSimulation}
            onToggleNodeSwitch={toggleNodeSwitch}
            highlightedErrorNode={highlightedErrorNode}
          />
        </main>
      </div>
      <PropertiesPanel
        selectedNode={selectedNode}
        selectedEdge={selectedEdge}
        globalErrors={globalErrors}
        onUpdateNode={updateNodeData}
        onUpdateEdge={updateEdgeData}
        onDeleteNode={deleteNode}
        onDeleteEdge={deleteEdge}
        forceShowErrors={showErrorPanel}
        onCloseErrors={() => setShowErrorPanel(false)}
      />
      
      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* Theory Panel */}
      <TheoryPanel
        isOpen={isTheoryOpen}
        onClose={() => setIsTheoryOpen(false)}
      />
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <ReactFlowProvider>
        <AppContent />
      </ReactFlowProvider>
    </ThemeProvider>
  );
};

export default App;
