const tabs = [
  { id: "efficiency", label: "Eficiencia Operativa", icon: "⚡" },
  { id: "geographic", label: "Dominio Geográfico", icon: "🗺️" },
  { id: "reliability", label: "Confianza & SLA", icon: "🛡️" },
  { id: "trends", label: "Tendencias", icon: "📈" },
];

export default function DashboardTabs({ active, onChange }) {
  return (
    <div className="tabs-bar">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`tab-btn ${active === tab.id ? "tab-btn--active" : ""}`}
          onClick={() => onChange(tab.id)}
        >
          <span>{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
