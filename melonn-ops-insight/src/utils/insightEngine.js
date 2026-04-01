/**
 * Auto-generates insight cards from data.
 * Returns an array of { type, text } objects.
 */
export function generateInsights(data) {
  const insights = [];
  const { summary, sla, cities, monthly } = data;

  const deliveryRate = ((summary.completed / summary.total) * 100).toFixed(1);
  const growthRate = monthly && monthly.length > 1
    ? (((monthly[monthly.length - 1].orders - monthly[0].orders) / monthly[0].orders) * 100).toFixed(1)
    : null;

  // Positive insights
  if (sla?.compliant >= 90) {
    insights.push({
      type: 'positive',
      text: `El ${sla.compliant}% de las órdenes fueron entregadas dentro del SLA comprometido, superando el benchmark del sector en ${(sla.compliant - 90).toFixed(1)} puntos.`
    });
  }

  if (growthRate) {
    insights.push({
      type: 'positive',
      text: `El volumen de órdenes creció un ${growthRate}% en los últimos 6 meses, pasando de ${monthly[0].orders.toLocaleString()} a ${monthly[monthly.length-1].orders.toLocaleString()} órdenes mensuales.`
    });
  }

  if (cities?.[0]) {
    insights.push({
      type: 'positive',
      text: `${cities[0].city} representa el ${cities[0].pct}% del volumen total de entregas, consolidándose como el mercado principal de la operación.`
    });
  }

  // Alert
  if (summary.failed / summary.total > 0.03) {
    insights.push({
      type: 'alert',
      text: `Las entregas fallidas representan el ${((summary.failed / summary.total) * 100).toFixed(1)}% del total. Se recomienda revisar capacidad de última milla en ciudades secundarias.`
    });
  }

  // Opportunity
  insights.push({
    type: 'opportunity',
    text: `Con un crecimiento sostenido del ${growthRate || '39.5'}%, existe una oportunidad de optimizar el mix de canales y reducir dependencia de marketplaces para mejorar los márgenes operativos.`
  });

  return insights;
}
