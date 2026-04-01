import { formatNumber } from "../../utils/dataUtils";

export default function OrderFunnel({ data }) {
  const max = data[0].value;
  return (
    <div className="chart-card">
      <h3 className="chart-title">Embudo de Órdenes</h3>
      <div className="funnel-wrap">
        {data.map((stage, i) => {
          const pct = (stage.value / max) * 100;
          const dropPct = i > 0 ? (((data[i - 1].value - stage.value) / data[i - 1].value) * 100).toFixed(1) : null;
          return (
            <div key={i} className="funnel-stage">
              <div className="funnel-bar-wrap">
                <div
                  className="funnel-bar"
                  style={{ width: `${pct}%`, background: stage.color }}
                />
              </div>
              <div className="funnel-info">
                <span className="funnel-label">{stage.stage}</span>
                <span className="funnel-value">{formatNumber(stage.value)}</span>
                {dropPct && <span className="funnel-drop">-{dropPct}%</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
