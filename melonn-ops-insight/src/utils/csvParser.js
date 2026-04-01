import Papa from 'papaparse';

/**
 * Parse a CSV/JSON file and transform into the app data model.
 * Falls back to mock data if shape is unrecognised.
 */
export function parseFile(file) {
  return new Promise((resolve, reject) => {
    if (file.name.endsWith('.json')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target.result);
          resolve(parsed);
        } catch {
          reject(new Error('Invalid JSON file'));
        }
      };
      reader.readAsText(file);
    } else {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (result) => resolve(transformCSV(result.data)),
        error: reject,
      });
    }
  });
}

function transformCSV(rows) {
  // Expected columns: city, orders, channel, product, units, month, status, value
  const summary = {
    total: rows.length,
    completed: rows.filter(r => r.status === 'Entregado').length,
    failed: rows.filter(r => r.status === 'Fallido').length,
    inTransit: rows.filter(r => r.status === 'Tránsito').length,
  };

  const cityMap = {};
  rows.forEach(r => {
    if (r.city) cityMap[r.city] = (cityMap[r.city] || 0) + 1;
  });
  const cities = Object.entries(cityMap)
    .map(([city, orders]) => ({ city, orders, pct: Math.round((orders / rows.length) * 100) }))
    .sort((a, b) => b.orders - a.orders)
    .slice(0, 7);

  return { summary, cities, raw: rows };
}
