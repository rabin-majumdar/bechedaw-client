"use client";

import {
    Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart,
    ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

export const chartColors = ["#C2410C", "#1E1B4B", "#3F7D58", "#7C4D8B", "#A8743A", "#6B7280"];

interface Series {
    key: string;
    label: string;
    color?: string;
}

export function TrendChart({
    data,
    series,
    type = "bar",
    format = (n: number) => String(n),
}: {
    data: Record<string, string | number>[];
    series: Series[];
    type?: "bar" | "area";
    format?: (n: number) => string;
}) {
    const parts = [
        <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#E6D5BE" vertical={false} />,
        <XAxis key="x" dataKey="month" tick={{ fontSize: 12, fill: "#5B6270" }} tickLine={false} axisLine={false} />,
        <YAxis key="y" tick={{ fontSize: 12, fill: "#5B6270" }} tickLine={false} axisLine={false} width={52} allowDecimals={false} />,
        <Tooltip key="tip" formatter={(v) => format(Number(v))} contentStyle={{ borderRadius: 12, border: "1px solid #E6D5BE" }} />,
        ...(series.length > 1 ? [<Legend key="legend" />] : []),
    ];
    const margin = { top: 8, right: 8, left: 0, bottom: 0 };

    return (
        <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
                {type === "bar" ? (
                    <BarChart data={data} margin={margin}>
                        {parts}
                        {series.map((s, i) => (
                            <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color ?? chartColors[i]} radius={[6, 6, 0, 0]} />
                        ))}
                    </BarChart>
                ) : (
                    <AreaChart data={data} margin={margin}>
                        {parts}
                        {series.map((s, i) => (
                            <Area
                                key={s.key}
                                type="monotone"
                                dataKey={s.key}
                                name={s.label}
                                stroke={s.color ?? chartColors[i]}
                                fill={s.color ?? chartColors[i]}
                                fillOpacity={0.15}
                                strokeWidth={2}
                            />
                        ))}
                    </AreaChart>
                )}
            </ResponsiveContainer>
        </div>
    );
}

export function DonutChart({ data }: { data: { name: string; value: number; color?: string }[] }) {
    const total = data.reduce((s, d) => s + d.value, 0);
    if (total === 0) {
        return <p className="py-24 text-center text-sm text-muted-foreground">No data yet</p>;
    }
    return (
        <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={2}>
                        {data.map((d, i) => (
                            <Cell key={d.name} fill={d.color ?? chartColors[i % chartColors.length]} />
                        ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E6D5BE" }} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}