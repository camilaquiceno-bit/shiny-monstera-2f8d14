import { TrendingUp, MapPin, BarChart2, AlertTriangle, Zap } from "lucide-react";

const iconMap = { TrendingUp, MapPin, BarChart2, AlertTriangle, Zap };

const typeConfig = {
  positive: { border: "#4929A1", badge: "#4929A1", badgeText: "✓ Insight" },
  alert: { border: "#ef4444", badge: "#ef4444", badgeText: "⚠ Alerta" },
  opportunity: { border: "#f59e0b", badge: "#f59e0b", badgeText: "◈ Oportunidad" },
};

export default function InsightCards({ insights }) {
  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">AI Insight Engine</h2>
        <span className="section-badge">Análisis Automático</span>
      </div>
      <div className="insights-grid">
        {insights.map((insight, i) => {
          const Icon = iconMap[insight.icon] || TrendingUp;
          const config = typeConfig[insight.type];
          return (
            <div key={i} className="insight-card" style={{ borderLeftColor: config.border }}>
              <div className="insight-card-top">
                <div className="insight-icon-wrap" style={{ background: config.border + "18" }}>
                  <Icon size={18} style={{ color: config.border }} />
                </div>
                <span className="insight-badge" style={{ background: config.badge + "18", color: config.badge }}>
                  {config.badgeText}
                </span>
              </div>
              <div className="insight-metric" style={{ color: config.border }}>{insight.metric}</div>
              <div className="insight-label">{insight.label}</div>
              <h4 className="insight-title">{insight.title}</h4>
              <p className="insight-desc">{insight.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
