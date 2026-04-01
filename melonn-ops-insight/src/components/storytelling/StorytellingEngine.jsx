import { useState } from "react";
import { Loader2, Copy, Check } from "lucide-react";
import { generateNarrative, narrativeTypes } from "../../utils/narrativeEngine";

export default function StorytellingEngine({ data }) {
  const [narratives, setNarratives] = useState({});
  const [loading, setLoading] = useState({});
  const [active, setActive] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (type) => {
    setLoading(prev => ({ ...prev, [type]: true }));
    setActive(type);
    try {
      const text = await generateNarrative(type, data);
      setNarratives(prev => ({ ...prev, [type]: text }));
    } catch (e) {
      setNarratives(prev => ({ ...prev, [type]: "Error al generar la narrativa. Verifica la conexión con la API." }));
    }
    setLoading(prev => ({ ...prev, [type]: false }));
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
        <span className="section-badge ai-badge">Powered by Claude</span>
      </div>
      <p className="storytelling-desc">
        Genera narrativas ejecutivas automáticas basadas en los datos operativos cargados.
      </p>

      <div className="narrative-buttons">
        {Object.entries(narrativeTypes).map(([type, config]) => (
          <button
            key={type}
            className={`narrative-btn ${active === type ? "narrative-btn--active" : ""}`}
            onClick={() => handleGenerate(type)}
            disabled={loading[type]}
          >
            {loading[type] ? <Loader2 size={16} className="spin" /> : <span>{config.icon}</span>}
            {config.label}
          </button>
        ))}
      </div>

      {active && (
        <div className="narrative-output">
          <div className="narrative-output-header">
            <span className="narrative-type-label">
              {narrativeTypes[active]?.icon} {narrativeTypes[active]?.label}
            </span>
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
              {narratives[active]?.split("\n").map((line, i) =>
                line ? <p key={i}>{line}</p> : <br key={i} />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
