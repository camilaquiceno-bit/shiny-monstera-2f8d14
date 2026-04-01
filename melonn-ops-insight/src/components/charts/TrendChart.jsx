import { ComposedChart, Line, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { formatNumber, formatCurrency } from "../../utils/dataUtils";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="tooltip">
        <div className="tooltip-label">{label}</div>
        {payload.map((p, i) => (
          <div key={i} className="tooltip-row">
            <span style={{ color: p.color }}>{p.name}: </span>
            <span>{p.name === "Órdenes" ? formatNumber(p.value) : formatCurrency(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function TrendChart({ data }) {
  return (
    <div className="chart-card chart-card--wide">
      <h3 className="chart-title">Crecimiento Mensual</h3>
      <ResponsiveContainer width="100%" height={260}>
        <ComposedChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#666", fontFamily: "Roboto" }} />
          <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#666", fontFamily: "Roboto" }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#666", fontFamily: "Roboto" }} tickFormatter={(v) => formatCurrency(v)} />
          <Tooltip content={<CustomTooltip />} />
          <Bar yAxisId="left" dataKey="orders" name="Órdenes" fill="#4929A1" radius={[4, 4, 0, 0]} opacity={0.85} />
          <Line yAxisId="right" type="monotone" dataKey="value" name="Valor" stroke="#130A5D" strokeWidth={2.5} dot={{ fill: "#130A5D", r: 4 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
