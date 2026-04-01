import { formatNumber } from "../../utils/dataUtils";

export default function TopProducts({ products }) {
  const max = products[0]?.orders || 1;
  return (
    <div className="chart-card">
      <h3 className="chart-title">Top 15 Productos</h3>
      <div className="products-list">
        {products.map((p, i) => (
          <div key={i} className="product-row">
            <span className="product-rank">#{i + 1}</span>
            <div className="product-info">
              <span className="product-name">{p.product}</span>
              <div className="product-bar-wrap">
                <div className="product-bar" style={{ width: `${(p.orders / max) * 100}%` }} />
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
