"use client";

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

// Generate chart data for different complexity curves
function generateChartData() {
  const points = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return points.map((n) => {
    // Scale down values to fit nicely in the chart
    const constant = 1;
    const logarithmic = Math.log2(n) * 2;
    const linear = n;
    const linearithmic = n * Math.log2(n);
    const quadratic = n * n;
    const cubic = Math.min(n * n * n, 100); // Cap for visibility
    const exponential = Math.min(Math.pow(2, n), 100); // Cap for visibility
    const factorial = Math.min(
      n <= 5 ? [1, 1, 2, 6, 24, 120][n] : 120,
      100
    ); // Cap for visibility

    return {
      n,
      "O(1)": constant,
      "O(log n)": Number(logarithmic.toFixed(2)),
      "O(n)": linear,
      "O(n log n)": Number(linearithmic.toFixed(2)),
      "O(n²)": quadratic,
      "O(n³)": cubic,
      "O(2ⁿ)": exponential,
      "O(n!)": factorial,
    };
  });
}

const chartData = generateChartData();

const chartConfig = {
  "O(1)": {
    label: "O(1) - Constant",
    color: "hsl(142, 76%, 36%)", // green-600
  },
  "O(log n)": {
    label: "O(log n) - Logarithmic",
    color: "hsl(217, 91%, 60%)", // blue-500
  },
  "O(n)": {
    label: "O(n) - Linear",
    color: "hsl(48, 96%, 53%)", // yellow-500
  },
  "O(n log n)": {
    label: "O(n log n) - Linearithmic",
    color: "hsl(25, 95%, 53%)", // orange-500
  },
  "O(n²)": {
    label: "O(n²) - Quadratic",
    color: "hsl(20, 79%, 45%)", // orange-600
  },
  "O(n³)": {
    label: "O(n³) - Cubic",
    color: "hsl(350, 89%, 60%)", // rose-500
  },
  "O(2ⁿ)": {
    label: "O(2ⁿ) - Exponential",
    color: "hsl(0, 84%, 60%)", // red-500
  },
  "O(n!)": {
    label: "O(n!) - Factorial",
    color: "hsl(0, 72%, 51%)", // red-600
  },
} satisfies ChartConfig;

interface ComplexityChartProps {
  detectedComplexity: string;
}

export function ComplexityChart({ detectedComplexity }: ComplexityChartProps) {
  // Define all complexity keys
  const allComplexities = [
    "O(1)",
    "O(log n)",
    "O(n)",
    "O(n log n)",
    "O(n²)",
    "O(n³)",
    "O(2ⁿ)",
    "O(n!)",
  ];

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
        {allComplexities.map((complexity) => {
          const isDetected = complexity === detectedComplexity;
          const config = chartConfig[complexity as keyof typeof chartConfig];

          return (
            <Line
              key={complexity}
              dataKey={complexity}
              type="monotone"
              stroke={config.color}
              strokeWidth={isDetected ? 3 : 1}
              strokeOpacity={isDetected ? 1 : 0.3}
              dot={false}
              activeDot={isDetected ? { r: 4 } : false}
            />
          );
        })}
      </LineChart>
    </ChartContainer>
  );
}
