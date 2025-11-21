"use client";

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

// Generate chart data for a specific complexity with proper curve shapes
function generateChartData(complexity: string) {
  // Use different n ranges and scaling to make each curve visually distinct
  let points: number[];
  let maxY = 100;

  switch (complexity) {
    case "O(1)":
      points = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      break;
    case "O(log n)":
      points = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512];
      break;
    case "O(n)":
      points = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      break;
    case "O(n log n)":
      points = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      break;
    case "O(n²)":
      points = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      break;
    case "O(2ⁿ)":
      points = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      break;
    case "O(n!)":
      points = [1, 2, 3, 4, 5, 6, 7];
      break;
    default:
      points = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  }

  return points.map((n, index) => {
    let value: number;

    switch (complexity) {
      case "O(1)":
        // Flat horizontal line
        value = 10;
        break;
      case "O(log n)":
        // Rises quickly at first, then bends and flattens
        value = Math.log2(n) * 10;
        break;
      case "O(n)":
        // Straight diagonal line
        value = n * 10;
        break;
      case "O(n log n)":
        // Slightly curved, above linear
        value = n * Math.log2(n + 1) * 3;
        break;
      case "O(n²)":
        // Parabola-like curve
        value = n * n;
        break;
      case "O(2ⁿ)":
        // Starts low, shoots up steeply
        value = Math.pow(2, n) / 10;
        break;
      case "O(n!)": {
        // Explosive growth - stays near bottom then shoots up
        const factorials = [1, 1, 2, 6, 24, 120, 720, 5040];
        value = factorials[n] / 50;
        break;
      }
      default:
        value = n * 10;
    }

    // Format the x-axis label based on complexity type
    let xLabel: string | number;
    if (complexity === "O(log n)") {
      xLabel = n;
    } else {
      xLabel = n;
    }

    return {
      n: xLabel,
      index: index + 1,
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
    <ChartContainer config={chartConfig} className="h-[200px] sm:h-[250px] w-full">
      <LineChart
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
          label={{
            value: "n",
            position: "insideBottomRight",
            offset: -5,
            className: "fill-muted-foreground text-xs",
          }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          width={35}
          label={{
            value: "ops",
            angle: -90,
            position: "insideLeft",
            className: "fill-muted-foreground text-xs",
          }}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent />}
        />
        <Line
          dataKey="operations"
          type="monotone"
          stroke={color}
          strokeWidth={3}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ChartContainer>
  );
}
