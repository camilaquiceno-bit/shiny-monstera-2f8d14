# Melonn Ops Insight
## AI Logistics Intelligence Engine

Herramienta web que transforma datos operativos de Amazon QuickSight en visualizaciones claras, insights comerciales automáticos y entregables listos para clientes.

---

## Instalación y desarrollo local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Build para producción
npm run build
```

---

## Estructura del proyecto

```
melonn-ops-insight/
├── src/
│   ├── App.jsx                         # Componente principal (self-contained)
│   ├── main.jsx                        # Entry point React
│   ├── styles/
│   │   └── globals.css                 # Estilos globales / Tailwind base
│   ├── data/
│   │   └── mockData.js                 # Datos ficticios realistas + generateInsights()
│   ├── utils/
│   │   ├── dataUtils.js                # parseCSV, formatNumber, formatCurrency
│   │   └── narrativeEngine.js          # generateNarrative() via Claude API
│   └── components/
│       ├── dashboard/
│       │   ├── Header.jsx              # Barra superior con logo Melonn
│       │   └── DashboardTabs.jsx       # Pestañas de sección
│       ├── charts/
│       │   ├── OrderFunnel.jsx         # Embudo de órdenes
│       │   ├── CityChart.jsx           # Distribución por ciudad (BarChart)
│       │   ├── TrendChart.jsx          # Crecimiento mensual (ComposedChart)
│       │   ├── ChannelChart.jsx        # Canal de ventas (PieChart)
│       │   ├── SLAChart.jsx            # Evolución logística (LineChart)
│       │   └── TopProducts.jsx         # Top 15 productos
│       ├── insights/
│       │   └── InsightCards.jsx        # AI Insight Engine cards
│       ├── storytelling/
│       │   └── StorytellingEngine.jsx  # AI Storytelling con 4 tipos de narrativa
│       ├── upload/
│       │   └── DataUpload.jsx          # Carga de CSV/JSON
│       └── ui/
│           └── KPICard.jsx             # Tarjeta de indicador KPI
├── index.html
├── vite.config.js
├── tailwind.config.js
├── netlify.toml
└── package.json
```

---

## Secciones del dashboard

| Pestaña | Contenido |
|---|---|
| ⚡ Eficiencia Operativa | KPIs, embudo de órdenes, distribución por estado |
| 🗺️ Dominio Geográfico | Ciudades, canales de venta, top 15 productos |
| 🛡️ Confianza & SLA | Métricas de SLA, satisfacción, NPS, evolución |
| 📈 Tendencias | KPIs de crecimiento, chart mensual compuesto |
| 🤖 AI Insights | Insight Cards automáticos + AI Storytelling Engine |

---

## AI Storytelling Engine

El módulo de narrativa usa la API de Claude (claude-sonnet-4-20250514).

### Tipos de narrativa disponibles:
- **✨ Executive Narrative** — Resumen ejecutivo completo
- **📊 Business Review** — Análisis profundo para reportes
- **✉️ Client Update** — Correo breve para clientes
- **🚀 Sales Narrative** — Pitch comercial optimizado

La API key de Anthropic se inyecta automáticamente en el entorno Claude.ai.
Para uso fuera de Claude.ai, configura `VITE_ANTHROPIC_API_KEY` en `.env`.

---

## Branding Melonn

| Token | Valor |
|---|---|
| Primary | `#4929A1` |
| Secondary | `#4727AC` |
| Accent | `#130A5D` |
| Background | `#F8F7FC` |
| Heading Font | Sora |
| Body Font | Roboto |

---

## Deploy en Netlify

```bash
npm run build
# Subir carpeta /dist a Netlify
# O conectar repo y configurar:
# Build command: npm run build
# Publish directory: dist
```

El archivo `netlify.toml` ya incluye la configuración de redirects para SPA.

---

## Roadmap futuro

- [ ] Integración directa con QuickSight API
- [ ] Exportación de reporte PDF real
- [ ] Multi-cliente (selector de cliente en header)
- [ ] Comparativa período anterior automática
- [ ] Alertas configurables por umbral de KPI
- [ ] Modo presentación (pantalla completa por sección)
