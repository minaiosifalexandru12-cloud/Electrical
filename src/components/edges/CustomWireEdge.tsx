import { memo } from 'react';
import { BaseEdge, EdgeProps, getSmoothStepPath } from '@xyflow/react';
import { WireData } from '../../types/electrical';

interface CustomWireEdgeProps extends EdgeProps<any> {
  data: WireData;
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

  return (
    <>
      {/* Define PE stripe pattern */}
      <defs>
        <pattern id="pe-stripe" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)">
          <rect width="4" height="8" fill="#22C55E" />
          <rect x="4" width="4" height="8" fill="#FBBF24" />
        </pattern>
      </defs>
      
      {/* Main wire path */}
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          stroke: isOverheating ? '#FF0000' : wireColor,
          strokeWidth,
          strokeLinecap: 'round',
          strokeLinejoin: 'miter',
          filter: isOverheating ? 'drop-shadow(0 0 5px #FF0000)' : 'none',
          transition: 'stroke 0.3s, stroke-width 0.3s',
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
      
      {/* Overheating warning glow */}
      {isOverheating && (
        <BaseEdge
          path={edgePath}
          style={{
            stroke: '#FF0000',
            strokeWidth: strokeWidth + 4,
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
