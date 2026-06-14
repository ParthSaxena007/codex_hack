<p align="center">
  <img src="https://img.shields.io/badge/GAIA-v1.0-10B981?style=for-the-badge&labelColor=0F172A" alt="GAIA v1.0" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=0F172A" alt="React 19" />
  <img src="https://img.shields.io/badge/FastAPI-0.100+-009688?style=for-the-badge&logo=fastapi&logoColor=white&labelColor=0F172A" alt="FastAPI" />
  <img src="https://img.shields.io/badge/XGBoost-ML-FF6F00?style=for-the-badge&logo=python&logoColor=white&labelColor=0F172A" alt="XGBoost" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge&labelColor=0F172A" alt="MIT License" />
</p>

<h1 align="center">🌍 GAIA</h1>
<h3 align="center">Governance Assistant for Intelligent Climate Action</h3>

<p align="center">
  <em>AI-powered urban climate intelligence platform that helps governments simulate interventions,<br/>predict impact, and make data-driven sustainability decisions.</em>
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-api-reference">API Reference</a> •
  <a href="#-sdg-alignment">SDG Alignment</a>
</p>

---

## 🎯 The Problem

Cities are heating up. Rapid urbanization creates dangerous **Urban Heat Islands (UHIs)** — making cities 3–8°C warmer than surrounding areas. Municipalities spend crores on green interventions **without predicting their impact**, leading to inefficient spending and missed opportunities.

**GAIA solves this** by providing an AI-powered simulation platform that lets urban planners:
- 🌡️ Visualize heat distribution across city zones on interactive maps
- 🧪 Simulate interventions (tree planting, cool roofs, green spaces) before committing budgets
- 📊 Predict temperature reduction, carbon sequestration, and ROI for every intervention
- 🤖 Get AI-powered recommendations on where to invest for maximum climate impact

---

## ✨ Features

### 📊 Real-Time Dashboard
KPI cards with Heat Vulnerability Index, Climate ROI, predicted temperature reduction, and carbon reduction potential. Interactive bar charts visualize heat distribution across the top 10 hottest zones with a full zone risk assessment table.

### 🗺️ Interactive Heat Map
Leaflet-powered map with color-coded zone markers (green → yellow → red) based on surface temperature. Click any zone to see detailed metrics including temperature, green cover %, building density, and risk score.

### 🧪 Simulation Lab
The core of GAIA. Configure interventions with fine-grained sliders:
- **Tree Plantation** — increase green cover percentage
- **Green Space Expansion** — convert urban areas to parks
- **Roof Greening** — add vegetation to building rooftops
- **Cool Roof Adoption** — increase surface albedo
- **Budget Allocation** — set budget in ₹ Lakhs

Run simulations per-zone or city-wide. Get predicted temperature reduction, carbon sequestration estimates, Climate ROI scores, and executive summaries with AI-generated recommendations.

### 🎯 AI Recommendations
Automated priority ranking of all 20 zones by **impact-per-investment (Climate ROI)**. Each zone receives a priority rank, recommended budget allocation percentage, and a human-readable rationale explaining why it should be prioritized.

### 🤖 AI Climate Assistant
Conversational interface for climate intelligence. Ask questions like:
- *"Which is the hottest zone?"*
- *"Tell me about Zone Z04"*
- *"What's the best intervention?"*
- *"Explain Urban Heat Islands"*
- *"How does GAIA align with SDGs?"*

Context-aware responses powered by live zone data.

### 📋 Report Generation
One-click generation of comprehensive **Urban Climate Assessment Reports** with:
- Executive summary with city-wide statistics
- Current conditions analysis per zone
- Simulation results with intervention scenarios
- Top 5 priority zone recommendations
- SDG impact assessment
- Client-side PDF export via html2canvas + jsPDF

### ⚙️ Settings & Preferences
Configurable map defaults, simulation parameters, notification preferences, and theme customization.

### 🔐 Authentication
JWT-based auth with login/register flows and protected dashboard routes.

---

## 🏗️ Architecture

```
codex_hack/
├── backend/                     # FastAPI + Python
│   ├── main.py                  # App entry point, CORS, router registration
│   ├── requirements.txt         # Python dependencies
│   ├── api/
│   │   ├── models/
│   │   │   ├── ml_model.py      # ClimateModel wrapper — prediction & simulation engine
│   │   │   └── schemas.py       # Pydantic request/response schemas
│   │   └── routes/
│   │       ├── auth.py          # JWT authentication (login/register)
│   │       ├── heatmap.py       # Zone data for map visualization
│   │       ├── kpis.py          # Dashboard KPI aggregation
│   │       ├── simulate.py      # Climate intervention simulation
│   │       ├── recommend.py     # AI-powered zone prioritization
│   │       ├── chat.py          # AI climate assistant
│   │       └── reports.py       # Report data generation
│   ├── data/
│   │   ├── generate_data.py     # Synthetic data generator
│   │   ├── city_zones.csv       # 20 urban zones with climate metrics
│   │   ├── training_data.csv    # ML training dataset
│   │   └── monthly_trends.csv   # Historical temperature trends
│   └── ml/
│       ├── train.py             # XGBoost model training pipeline
│       └── model.joblib         # Trained model artifact
│
└── frontend/                    # React 19 + Vite
    ├── index.html               # Entry HTML with SEO meta tags
    ├── package.json             # Node dependencies
    └── src/
        ├── App.jsx              # Routing & protected routes
        ├── index.css            # Global design system (CSS variables)
        ├── utils/api.js         # API client with auth headers
        ├── layouts/
        │   └── DashboardLayout/ # Sidebar navigation + content area
        └── pages/
            ├── Landing/         # Marketing landing page
            ├── Auth/            # Login & Register
            ├── Overview/        # Dashboard with KPIs & charts
            ├── HeatMap/         # Interactive Leaflet map
            ├── SimulationLab/   # Intervention simulation engine
            ├── Recommendations/ # AI priority rankings
            ├── AIAssistant/     # Conversational climate assistant
            ├── Reports/         # Report generation & PDF export
            └── Settings/        # User preferences
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 19 | Component-based UI |
| **Bundler** | Vite 8 | Fast dev server & HMR |
| **Routing** | React Router v7 | Client-side navigation |
| **Charts** | Recharts | Data visualization |
| **Maps** | Leaflet + React-Leaflet | Interactive heat maps |
| **PDF Export** | html2canvas + jsPDF | Client-side report generation |
| **Styling** | CSS Modules | Scoped, maintainable styles |
| **Backend** | FastAPI | High-performance Python API |
| **ML Model** | XGBoost | Climate temperature prediction |
| **ML Fallback** | scikit-learn (RandomForest) | When XGBoost unavailable |
| **Auth** | python-jose + passlib | JWT tokens + bcrypt hashing |
| **Data** | Pandas + NumPy | Data processing pipeline |

---

## 🚀 Quick Start

### Prerequisites

- **Python 3.9+** 
- **Node.js 18+** and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ParthSaxena007/codex_hack.git
cd codex_hack
```

### 2. Backend Setup

```bash
# Create and activate virtual environment
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Generate synthetic data (optional — data files are included)
python data/generate_data.py

# Train the ML model (optional — pre-trained model is included)
python ml/train.py

# Start the API server
uvicorn main:app --reload --port 8000
```

The API will be running at **http://localhost:8000** with interactive docs at **/docs**.

### 3. Frontend Setup

```bash
# In a new terminal
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be running at **http://localhost:5173**.

### 4. Open the App

Navigate to [http://localhost:5173](http://localhost:5173) — you'll see the landing page. Register an account or log in to access the dashboard.

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login & receive JWT token |
| `GET` | `/api/heatmap` | Get all zone data with coordinates |
| `GET` | `/api/kpis` | Dashboard KPI aggregation |
| `POST` | `/api/simulate` | Run climate intervention simulation |
| `POST` | `/api/recommend` | Get AI-prioritized zone recommendations |
| `POST` | `/api/chat` | Send message to AI climate assistant |
| `GET` | `/api/reports` | Generate comprehensive report data |
| `GET` | `/health` | API health check |

> **Full interactive API docs**: Run the backend and visit [http://localhost:8000/docs](http://localhost:8000/docs)

### Example: Run a Simulation

```bash
curl -X POST http://localhost:8000/api/simulate \
  -H "Content-Type: application/json" \
  -d '{
    "tree_increase_pct": 20,
    "green_space_pct": 15,
    "roof_greening_pct": 10,
    "cool_roof_pct": 12,
    "budget_lakhs": 500,
    "zone_id": "Z04"
  }'
```

---

## 🧠 ML Pipeline

GAIA's prediction engine uses an **XGBoost Regressor** trained on urban climate data with 6 input features:

| Feature | Description |
|---------|-------------|
| `green_cover_pct` | Percentage of zone area with vegetation |
| `building_density` | Ratio of built-up area (0–1) |
| `population_density` | People per km² |
| `albedo` | Surface reflectivity (0–1) |
| `road_surface_pct` | Percentage of paved roads |
| `water_body_proximity_km` | Distance to nearest water body |

**Target**: `surface_temperature` (°C)

The simulation engine modifies these features based on user interventions and predicts the resulting temperature, then calculates:
- **Temperature Reduction** — difference between current and predicted
- **Carbon Sequestration** — based on new tree count × 22 kg CO₂/year
- **Climate ROI** — `(Temp Reduction × 10 + Carbon Seq) / Budget × 100`

---

## 🌐 SDG Alignment

GAIA directly contributes to two UN Sustainable Development Goals:

### SDG 11 — Sustainable Cities & Communities
- **Target 11.6** — Reduce the environmental impact of cities
- **Target 11.b** — Implement policies and plans for climate adaptation and resilience

### SDG 13 — Climate Action
- **Target 13.1** — Strengthen resilience and adaptive capacity to climate hazards
- **Target 13.2** — Integrate climate change measures into national policies and planning

---

## 📸 Screenshots

> Launch the app locally to explore the full interactive experience.

| Page | Description |
|------|-------------|
| **Landing** | Marketing page with animated heat visualization |
| **Dashboard** | KPI cards, bar charts, zone risk table |
| **Heat Map** | Interactive Leaflet map with zone markers |
| **Simulation Lab** | Configure & run climate interventions |
| **Recommendations** | AI-ranked priority zones |
| **AI Assistant** | Conversational climate intelligence |
| **Reports** | Generate & export PDF reports |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with 💚 for smarter, cooler cities.
</p>
