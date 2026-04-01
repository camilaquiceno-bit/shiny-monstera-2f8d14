import { TrendingUp, TrendingDown, Minus } from "lucide-react";

export default function KPICard({ title, value, subtitle, trend, trendValue, color = "purple", icon: Icon }) {
  const trendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const TrendIcon = trendIcon;
  const trendColor = trend === "up" ? "#22c55e" : trend === "down" ? "#ef4444" : "#94a3b8";

  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <span className="kpi-title">{title}</span>
        {Icon && <div className="kpi-icon"><Icon size={18} /></div>}
      </div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-footer">
        {subtitle && <span className="kpi-subtitle">{subtitle}</span>}
        {trendValue && (
          <span className="kpi-trend" style={{ color: trendColor }}>
            <TrendIcon size={13} />
            {trendValue}
          </span>
        )}
      </div>
    </div>
  );
}
