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
 *
 * Formulas used:
 * - O(1):       y = 1
 * - O(log n):   y = log2(n)
 * - O(n):       y = n
 * - O(n log n): y = n * log2(n)
 * - O(n²):      y = n²
 * - O(2ⁿ):     y = 2^n
 * - O(n!):      y = n!
 *
 * Values are normalized to [0, 100] to fit the chart while preserving curve shape.
 */
function generateChartData(complexity: string) {
  // Define sample points for n
  // Use consistent range for most complexities, smaller for factorial
  let nValues: number[];

  if (complexity === "O(n!)") {
    // Factorial grows extremely fast, limit to n=1..8
    nValues = [1, 2, 3, 4, 5, 6, 7, 8];
  } else if (complexity === "O(2ⁿ)") {
    // Exponential also grows fast, use n=1..10
    nValues = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  } else {
    // Standard range for polynomial and logarithmic
    nValues = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  }

  // Compute raw y values using the correct mathematical formula
  const rawData = nValues.map((n) => {
    let y: number;

    switch (complexity) {
      case "O(1)":
        // Constant: y = 1 for all n
        y = 1;
        break;

      case "O(log n)":
        // Logarithmic: y = log2(n)
        // Note: log2(1) = 0, so we get [0, 1, 1.58, 2, 2.32, 2.58, 2.81, 3, 3.17, 3.32]
        y = Math.log2(n);
        break;

      case "O(n)":
        // Linear: y = n
        y = n;
        break;

      case "O(n log n)":
        // Linearithmic: y = n * log2(n)
        // For n=1, log2(1)=0, so y=0. For n=10, y=10*3.32=33.2
        y = n * Math.log2(n);
        break;

      case "O(n²)":
        // Quadratic: y = n²
        y = n * n;
        break;

      case "O(2ⁿ)":
        // Exponential: y = 2^n
        // Values: [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024]
        y = Math.pow(2, n);
        break;

      case "O(n!)":
        // Factorial: y = n!
        // Values: [1, 2, 6, 24, 120, 720, 5040, 40320]
        y = factorial(n);
        break;

      default:
        y = n;
    }

    return { n, rawY: y };
  });

  // Find max y for normalization
  const maxY = Math.max(...rawData.map(d => d.rawY));

  // Normalize to [0, 10000] range while preserving curve shape
  // For O(1), keep it flat at a visible level
  const normalizedData = rawData.map(({ n, rawY }) => {
    let normalizedY: number;

    if (complexity === "O(1)") {
      // Keep constant at 5000 for visibility
      normalizedY = 5000;
    } else if (maxY === 0) {
      normalizedY = 0;
    } else {
      // Normalize to 0-10000 range
      normalizedY = (rawY / maxY) * 10000;
    }

    return {
      n,
      operations: Number(normalizedY.toFixed(2)),
    };
  });

  /*
   * Verification (sanity checks):
   * For n = [1, 2, 4, 8, 16] with standard range:
   *
   * O(log n): [0, 1, 2, 3, 4] - rises quickly then flattens ✓
   * O(n):     [1, 2, 4, 8, 16] - straight line ✓
   * O(n log n): [0, 2, 8, 24, 64] - above O(n) ✓
   * O(n²):   [1, 4, 16, 64, 256] - above O(n log n) ✓
   * O(2ⁿ):  [2, 4, 16, 256, 65536] - explodes much faster ✓
   * O(n!):   [1, 2, 24, 40320, 2.09e13] - explodes even faster ✓
   *
   * Order for large n: O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)
   */

  return normalizedData;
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
