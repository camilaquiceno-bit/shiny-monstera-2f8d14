import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { formatNumber } from "../../utils/dataUtils";

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    const d = payload[0].payload;
    return (
      <div className="tooltip">
        <div className="tooltip-label">{d.channel}</div>
        <div className="tooltip-value">{formatNumber(d.orders)} órdenes</div>
        <div className="tooltip-pct">{d.percentage}%</div>
      </div>
    );
  }
  return null;
};

export default function ChannelChart({ channels }) {
  return (
    <div className="chart-card">
      <h3 className="chart-title">Canal de Ventas</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={channels} dataKey="orders" nameKey="channel" cx="50%" cy="45%" innerRadius={55} outerRadius={95} paddingAngle={3}>
            {channels.map((entry, i) => <Cell key={i} fill={entry.color} />)}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend formatter={(v) => <span style={{ fontSize: 12, fontFamily: "Roboto", color: "#444" }}>{v}</span>} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
