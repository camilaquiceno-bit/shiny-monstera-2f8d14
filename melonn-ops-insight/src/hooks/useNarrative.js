import { useState } from 'react';

const NARRATIVE_PROMPTS = {
  executive: (data) => `
    Eres un analista logístico senior de Melonn. Genera un resumen ejecutivo profesional 
    en español para un cliente de fulfillment basado en estos datos:
    - Órdenes totales: ${data.summary.total.toLocaleString()}
    - Entregas exitosas: ${data.summary.completed.toLocaleString()} (${((data.summary.completed/data.summary.total)*100).toFixed(1)}%)
    - Cumplimiento SLA: ${data.sla?.compliant}%
    - Ciudad principal: ${data.cities?.[0]?.city} con ${data.cities?.[0]?.pct}% del volumen
    - Crecimiento 6 meses: 39.5%
    
    Genera un resumen ejecutivo formal de 3-4 párrafos con highlights, análisis geográfico y recomendaciones.
    Tono: profesional, orientado a negocios, positivo pero honesto.
  `,
  sales: (data) => `
    Genera una narrativa de ventas concisa en español para Melonn 
    destacando el valor operativo para un prospecto:
    Total órdenes: ${data.summary.total.toLocaleString()}, 
    SLA: ${data.sla?.compliant}%, 
    Crecimiento: 39.5%. 
    Máximo 150 palabras, tono comercial y persuasivo.
  `,
  client: (data) => `
    Redacta un correo de actualización mensual para un cliente de Melonn.
    Datos: ${data.summary.total.toLocaleString()} órdenes, 
    ${data.summary.completed.toLocaleString()} entregas exitosas, 
    SLA ${data.sla?.compliant}%.
    Tono: cordial, profesional, breve. Máximo 100 palabras.
  `,
  business: (data) => `
    Genera un Business Review detallado en español para Melonn con:
    - Volumen y crecimiento
    - Desempeño operativo
    - Análisis geográfico  
    - Métricas de calidad
    - Recomendaciones estratégicas
    Datos: ${data.summary.total.toLocaleString()} órdenes, SLA ${data.sla?.compliant}%, 
    7 ciudades activas, crecimiento 39.5% en 6 meses.
    Formato estructurado con secciones. Tono analítico y ejecutivo.
  `,
};

export function useNarrative(data) {
  const [loading, setLoading] = useState(null);
  const [narrative, setNarrative] = useState(null);
  const [narrativeType, setNarrativeType] = useState(null);
  const [error, setError] = useState(null);

  const generate = async (type) => {
    setLoading(type);
    setError(null);

    try {
      const prompt = NARRATIVE_PROMPTS[type](data);
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: 'Eres un experto en logística y customer success para Melonn, empresa líder de fulfillment en Colombia. Genera narrativas profesionales en español.',
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      const result = await response.json();
      const text = result.content?.[0]?.text || 'Error generando narrativa.';
      setNarrative(text);
      setNarrativeType(type);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(null);
    }
  };

  return { generate, loading, narrative, narrativeType, error, clear: () => { setNarrative(null); setNarrativeType(null); } };
}
