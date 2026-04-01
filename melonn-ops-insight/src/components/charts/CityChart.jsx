import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { formatNumber } from "../../utils/dataUtils";

const COLORS = ["#4929A1", "#5A3AB8", "#6B4BC5", "#7C5CD2", "#8D6DDF", "#9E7EEC", "#AE8FF9", "#130A5D", "#1E1487"];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    const d = payload[0].payload;
    return (
      <div className="tooltip">
        <div className="tooltip-label">{d.city}</div>
        <div className="tooltip-value">{formatNumber(d.orders)} órdenes</div>
        <div className="tooltip-pct">{d.percentage}% del total</div>
      </div>
    );
  }
  return null;
};

export default function CityChart({ cities }) {
  return (
    <div className="chart-card">
      <h3 className="chart-title">Distribución por Ciudad</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={cities} margin={{ top: 10, right: 10, left: -10, bottom: 40 }}>
          <XAxis dataKey="city" tick={{ fontSize: 11, fill: "#666", fontFamily: "Roboto" }} angle={-35} textAnchor="end" />
          <YAxis tick={{ fontSize: 11, fill: "#666", fontFamily: "Roboto" }} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="orders" radius={[4, 4, 0, 0]}>
            {cities.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
