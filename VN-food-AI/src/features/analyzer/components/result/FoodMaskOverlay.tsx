import Svg, { Polygon } from "react-native-svg";

export interface FoodMaskOverlayProps {
  items: import("@/features/analyzer/mapping/analyzeMapper").DetectedItem[];
  imageSize: { width: number; height: number } | null;
}

const COLORS = ["#E69F3A", "#6CC24A", "#2BB7E8", "#E85D9A", "#9B6CE8"];

export const FoodMaskOverlay = ({ items, imageSize }: FoodMaskOverlayProps) => {
  if (!items?.length || !imageSize) return null;
  const toPoints = (polygon: number[][]) =>
    polygon.map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <Svg
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 10,
      }}
      viewBox={`0 0 ${imageSize.width} ${imageSize.height}`}
      preserveAspectRatio="xMidYMid slice">
      {items.map((item, i) => {
        const color = COLORS[i % COLORS.length];
        return (item.maskPolygons ?? []).map((polygon, j) => (
          <Polygon
            key={`${i}-${j}`}
            points={toPoints(polygon)}
            fill={color}
            fillOpacity={0.28}
            stroke={color}
            strokeWidth={3}
          />
        ));
      })}
    </Svg>
  );
};
