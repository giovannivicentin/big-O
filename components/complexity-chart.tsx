"use client";

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

/**
 * Compute factorial for small n (used for O(n!))
 */
function factorial(n: number): number {
  if (n <= 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * Generate chart data for a specific complexity using mathematically correct formulas.
 * Shows ACTUAL computed values (not normalized) with appropriate n ranges.
 *
 * Formulas used:
 * - O(1):       y = 1
 * - O(log n):   y = log2(n)
 * - O(n):       y = n
 * - O(n log n): y = n * log2(n)
 * - O(n²):      y = n²
 * - O(2ⁿ):     y = 2^n
 * - O(n!):      y = n!
 */
function generateChartData(complexity: string) {
  // Define sample points for n based on complexity
  // Each complexity uses a range that makes sense for a Y-axis up to ~10000
  let nValues: number[];

  switch (complexity) {
    case "O(1)":
      // Constant - any range works, use 0-100 for visibility
      nValues = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
      break;
    case "O(log n)":
      // Logarithmic - use large n values to show the flattening curve
      // log2(10000) ≈ 13.29, so we scale the result
      nValues = [1, 10, 100, 500, 1000, 2000, 3000, 5000, 7000, 10000];
      break;
    case "O(n)":
      // Linear - n goes up to 10000
      nValues = [0, 1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000];
      break;
    case "O(n log n)":
      // Linearithmic - n up to ~720 gives y ≈ 10000
      nValues = [1, 50, 100, 150, 200, 300, 400, 500, 600, 700];
      break;
    case "O(n²)":
      // Quadratic - n up to 100 gives y = 10000
      nValues = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
      break;
    case "O(2ⁿ)":
      // Exponential - n up to ~13 gives y ≈ 8192
      nValues = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
      break;
    case "O(n!)":
      // Factorial - n up to 7 gives y = 5040, n=8 gives 40320
      nValues = [1, 2, 3, 4, 5, 6, 7];
      break;
    default:
      nValues = [0, 1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000];
  }

  // Compute actual y values using the correct mathematical formula
  const data = nValues.map((n) => {
    let y: number;

    switch (complexity) {
      case "O(1)":
        // Constant: y = 1 (scaled to 100 for visibility)
        y = 100;
        break;

      case "O(log n)":
        // Logarithmic: y = log2(n)
        // Scale by 750 so log2(10000) ≈ 13.29 * 750 ≈ 9967
        y = n <= 0 ? 0 : Math.log2(n) * 750;
        break;

      case "O(n)":
        // Linear: y = n
        y = n;
        break;

      case "O(n log n)":
        // Linearithmic: y = n * log2(n)
        // At n=700, y = 700 * log2(700) ≈ 700 * 9.45 ≈ 6615
        y = n <= 0 ? 0 : n * Math.log2(n);
        break;

      case "O(n²)":
        // Quadratic: y = n²
        // At n=100, y = 10000
        y = n * n;
        break;

      case "O(2ⁿ)":
        // Exponential: y = 2^n
        // At n=13, y = 8192
        y = Math.pow(2, n);
        break;

      case "O(n!)":
        // Factorial: y = n!
        // At n=7, y = 5040
        y = factorial(n);
        break;

      default:
        y = n;
    }

    return {
      n,
      operations: Number(y.toFixed(2)),
    };
  });

  return data;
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
          width={45}
          domain={[0, 10000]}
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
