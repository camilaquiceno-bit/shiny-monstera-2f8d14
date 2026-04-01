import { Download, RefreshCw, Settings } from "lucide-react";

export default function Header({ fileName, onReset }) {
  return (
    <header className="app-header">
      <div className="header-left">
        <div className="melonn-logo">
          <div className="logo-icon" />
          <div className="logo-text">
            <span className="logo-brand">Melonn</span>
            <span className="logo-product">Ops Insight</span>
          </div>
        </div>
        {fileName && (
          <div className="header-file-badge">
            <span className="file-dot" />
            {fileName}
          </div>
        )}
      </div>
      <div className="header-right">
        <span className="header-period">Dic 2024</span>
        <button className="btn-icon" title="Resetear datos" onClick={onReset}>
          <RefreshCw size={16} />
        </button>
        <button className="btn-primary-sm">
          <Download size={14} />
          Exportar Reporte
        </button>
      </div>
    </header>
  );
}
