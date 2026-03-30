import { BaseEdge, EdgeProps, getBezierPath } from '@xyflow/react';
import { WireData } from '../../types/electrical';

const WireEdge = ({
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
}: EdgeProps<any>) => {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const wireData = data as WireData;
  const isOverheating = wireData?.isOverheating;

  // Colors based on wire type
  const colorMap: Record<string, string> = {
    'L1': '#8B4513', // Brown
    'L2': '#000000', // Black
    'L3': '#808080', // Grey
    'N': '#0000FF',  // Blue
    'PE': '#FFFF00', // Yellow (will handle stripe with CSS)
  };

  const wireColor = colorMap[wireData?.type || 'L1'];
  
  const strokeWidth = (wireData?.section || 1.5) * 1.5;

  return (
    <>
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          stroke: isOverheating ? '#ff0000' : wireColor,
          strokeWidth,
          filter: isOverheating ? 'drop-shadow(0 0 5px #ff0000)' : 'none',
          transition: 'stroke 0.3s, stroke-width 0.3s',
        }}
      />
      {wireData?.type === 'PE' && (
        <BaseEdge
          path={edgePath}
          style={{
            ...style,
            stroke: '#008000', // Green stripe for PE
            strokeWidth: strokeWidth / 2,
            strokeDasharray: '4 4',
            pointerEvents: 'none',
          }}
        />
      )}
      {isOverheating && (
        <BaseEdge
          path={edgePath}
          style={{
            ...style,
            stroke: '#ff0000',
            strokeWidth: strokeWidth + 2,
            opacity: 0.4,
            filter: 'blur(2px)',
            pointerEvents: 'none',
          }}
        />
      )}
    </>
  );
};

export default WireEdge;
