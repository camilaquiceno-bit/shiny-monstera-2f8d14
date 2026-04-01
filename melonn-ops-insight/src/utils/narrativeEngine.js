export const narrativeTypes = {
  executive: {
    label: "Executive Narrative",
    icon: "✨",
    prompt: (data) => `You are a senior logistics consultant writing for Melonn, a leading ecommerce fulfillment company in Colombia. 
    
Generate a professional executive narrative (3-4 paragraphs) in Spanish summarizing the following operational data:
- Total orders: ${data.summary.totalOrders.toLocaleString()}
- Delivery success rate: ${data.summary.successRate}%
- SLA compliance: ${data.slaMetrics.compliance}%
- Main market: Bogotá (${data.cities[0].percentage}%)
- Monthly growth: +51.4% over 6 months
- Customer satisfaction: ${data.slaMetrics.customerSatisfaction}/5 stars
- NPS: ${data.slaMetrics.nps}

Write in a confident, executive tone. Highlight strengths, market position, and strategic outlook. Use concrete numbers. Format with clear paragraphs.`,
  },
  sales: {
    label: "Sales Narrative",
    icon: "🚀",
    prompt: (data) => `You are a sales consultant at Melonn preparing a pitch narrative in Spanish.

Generate a compelling sales narrative (2-3 paragraphs) highlighting:
- ${data.summary.totalOrders.toLocaleString()} orders processed
- ${data.summary.successRate}% delivery success rate  
- ${data.slaMetrics.compliance}% SLA compliance
- Coverage in ${data.cities.length - 1} major Colombian cities
- ${data.salesChannels[0].channel} leading with ${data.salesChannels[0].percentage}% of orders

Make it persuasive and benefit-focused. Emphasize reliability, scale, and competitive advantages. Short punchy sentences that close deals.`,
  },
  client: {
    label: "Client Update",
    icon: "✉️",
    prompt: (data) => `You are a customer success manager at Melonn writing a brief client update email in Spanish.

Write a friendly, professional email update (2 short paragraphs + key metrics) covering:
- ${data.summary.totalOrders.toLocaleString()} total orders this period
- ${data.summary.successRate}% successful deliveries
- ${data.slaMetrics.avgDeliveryTime} days average delivery time
- Top performing channel: ${data.salesChannels[0].channel}
- SLA compliance: ${data.slaMetrics.compliance}%

Keep it warm, concise, and client-friendly. Include a clear subject line. End with a positive forward-looking statement.`,
  },
  review: {
    label: "Business Review",
    icon: "📊",
    prompt: (data) => `You are a business analyst at Melonn preparing a detailed business review document in Spanish.

Generate a structured business review (4-5 paragraphs with sections) covering:

OPERATIONAL PERFORMANCE:
- ${data.summary.totalOrders.toLocaleString()} orders, ${data.summary.successRate}% success rate
- ${data.summary.failed} failed deliveries (${((data.summary.failed/data.summary.totalOrders)*100).toFixed(1)}%)
- ${data.slaMetrics.compliance}% SLA compliance

GEOGRAPHIC ANALYSIS:
${data.cities.slice(0,4).map(c => `- ${c.city}: ${c.percentage}%`).join('\n')}

GROWTH METRICS:
- 51.4% order growth over 6 months
- NPS: ${data.slaMetrics.nps}
- Customer satisfaction: ${data.slaMetrics.customerSatisfaction}/5

Include an executive summary, key achievements, areas for improvement, and strategic recommendations.`,
  },
};

export const generateNarrative = async (type, data) => {
  const config = narrativeTypes[type];
  const prompt = config.prompt(data);

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const result = await response.json();
  return result.content?.[0]?.text || "Error generating narrative.";
};
