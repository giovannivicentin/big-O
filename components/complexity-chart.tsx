"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

// Generate chart data for a specific complexity
function generateChartData(complexity: string) {
  const points = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20];

  return points.map((n) => {
    let value: number;

    switch (complexity) {
      case "O(1)":
        value = 1;
        break;
      case "O(log n)":
        value = Math.log2(n) * 3;
        break;
      case "O(n)":
        value = n;
        break;
      case "O(n log n)":
        value = n * Math.log2(n);
        break;
      case "O(n²)":
        value = n * n;
        break;
      case "O(n³)":
        value = Math.min(n * n * n, 400);
        break;
      case "O(2ⁿ)":
        value = Math.min(Math.pow(2, n), 400);
        break;
      case "O(n!)":
        if (n <= 6) {
          const factorials = [1, 1, 2, 6, 24, 120, 720];
          value = factorials[n];
        } else {
          value = 400;
        }
        break;
      default:
        value = n;
    }

    return {
      n,
      operations: Number(value.toFixed(2)),
    };
  });
}

const getComplexityColor = (complexity: string) => {
  switch (complexity) {
    case "O(1)":
      return "hsl(142, 76%, 36%)"; // green-600
    case "O(log n)":
      return "hsl(217, 91%, 60%)"; // blue-500
    case "O(n)":
      return "hsl(48, 96%, 53%)"; // yellow-500
    case "O(n log n)":
      return "hsl(25, 95%, 53%)"; // orange-500
    case "O(n²)":
      return "hsl(20, 79%, 45%)"; // orange-600
    case "O(n³)":
      return "hsl(350, 89%, 60%)"; // rose-500
    case "O(2ⁿ)":
      return "hsl(0, 84%, 60%)"; // red-500
    case "O(n!)":
      return "hsl(0, 72%, 51%)"; // red-600
    default:
      return "hsl(240, 5%, 64%)"; // gray-500
  }
};

interface ComplexityChartProps {
  detectedComplexity: string;
}

export function ComplexityChart({ detectedComplexity }: ComplexityChartProps) {
  const chartData = generateChartData(detectedComplexity);
  const color = getComplexityColor(detectedComplexity);

  const chartConfig = {
    operations: {
      label: detectedComplexity,
      color: color,
    },
  } satisfies ChartConfig;

  return (
    <ChartContainer config={chartConfig} className="h-[180px] sm:h-[220px] w-full">
      <AreaChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 0,
          right: 12,
          top: 12,
          bottom: 12,
        }}
      >
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="n"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          fontSize={11}
          label={{
            value: "n (input size)",
            position: "insideBottomRight",
            offset: -5,
            className: "fill-muted-foreground text-xs",
          }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          width={40}
          fontSize={11}
          label={{
            value: "operations",
            angle: -90,
            position: "insideLeft",
            className: "fill-muted-foreground text-xs",
          }}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="line" />}
        />
        <defs>
          <linearGradient id="fillOperations" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.8} />
            <stop offset="95%" stopColor={color} stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <Area
          dataKey="operations"
          type="monotone"
          fill="url(#fillOperations)"
          fillOpacity={0.4}
          stroke={color}
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  );
}
