import { memo } from 'react';
import { BaseEdge, EdgeProps, getSmoothStepPath } from '@xyflow/react';
import { WireData } from '../../types/electrical';

interface CustomWireEdgeProps extends EdgeProps<any> {
  data: WireData;
  sourceX: number;
  sourceY: number;
  targetX: number;
  targetY: number;
  sourcePosition: any;
  targetPosition: any;
}

const CustomWireEdge = ({
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
  selected,
  id,
}: CustomWireEdgeProps) => {
  // Use smooth step path for orthogonal routing (only horizontal and vertical)
  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 0, // Sharp corners, no rounding
  });

  const wireData = data as WireData;
  const isOverheating = wireData?.isOverheating;
  
  // Determină tipul de highlight bazat pe eroare
  const getHighlightColor = () => {
    if (isOverheating) return '#FF0000'; // Roșu - temperatură
    if (wireData?.errorType === 'SHORT_CIRCUIT') return '#FF0000'; // Roșu - scurtcircuit
    if (wireData?.errorType === 'OVERLOAD') return '#FF6600'; // Portocaliu - suprasarcină
    if (wireData?.errorType === 'MISSING_PE') return '#FFFF00'; // Galben - lipsă PE
    if (wireData?.errorType === 'WRONG_SECTION') return '#FFA500'; // Portocaliu - secțiune greșită
    if (wireData?.errorType === 'INVALID_CONNECTION') return '#FF0000'; // Roșu - conexiune invalidă
    return null;
  };

  const highlightColor = getHighlightColor();
  const isHighlighted = wireData?.isHighlighted || highlightColor !== null;

  // Standard wire colors according to IEC 60446
  const colorMap: Record<string, { stroke: string; dash?: string }> = {
    'L1': { stroke: '#8B4513' }, // Brown - Phase 1
    'L2': { stroke: '#000000' }, // Black - Phase 2
    'L3': { stroke: '#808080' }, // Grey - Phase 3
    'N': { stroke: '#4169E1' },  // Blue - Neutral
    'PE': { stroke: 'url(#pe-stripe)' }, // Green-Yellow striped - Earth
    'DC+': { stroke: '#DC143C' }, // Red - DC Positive
    'DC-': { stroke: '#000000' }, // Black - DC Negative
    'SIGNAL': { stroke: '#FFFFFF' }, // White - Signal
  };

  const wireColor = colorMap[wireData?.type || 'L1']?.stroke || '#8B4513';
  const strokeWidth = Math.max(3, (wireData?.section || 1.5) * 1.5);

  // Calculate offset for parallel wires (to show multiple wires separately)
  const wireOffset = 4; // pixels offset between parallel wires
  const offsetIndex = parseInt(id?.split('-').pop() || '0') % 5; // Use ID to create consistent offset
  const offsetX = offsetIndex * wireOffset;
  const offsetY = offsetIndex * wireOffset;

  return (
    <>
      {/* Define PE stripe pattern */}
      <defs>
        <pattern id="pe-stripe" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)">
          <rect width="4" height="8" fill="#22C55E" />
          <rect x="4" width="4" height="8" fill="#FBBF24" />
        </pattern>
      </defs>
      
      {/* Wire shadow/outline for better visibility */}
      <BaseEdge
        path={edgePath}
        style={{
          stroke: 'rgba(0,0,0,0.3)',
          strokeWidth: strokeWidth + 4,
          opacity: 0.3,
        }}
      />
      
      {/* Main wire path */}
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          stroke: highlightColor || (isOverheating ? '#FF0000' : wireColor),
          strokeWidth,
          strokeLinecap: 'round',
          strokeLinejoin: 'miter',
          filter: isHighlighted ? `drop-shadow(0 0 6px ${highlightColor || '#FF0000'})` : isOverheating ? 'drop-shadow(0 0 5px #FF0000)' : 'none',
          transition: 'stroke 0.3s, stroke-width 0.3s, filter 0.3s',
        }}
      />
      
      {/* Highlight line for multi-wire visibility */}
      <BaseEdge
        path={edgePath}
        style={{
          stroke: 'rgba(255,255,255,0.4)',
          strokeWidth: strokeWidth * 0.3,
          opacity: 0.6,
          transform: `translate(${offsetX}px, ${offsetY}px)`,
        }}
      />
      
      {/* Selection highlight */}
      {selected && (
        <BaseEdge
          path={edgePath}
          style={{
            stroke: '#3B82F6',
            strokeWidth: strokeWidth + 4,
            opacity: 0.3,
            pointerEvents: 'none',
          }}
        />
      )}
      
      {/* Overheating or error warning glow */}
      {(isOverheating || isHighlighted) && (
        <BaseEdge
          path={edgePath}
          style={{
            stroke: highlightColor || '#FF0000',
            strokeWidth: strokeWidth + 6,
            opacity: 0.3,
            filter: 'blur(4px)',
            pointerEvents: 'none',
          }}
        />
      )}
    </>
  );
};

export default memo(CustomWireEdge);
