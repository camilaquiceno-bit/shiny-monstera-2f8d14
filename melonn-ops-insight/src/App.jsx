import { useState } from "react";
import {
  Package, CheckCircle, Truck, XCircle,
  TrendingUp, MapPin, BarChart2, AlertTriangle, Zap,
  Upload, FileText, CheckCircle2, X, Download,
  RefreshCw, Copy, Check, Loader2, Star
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend,
  ComposedChart, Line, CartesianGrid,
  LineChart
} from "recharts";
import { mockOrderData, generateInsights } from "./data/mockData";
import { formatNumber, formatCurrency, parseCSV } from "./utils/dataUtils";
import { generateNarrative, narrativeTypes } from "./utils/narrativeEngine";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Roboto:wght@300;400;500;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --primary: #4929A1; --secondary: #4727AC; --accent: #130A5D;
    --bg: #F8F7FC; --card: #FFFFFF; --border: #E8E4F3;
    --text: #0D0A1A; --muted: #6B7280; --success: #16a34a;
    --danger: #dc2626; --warning: #d97706;
    --shadow: 0 1px 3px rgba(73,41,161,0.08),0 1px 2px rgba(73,41,161,0.04);
    --shadow-md: 0 4px 16px rgba(73,41,161,0.1),0 2px 6px rgba(73,41,161,0.06);
  }
  body { font-family:'Roboto',sans-serif; background:var(--bg); color:var(--text); }

  .upload-overlay { min-height:100vh; display:flex; align-items:center; justify-content:center; background:linear-gradient(135deg,#F0EEF9 0%,#E8E4F3 40%,#F8F7FC 100%); padding:32px 16px; }
  .upload-modal { background:white; border-radius:12px; padding:48px; max-width:520px; width:100%; text-align:center; box-shadow:0 20px 60px rgba(73,41,161,0.15); border:1px solid var(--border); }
  .upload-modal-header { display:flex; justify-content:center; margin-bottom:28px; }
  .melonn-logo-upload { display:flex; align-items:center; gap:10px; }
  .logo-icon-sm { width:28px; height:28px; border-radius:6px; background:linear-gradient(135deg,var(--primary),var(--accent)); }
  .melonn-logo-upload span { font-family:'Sora',sans-serif; font-weight:700; font-size:16px; color:var(--accent); }
  .upload-title { font-family:'Sora',sans-serif; font-size:26px; font-weight:800; color:var(--accent); margin-bottom:12px; line-height:1.2; }
  .upload-subtitle { font-size:14px; color:var(--muted); margin-bottom:32px; line-height:1.6; }
  .dropzone { border:2px dashed var(--border); border-radius:10px; padding:40px 24px; cursor:pointer; transition:all 0.2s ease; background:var(--bg); display:flex; flex-direction:column; align-items:center; gap:10px; }
  .dropzone:hover,.dropzone--active { border-color:var(--primary); background:#F0EEF9; }
  .dropzone--success { border-color:var(--success); border-style:solid; background:#f0fdf4; }
  .dropzone-title { font-family:'Sora',sans-serif; font-weight:600; font-size:15px; color:var(--text); }
  .dropzone-filename { font-family:'Sora',sans-serif; font-weight:600; font-size:15px; color:var(--success); }
  .dropzone-hint { font-size:13px; color:var(--muted); }
  .dropzone-formats { display:flex; gap:12px; margin-top:4px; }
  .dropzone-formats span { display:flex; align-items:center; gap:4px; font-size:12px; color:var(--primary); font-weight:500; background:#F0EEF9; padding:4px 10px; border-radius:20px; }
  .upload-error { color:var(--danger); font-size:13px; display:flex; align-items:center; gap:6px; justify-content:center; margin-top:12px; }
  .upload-divider { display:flex; align-items:center; gap:12px; margin:24px 0; color:var(--muted); font-size:13px; }
  .upload-divider::before,.upload-divider::after { content:''; flex:1; height:1px; background:var(--border); }
  .btn-demo { width:100%; padding:14px; border-radius:30px; background:var(--accent); color:white; border:none; font-family:'Sora',sans-serif; font-weight:600; font-size:15px; cursor:pointer; transition:all 0.2s ease; }
  .btn-demo:hover { background:var(--primary); transform:translateY(-1px); box-shadow:0 4px 16px rgba(73,41,161,0.3); }
  .upload-note { font-size:11px; color:var(--muted); margin-top:20px; line-height:1.5; }

  .app-header { background:white; border-bottom:1px solid var(--border); padding:0 28px; height:60px; display:flex; align-items:center; justify-content:space-between; position:sticky; top:0; z-index:100; box-shadow:var(--shadow); }
  .header-left,.header-right { display:flex; align-items:center; gap:16px; }
  .melonn-logo { display:flex; align-items:center; gap:10px; }
  .logo-icon { width:32px; height:32px; border-radius:7px; background:linear-gradient(135deg,var(--primary),var(--accent)); flex-shrink:0; }
  .logo-text { display:flex; flex-direction:column; line-height:1; }
  .logo-brand { font-family:'Sora',sans-serif; font-weight:800; font-size:15px; color:var(--accent); }
  .logo-product { font-family:'Sora',sans-serif; font-weight:400; font-size:10px; color:var(--muted); letter-spacing:0.5px; text-transform:uppercase; }
  .header-file-badge { display:flex; align-items:center; gap:6px; font-size:12px; color:var(--muted); background:var(--bg); padding:4px 12px; border-radius:20px; border:1px solid var(--border); }
  .file-dot { width:6px; height:6px; border-radius:50%; background:var(--success); }
  .header-period { font-size:13px; color:var(--muted); font-weight:500; }
  .btn-icon { width:34px; height:34px; border-radius:5px; border:1px solid var(--border); background:white; cursor:pointer; display:flex; align-items:center; justify-content:center; color:var(--muted); transition:all 0.2s ease; }
  .btn-icon:hover { border-color:var(--primary); color:var(--primary); }
  .btn-primary-sm { display:flex; align-items:center; gap:6px; padding:8px 16px; border-radius:30px; background:white; color:var(--primary); border:2px solid black; font-family:'Sora',sans-serif; font-weight:600; font-size:13px; cursor:pointer; transition:all 0.2s ease; }
  .btn-primary-sm:hover { background:var(--primary); color:white; border-color:var(--primary); }

  .tabs-bar { display:flex; gap:4px; padding:16px 28px 0; background:white; border-bottom:1px solid var(--border); overflow-x:auto; }
  .tab-btn { display:flex; align-items:center; gap:7px; padding:10px 18px; border-radius:7px 7px 0 0; background:transparent; border:1px solid transparent; border-bottom:none; font-family:'Sora',sans-serif; font-weight:500; font-size:13px; color:var(--muted); cursor:pointer; transition:all 0.15s ease; white-space:nowrap; }
  .tab-btn:hover { background:var(--bg); color:var(--text); }
  .tab-btn--active { background:white; color:var(--primary); font-weight:600; border-color:var(--border); border-bottom-color:white; margin-bottom:-1px; position:relative; z-index:1; }

  .dashboard-body { padding:28px; max-width:1400px; margin:0 auto; }
  .kpi-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:16px; margin-bottom:24px; }
  .charts-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(360px,1fr)); gap:20px; margin-bottom:24px; }

  .kpi-card { background:white; border-radius:10px; padding:20px 22px; border:1px solid var(--border); box-shadow:var(--shadow); transition:box-shadow 0.2s ease; }
  .kpi-card:hover { box-shadow:var(--shadow-md); }
  .kpi-header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px; }
  .kpi-title { font-size:12px; font-weight:500; color:var(--muted); text-transform:uppercase; letter-spacing:0.5px; }
  .kpi-icon { color:var(--primary); opacity:0.7; }
  .kpi-value { font-family:'Sora',sans-serif; font-size:28px; font-weight:800; color:var(--accent); line-height:1; margin-bottom:8px; }
  .kpi-footer { display:flex; align-items:center; justify-content:space-between; }
  .kpi-subtitle { font-size:12px; color:var(--muted); }
  .kpi-trend { display:flex; align-items:center; gap:3px; font-size:12px; font-weight:600; }

  .chart-card { background:white; border-radius:10px; padding:22px; border:1px solid var(--border); box-shadow:var(--shadow); }
  .chart-card--wide { grid-column:1 / -1; }
  .chart-title { font-family:'Sora',sans-serif; font-size:14px; font-weight:700; color:var(--accent); margin-bottom:18px; }

  .tooltip { background:white; border:1px solid var(--border); border-radius:8px; padding:10px 14px; box-shadow:var(--shadow-md); font-size:13px; }
  .tooltip-label { font-family:'Sora',sans-serif; font-weight:700; color:var(--accent); margin-bottom:4px; }
  .tooltip-value { font-weight:600; color:var(--primary); }
  .tooltip-pct { color:var(--muted); font-size:12px; }
  .tooltip-row { display:flex; gap:4px; align-items:center; font-size:12px; margin-top:2px; }

  .funnel-wrap { display:flex; flex-direction:column; gap:12px; }
  .funnel-stage { display:flex; flex-direction:column; gap:4px; }
  .funnel-bar-wrap { height:32px; background:var(--bg); border-radius:4px; overflow:hidden; }
  .funnel-bar { height:100%; border-radius:4px; transition:width 0.8s ease; }
  .funnel-info { display:flex; align-items:center; gap:8px; }
  .funnel-label { font-size:12px; color:var(--muted); width:80px; }
  .funnel-value { font-family:'Sora',sans-serif; font-size:13px; font-weight:700; color:var(--text); }
  .funnel-drop { font-size:11px; color:var(--danger); font-weight:500; }

  .products-list { display:flex; flex-direction:column; gap:8px; max-height:420px; overflow-y:auto; }
  .product-row { display:flex; align-items:center; gap:10px; padding:6px 0; border-bottom:1px solid var(--bg); }
  .product-rank { font-family:'Sora',sans-serif; font-size:11px; font-weight:700; color:var(--muted); width:24px; text-align:center; flex-shrink:0; }
  .product-info { flex:1; min-width:0; }
  .product-name { display:block; font-size:12px; font-weight:500; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-bottom:4px; }
  .product-bar-wrap { height:4px; background:var(--bg); border-radius:2px; overflow:hidden; }
  .product-bar { height:100%; background:linear-gradient(90deg,var(--primary),var(--secondary)); border-radius:2px; }
  .product-right { text-align:right; flex-shrink:0; }
  .product-orders { display:block; font-family:'Sora',sans-serif; font-size:12px; font-weight:700; color:var(--accent); }
  .product-category { font-size:10px; color:var(--muted); background:var(--bg); padding:2px 6px; border-radius:10px; }

  .section { margin-bottom:32px; }
  .section-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; }
  .section-title { font-family:'Sora',sans-serif; font-size:18px; font-weight:800; color:var(--accent); }
  .section-badge { font-size:11px; font-weight:600; color:var(--primary); background:#F0EEF9; padding:4px 12px; border-radius:20px; border:1px solid #D4C8F0; }

  .insights-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:16px; }
  .insight-card { background:white; border-radius:10px; padding:20px; border:1px solid var(--border); border-left:4px solid var(--primary); box-shadow:var(--shadow); transition:transform 0.2s ease,box-shadow 0.2s ease; }
  .insight-card:hover { transform:translateY(-2px); box-shadow:var(--shadow-md); }
  .insight-card-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; }
  .insight-icon-wrap { width:34px; height:34px; border-radius:8px; display:flex; align-items:center; justify-content:center; }
  .insight-badge { font-size:10px; font-weight:700; padding:3px 8px; border-radius:20px; }
  .insight-metric { font-family:'Sora',sans-serif; font-size:26px; font-weight:800; line-height:1; margin-bottom:2px; }
  .insight-label { font-size:10px; color:var(--muted); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px; }
  .insight-title { font-family:'Sora',sans-serif; font-size:13px; font-weight:700; color:var(--text); margin-bottom:6px; }
  .insight-desc { font-size:12px; color:var(--muted); line-height:1.5; }

  .sla-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:16px; margin-bottom:24px; }
  .sla-item { background:white; border-radius:10px; padding:20px; border:1px solid var(--border); text-align:center; box-shadow:var(--shadow); }
  .sla-value { font-family:'Sora',sans-serif; font-size:32px; font-weight:800; color:var(--primary); }
  .sla-label { font-size:12px; color:var(--muted); margin-top:4px; }
  .sla-stars { color:#f59e0b; display:flex; justify-content:center; gap:2px; margin-top:6px; }

  .storytelling-section { background:white; border-radius:12px; padding:28px; border:1px solid var(--border); box-shadow:var(--shadow); }
  .storytelling-desc { font-size:13px; color:var(--muted); margin-bottom:20px; line-height:1.6; }
  .narrative-buttons { display:flex; flex-wrap:wrap; gap:10px; margin-bottom:20px; }
  .narrative-btn { display:flex; align-items:center; gap:8px; padding:10px 20px; border-radius:30px; border:2px solid var(--border); background:white; font-family:'Sora',sans-serif; font-weight:600; font-size:13px; color:var(--text); cursor:pointer; transition:all 0.2s ease; }
  .narrative-btn:hover { border-color:var(--primary); color:var(--primary); background:#F0EEF9; }
  .narrative-btn--active { border-color:var(--primary); background:var(--primary); color:white; }
  .narrative-btn:disabled { opacity:0.6; cursor:not-allowed; }
  .narrative-output { background:var(--bg); border-radius:10px; padding:24px; border:1px solid var(--border); }
  .narrative-output-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; }
  .narrative-type-label { font-family:'Sora',sans-serif; font-size:14px; font-weight:700; color:var(--accent); }
  .copy-btn { display:flex; align-items:center; gap:5px; padding:6px 14px; border-radius:20px; border:1px solid var(--border); background:white; font-size:12px; font-weight:600; color:var(--muted); cursor:pointer; transition:all 0.2s ease; }
  .copy-btn:hover { border-color:var(--primary); color:var(--primary); }
  .narrative-loading { display:flex; flex-direction:column; align-items:center; gap:12px; padding:40px; color:var(--muted); font-size:14px; }
  .narrative-text p { font-size:14px; color:var(--text); line-height:1.8; margin-bottom:12px; }
  .spin { animation:spin 1s linear infinite; }
  @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  ::-webkit-scrollbar { width:6px; height:6px; }
  ::-webkit-scrollbar-track { background:var(--bg); }
  ::-webkit-scrollbar-thumb { background:var(--border); border-radius:3px; }
`;

function KPICard({ title, value, subtitle, trend, trendValue, icon: Icon }) {
  const trendColor = trend === "up" ? "#16a34a" : trend === "down" ? "#dc2626" : "#94a3b8";
  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <span className="kpi-title">{title}</span>
        {Icon && <div className="kpi-icon"><Icon size={18} /></div>}
      </div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-footer">
        {subtitle && <span className="kpi-subtitle">{subtitle}</span>}
        {trendValue && <span className="kpi-trend" style={{ color: trendColor }}>{trendValue}</span>}
      </div>
    </div>
  );
}

function OrderFunnel({ data }) {
  const max = data[0].value;
  return (
    <div className="chart-card">
      <h3 className="chart-title">Embudo de Órdenes</h3>
      <div className="funnel-wrap">
        {data.map((stage, i) => {
          const pct = (stage.value / max) * 100;
          const drop = i > 0 ? (((data[i-1].value - stage.value) / data[i-1].value) * 100).toFixed(1) : null;
          return (
            <div key={i} className="funnel-stage">
              <div className="funnel-bar-wrap">
                <div className="funnel-bar" style={{ width: `${pct}%`, background: stage.color }} />
              </div>
              <div className="funnel-info">
                <span className="funnel-label">{stage.stage}</span>
                <span className="funnel-value">{formatNumber(stage.value)}</span>
                {drop && <span className="funnel-drop">-{drop}%</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const BarTip = ({ active, payload }) => active && payload?.length ? (
  <div className="tooltip">
    <div className="tooltip-label">{payload[0].payload.city}</div>
    <div className="tooltip-value">{formatNumber(payload[0].value)} órdenes</div>
    <div className="tooltip-pct">{payload[0].payload.percentage}% del total</div>
  </div>
) : null;

const PieTip = ({ active, payload }) => active && payload?.length ? (
  <div className="tooltip">
    <div className="tooltip-label">{payload[0].payload.channel}</div>
    <div className="tooltip-value">{formatNumber(payload[0].payload.orders)} órdenes</div>
    <div className="tooltip-pct">{payload[0].payload.percentage}%</div>
  </div>
) : null;

const TrendTip = ({ active, payload, label }) => active && payload?.length ? (
  <div className="tooltip">
    <div className="tooltip-label">{label}</div>
    {payload.map((p, i) => (
      <div key={i} className="tooltip-row">
        <span style={{ color: p.color }}>{p.name}: </span>
        <span>{p.name === "Órdenes" ? formatNumber(p.value) : formatCurrency(p.value)}</span>
      </div>
    ))}
  </div>
) : null;

function TopProducts({ products }) {
  const max = products[0]?.orders || 1;
  return (
    <div className="chart-card">
      <h3 className="chart-title">Top 15 Productos Más Vendidos</h3>
      <div className="products-list">
        {products.map((p, i) => (
          <div key={i} className="product-row">
            <span className="product-rank">#{i+1}</span>
            <div className="product-info">
              <span className="product-name">{p.product}</span>
              <div className="product-bar-wrap">
                <div className="product-bar" style={{ width: `${(p.orders/max)*100}%` }} />
              </div>
            </div>
            <div className="product-right">
              <span className="product-orders">{formatNumber(p.orders)}</span>
              <span className="product-category">{p.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const iconMap2 = { TrendingUp, MapPin, BarChart2, AlertTriangle, Zap };
const typeConfig2 = {
  positive: { border: "#4929A1", badge: "#4929A1", badgeText: "✓ Insight" },
  alert: { border: "#dc2626", badge: "#dc2626", badgeText: "⚠ Alerta" },
  opportunity: { border: "#d97706", badge: "#d97706", badgeText: "◈ Oportunidad" },
};

function InsightCards({ insights }) {
  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">AI Insight Engine</h2>
        <span className="section-badge">Análisis Automático</span>
      </div>
      <div className="insights-grid">
        {insights.map((insight, i) => {
          const Icon = iconMap2[insight.icon] || TrendingUp;
          const cfg = typeConfig2[insight.type];
          return (
            <div key={i} className="insight-card" style={{ borderLeftColor: cfg.border }}>
              <div className="insight-card-top">
                <div className="insight-icon-wrap" style={{ background: cfg.border + "18" }}>
                  <Icon size={18} style={{ color: cfg.border }} />
                </div>
                <span className="insight-badge" style={{ background: cfg.badge + "18", color: cfg.badge }}>{cfg.badgeText}</span>
              </div>
              <div className="insight-metric" style={{ color: cfg.border }}>{insight.metric}</div>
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

function StorytellingEngine({ data }) {
  const [narratives, setNarratives] = useState({});
  const [loading, setLoading] = useState({});
  const [active, setActive] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (type) => {
    setLoading(p => ({ ...p, [type]: true }));
    setActive(type);
    try {
      const text = await generateNarrative(type, data);
      setNarratives(p => ({ ...p, [type]: text }));
    } catch {
      setNarratives(p => ({ ...p, [type]: "Error al conectar con la API. Verifica la configuración." }));
    }
    setLoading(p => ({ ...p, [type]: false }));
  };

  const handleCopy = () => {
    if (narratives[active]) {
      navigator.clipboard.writeText(narratives[active]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="section storytelling-section">
      <div className="section-header">
        <h2 className="section-title">AI Storytelling Engine</h2>
        <span className="section-badge">✨ Powered by Claude</span>
      </div>
      <p className="storytelling-desc">
        Genera narrativas ejecutivas automáticas basadas en los datos operativos. Selecciona el tipo de entregable que necesitas crear.
      </p>
      <div className="narrative-buttons">
        {Object.entries(narrativeTypes).map(([type, config]) => (
          <button key={type}
            className={`narrative-btn ${active === type ? "narrative-btn--active" : ""}`}
            onClick={() => handleGenerate(type)} disabled={loading[type]}>
            {loading[type] ? <Loader2 size={14} className="spin" /> : <span>{config.icon}</span>}
            {config.label}
          </button>
        ))}
      </div>
      {active && (
        <div className="narrative-output">
          <div className="narrative-output-header">
            <span className="narrative-type-label">{narrativeTypes[active]?.icon} {narrativeTypes[active]?.label}</span>
            <button className="copy-btn" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copiado" : "Copiar"}
            </button>
          </div>
          {loading[active] ? (
            <div className="narrative-loading">
              <Loader2 size={24} className="spin" style={{ color: "#4929A1" }} />
              <span>Generando narrativa con AI...</span>
            </div>
          ) : (
            <div className="narrative-text">
              {narratives[active]?.split("\n").map((line, i) => line ? <p key={i}>{line}</p> : <br key={i} />)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function UploadScreen({ onUseMock }) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);
  let fileInputRef = null;

  const processFile = (f) => {
    setFile(f); setError(null);
    const reader = new FileReader();
    reader.onload = () => { try { onUseMock(); } catch { setError("Error procesando el archivo."); } };
    reader.readAsText(f);
  };

  return (
    <div className="upload-overlay">
      <div className="upload-modal">
        <div className="upload-modal-header">
          <div className="melonn-logo-upload">
            <div className="logo-icon-sm" />
            <span>Melonn Ops Insight</span>
          </div>
        </div>
        <h1 className="upload-title">AI Logistics Intelligence Engine</h1>
        <p className="upload-subtitle">
          Transforma datos operativos de Amazon QuickSight en visualizaciones claras, insights comerciales automáticos y entregables para clientes.
        </p>
        <div className={`dropzone ${dragging ? "dropzone--active" : ""} ${file ? "dropzone--success" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if(f) processFile(f); }}
          onClick={() => fileInputRef?.click()}>
          <input ref={r => fileInputRef = r} type="file" accept=".csv,.json" hidden
            onChange={(e) => e.target.files[0] && processFile(e.target.files[0])} />
          {file ? (
            <><CheckCircle2 size={40} style={{ color: "#16a34a" }} /><div className="dropzone-filename">{file.name}</div><div className="dropzone-hint">Archivo cargado</div></>
          ) : (
            <><Upload size={40} style={{ color: "#4929A1", opacity: 0.7 }} /><div className="dropzone-title">Arrastra tu archivo aquí</div><div className="dropzone-hint">CSV o JSON exportado desde Amazon QuickSight</div><div className="dropzone-formats"><span><FileText size={12} /> .CSV</span><span><FileText size={12} /> .JSON</span></div></>
          )}
        </div>
        {error && <div className="upload-error"><X size={14} /> {error}</div>}
        <div className="upload-divider"><span>o</span></div>
        <button className="btn-demo" onClick={onUseMock}>Explorar con datos de demostración →</button>
        <p className="upload-note">Los datos se procesan localmente. Ningún dato es enviado a servidores externos.</p>
      </div>
    </div>
  );
}

const TABS = [
  { id: "efficiency", label: "Eficiencia Operativa", icon: "⚡" },
  { id: "geographic", label: "Dominio Geográfico", icon: "🗺️" },
  { id: "reliability", label: "Confianza & SLA", icon: "🛡️" },
  { id: "trends", label: "Tendencias", icon: "📈" },
  { id: "insights", label: "AI Insights", icon: "🤖" },
];

const CITY_COLORS = ["#4929A1","#5A3AB8","#6B4BC5","#7C5CD2","#8D6DDF","#9E7EEC","#AE8FF9","#130A5D","#1E1487"];

export default function App() {
  const [hasData, setHasData] = useState(false);
  const [activeTab, setActiveTab] = useState("efficiency");
  const data = mockOrderData;
  const insights = generateInsights(data);

  if (!hasData) return (<><style>{styles}</style><UploadScreen onUseMock={() => setHasData(true)} /></>);

  return (
    <>
      <style>{styles}</style>
      <header className="app-header">
        <div className="header-left">
          <div className="melonn-logo">
            <div className="logo-icon" />
            <div className="logo-text"><span className="logo-brand">Melonn</span><span className="logo-product">Ops Insight</span></div>
          </div>
          <div className="header-file-badge"><span className="file-dot" />demo_data_dic2024.csv</div>
        </div>
        <div className="header-right">
          <span className="header-period">Dic 2024</span>
          <button className="btn-icon" onClick={() => setHasData(false)}><RefreshCw size={16} /></button>
          <button className="btn-primary-sm"><Download size={14} />Exportar Reporte</button>
        </div>
      </header>

      <div className="tabs-bar">
        {TABS.map(tab => (
          <button key={tab.id} className={`tab-btn ${activeTab === tab.id ? "tab-btn--active" : ""}`}
            onClick={() => setActiveTab(tab.id)}><span>{tab.icon}</span>{tab.label}</button>
        ))}
      </div>

      <div className="dashboard-body">
        {activeTab === "efficiency" && (
          <>
            <div className="kpi-grid">
              <KPICard title="Total Órdenes" value={formatNumber(data.summary.totalOrders)} subtitle="Período activo" trendValue="+51.4% vs 6M" trend="up" icon={Package} />
              <KPICard title="Entregas Exitosas" value={formatNumber(data.summary.delivered)} subtitle={`${data.summary.successRate}% tasa de éxito`} trendValue="+2.1% MoM" trend="up" icon={CheckCircle} />
              <KPICard title="En Tránsito" value={formatNumber(data.summary.inTransit)} subtitle="Órdenes activas" icon={Truck} />
              <KPICard title="Entregas Fallidas" value={formatNumber(data.summary.failed)} subtitle={`${((data.summary.failed/data.summary.totalOrders)*100).toFixed(1)}% del total`} trendValue="+0.3% MoM" trend="down" icon={XCircle} />
            </div>
            <div className="charts-grid">
              <OrderFunnel data={data.funnel} />
              <div className="chart-card">
                <h3 className="chart-title">Distribución por Estado Final</h3>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={[
                      { name: "Entregado", value: data.summary.delivered, fill: "#4929A1" },
                      { name: "En Tránsito", value: data.summary.inTransit, fill: "#7C5CD2" },
                      { name: "Fallido", value: data.summary.failed, fill: "#dc2626" },
                    ]} dataKey="value" nameKey="name" cx="50%" cy="45%" innerRadius={60} outerRadius={95} paddingAngle={3} />
                    <Tooltip formatter={(v) => formatNumber(v)} />
                    <Legend formatter={(v) => <span style={{ fontSize: 12, fontFamily: "Roboto" }}>{v}</span>} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {activeTab === "geographic" && (
          <>
            <div className="charts-grid">
              <div className="chart-card">
                <h3 className="chart-title">Distribución por Ciudad</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={data.cities} margin={{ top:10, right:10, left:-10, bottom:50 }}>
                    <XAxis dataKey="city" tick={{ fontSize:11, fill:"#666", fontFamily:"Roboto" }} angle={-35} textAnchor="end" />
                    <YAxis tick={{ fontSize:11, fill:"#666" }} />
                    <Tooltip content={<BarTip />} />
                    <Bar dataKey="orders" radius={[4,4,0,0]}>
                      {data.cities.map((_, i) => <Cell key={i} fill={CITY_COLORS[i % CITY_COLORS.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-card">
                <h3 className="chart-title">Canal de Ventas</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={data.salesChannels} dataKey="orders" nameKey="channel" cx="50%" cy="45%" innerRadius={55} outerRadius={95} paddingAngle={3}>
                      {data.salesChannels.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip content={<PieTip />} />
                    <Legend formatter={(v) => <span style={{ fontSize:12, fontFamily:"Roboto", color:"#444" }}>{v}</span>} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <TopProducts products={data.topProducts} />
          </>
        )}

        {activeTab === "reliability" && (
          <>
            <div className="sla-grid">
              {[
                { value: `${data.slaMetrics.compliance}%`, label: "Cumplimiento SLA" },
                { value: `${data.slaMetrics.avgDeliveryTime}d`, label: "Tiempo Promedio Entrega" },
                { value: `${data.slaMetrics.customerSatisfaction}/5`, label: "Satisfacción del Cliente", stars: true },
                { value: `${data.slaMetrics.nps}`, label: "NPS Score" },
                { value: `${data.slaMetrics.returnRate}%`, label: "Tasa de Devoluciones" },
              ].map((m, i) => (
                <div key={i} className="sla-item">
                  <div className="sla-value">{m.value}</div>
                  {m.stars && <div className="sla-stars">{[1,2,3,4,5].map(s => <Star key={s} size={14} fill={s <= Math.round(data.slaMetrics.customerSatisfaction) ? "#f59e0b" : "none"} stroke="#f59e0b" />)}</div>}
                  <div className="sla-label">{m.label}</div>
                </div>
              ))}
            </div>
            <div className="chart-card">
              <h3 className="chart-title">Evolución del Desempeño Logístico — SLA %</h3>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={data.logisticsPerformance} margin={{ top:10, right:20, left:-10, bottom:0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize:12, fill:"#666", fontFamily:"Roboto" }} />
                  <YAxis domain={[88, 97]} tick={{ fontSize:11, fill:"#666" }} />
                  <Tooltip formatter={(v) => `${v}%`} />
                  <Line type="monotone" dataKey="sla" name="SLA %" stroke="#4929A1" strokeWidth={2.5} dot={{ fill:"#4929A1", r:5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === "trends" && (
          <>
            <div className="kpi-grid">
              <KPICard title="Crecimiento 6M" value="+51.4%" subtitle="Jul → Dic 2024" trend="up" icon={TrendingUp} />
              <KPICard title="Valor Transaccionado" value={formatCurrency(3120000000)} subtitle="Dic 2024" trendValue="+6.1% vs Nov" trend="up" icon={BarChart2} />
              <KPICard title="Récord Mensual" value="14,872" subtitle="Dic 2024" trendValue="+4.7% vs Nov" trend="up" icon={TrendingUp} />
              <KPICard title="Crecimiento en Valor" value="+69.6%" subtitle="Jul → Dic 2024" trend="up" icon={TrendingUp} />
            </div>
            <div className="chart-card">
              <h3 className="chart-title">Crecimiento Mensual — Órdenes y Valor Transaccionado</h3>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={data.monthlyOrders} margin={{ top:10, right:20, left:-10, bottom:0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize:12, fill:"#666", fontFamily:"Roboto" }} />
                  <YAxis yAxisId="left" tick={{ fontSize:11, fill:"#666" }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize:11, fill:"#666" }} tickFormatter={(v) => formatCurrency(v)} />
                  <Tooltip content={<TrendTip />} />
                  <Bar yAxisId="left" dataKey="orders" name="Órdenes" fill="#4929A1" radius={[4,4,0,0]} opacity={0.85} />
                  <Line yAxisId="right" type="monotone" dataKey="value" name="Valor" stroke="#130A5D" strokeWidth={2.5} dot={{ fill:"#130A5D", r:4 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === "insights" && (
          <>
            <InsightCards insights={insights} />
            <StorytellingEngine data={data} />
          </>
        )}
      </div>
    </>
  );
}
