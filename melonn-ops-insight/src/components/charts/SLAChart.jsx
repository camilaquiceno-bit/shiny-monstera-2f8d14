import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="tooltip">
        <div className="tooltip-label">{label}</div>
        {payload.map((p, i) => (
          <div key={i} className="tooltip-row">
            <span style={{ color: p.color }}>{p.name}: </span>
            <span>{p.value}{p.name === "SLA %" ? "%" : p.name === "Satisfacción" ? "/5" : "%"}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function SLAChart({ data }) {
  return (
    <div className="chart-card chart-card--wide">
      <h3 className="chart-title">Evolución del Desempeño Logístico</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#666", fontFamily: "Roboto" }} />
          <YAxis domain={[85, 100]} tick={{ fontSize: 11, fill: "#666", fontFamily: "Roboto" }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend formatter={(v) => <span style={{ fontSize: 12, fontFamily: "Roboto", color: "#444" }}>{v}</span>} />
          <Line type="monotone" dataKey="sla" name="SLA %" stroke="#4929A1" strokeWidth={2.5} dot={{ fill: "#4929A1", r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
