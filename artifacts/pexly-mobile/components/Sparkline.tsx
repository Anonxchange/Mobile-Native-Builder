import React from "react";
import Svg, { Path } from "react-native-svg";

type Props = {
  data: number[];
  color: string;
  width?: number;
  height?: number;
  strokeWidth?: number;
};

export function Sparkline({
  data,
  color,
  width = 80,
  height = 32,
  strokeWidth = 2,
}: Props) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);
  const points = data.map((v, i) => {
    const x = i * stepX;
    const y = height - ((v - min) / range) * height;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  });
  const d = `M${points.join(" L")}`;
  return (
    <Svg width={width} height={height}>
      <Path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
