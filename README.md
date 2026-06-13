# GrowthPilot AI - React Frontend

This is the React frontend application for **GrowthPilot AI**, built using Vite, Tailwind CSS, Lucide Icons, and Recharts.

---

## Folder Structure

```text
frontend/
├── package.json          # Frontend dependencies and dev scripts
├── vite.config.js        # Vite config & localhost:5000 API proxies
├── tailwind.config.js    # Indigo, slate, and emerald color systems
├── postcss.config.js     # PostCSS configurations
├── index.html            # Landing page wrapper (Inter fonts, SVG logo)
└── src/
    ├── main.jsx          # React DOM mounting entry point
    ├── App.jsx           # Tab Routing, theme hooks, simulator alerts
    ├── index.css         # Light/Dark variables, glassmorphisms, SVG flows
    ├── components/
    │   ├── Sidebar.jsx   # Tab switches & Lucide Icons
    │   ├── Header.jsx    # Healthchecks, themes, simulator headers
    │   ├── MetricCard.jsx # KPI cards & values formatting
    │   ├── CustomerUploadModal.jsx # CSV uploading & row error reporter
    │   ├── CampaignDetailsModal.jsx # Delivery funnels, logs & AI insight panels
    │   └── CampaignSimulatorProgress.jsx # Live tickers and delivery bars
    ├── services/
    │   └── api.js        # Fetch wrapper for Flask backend
    ├── hooks/
    │   └── useTheme.js   # Light/Dark mode localStorage cache helper
    └── pages/
        ├── Dashboard.jsx # Metric highlights, revenue charts, AI recommends
        ├── GrowthAgent.jsx # Conversational GPT agent & templates selectors
        ├── Customers.jsx # Demographic grids, search, filters & exporters
        ├── Campaigns.jsx # Campaign grids & drilldown drawers
        ├── Analytics.jsx # Recharts lines, bars, pies, and funnel pipelines
        └── Architecture.jsx # Animated SVG flow diagram of event pipelines
```

---

## Installation & Setup

### Prerequisites
* Node.js (v16.0.0 or higher)
* NPM (v7.0.0 or higher)

### Setup Instructions
1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Install the node packages:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   * Runs locally on: `http://localhost:3000` (or the default Vite port e.g. `5173`, but proxy is configured to route `/api` to the backend on `http://localhost:5000`).

---

## Environmental Configurations

For local execution, Vite handles proxy routing from the `vite.config.js` settings:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true
  }
}
```

For hosted production services (e.g. Vercel / Netlify), set the API environment variable to point to your deployed backend:
```env
VITE_API_URL=https://your-growthpilot-backend.onrender.com/api
```

---

## Build for Production
To bundle assets for production deployment:
```bash
npm run build
```
This generates a highly optimized static `dist/` directory that can be served from any CDN or static hosting platform.

---

## Production Deployment to Vercel

The quickest way to host the frontend is using **Vercel**:

1. Install the Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Initialize deployment:
   ```bash
   vercel
   ```

3. Add the API URL as an environment variable in your Vercel Dashboard:
   * Key: `VITE_API_URL`
   * Value: `https://your-growthpilot-backend.onrender.com/api` (replace with your backend's URL)
"# Xeno-growthpilot-ai-frontend" 
