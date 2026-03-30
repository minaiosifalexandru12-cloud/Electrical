import React, { useState, useCallback } from 'react';
import { ReactFlowProvider, Node, Edge, useReactFlow } from '@xyflow/react';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import PropertiesPanel from './components/PropertiesPanel';
import SettingsModal from './components/SettingsModal';
import TheoryPanel from './components/TheoryPanel';
import { useSimulation } from './hooks/useSimulation';
import { ThemeProvider } from './contexts/ThemeContext';
import { ShieldAlert, Settings, BookOpen, Download, FileJson } from 'lucide-react';
import { ComponentData, WireData } from './types/electrical';
import { exportSchema, generateComplianceReport, printReport } from './lib/schemaExport';

const AppContent = () => {
  const [selectedNode, setSelectedNode] = useState<Node<ComponentData> | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<Edge<WireData> | null>(null);
  const [highlightedErrorNode, setHighlightedErrorNode] = useState<string | null>(null);
  const [showErrorPanel, setShowErrorPanel] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isTheoryOpen, setIsTheoryOpen] = useState(false);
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
    globalErrors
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

  const handleExportSchema = useCallback(() => {
    exportSchema(nodes, edges, 'Schema_Electrica');
  }, [nodes, edges]);

  const handlePrintReport = useCallback(() => {
    const report = generateComplianceReport(nodes, edges, globalErrors);
    printReport(report);
  }, [nodes, edges, globalErrors]);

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
