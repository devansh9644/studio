'use client';

import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Pie, PieChart, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { RootState } from '@/lib/redux/store';
import type { Status } from '@/lib/types';

const chartColors = {
  Working: 'hsl(var(--chart-1))',
  Meeting: 'hsl(var(--chart-2))',
  Break: 'hsl(var(--chart-4))',
  Offline: 'hsl(var(--chart-5))',
};

export default function StatusChart() {
  const users = useSelector((state: RootState) => state.team.users);

  const chartData = useMemo(() => {
    const counts = users.reduce((acc, user) => {
      acc[user.status] = (acc[user.status] || 0) + 1;
      return acc;
    }, {} as Record<Status, number>);

    return Object.entries(counts).map(([name, value]) => ({
      name: name as Status,
      value,
      fill: chartColors[name as Status],
    }));
  }, [users]);

  const chartConfig = useMemo(() => {
    return chartData.reduce((acc, { name, fill }) => {
      acc[name] = { label: name, color: fill };
      return acc;
    }, {} as any);
  }, [chartData]);

  if (chartData.length === 0) {
    return null;
  }

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="items-center pb-0">
        <CardTitle>Status Distribution</CardTitle>
        <CardDescription>A look at what the team is up to</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
            <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60} strokeWidth={5}>
              {chartData.map((entry) => (
                <Cell key={`cell-${entry.name}`} fill={entry.fill} />
              ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
