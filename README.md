# Airfoil Optimizer

AI-powered tool for selecting the optimal airfoil for aerospace engineering missions using a trained RandomForestRegressor model.

## Architecture
The application is split into two environments:
1. **Backend (FastAPI)**: Serves a frozen Scikit-Learn `RandomForestRegressor` via REST API.
2. **Frontend (React/Vite)**: A premium dark-mode dashboard where engineers can adjust mission parameters and view real-time aerodynamic predictions.

```mermaid
graph LR
    User -->|Inputs Cl, Re, Alpha| UI[React Frontend]
    UI -->|POST /predict| API[FastAPI Backend]
    API -->|Load .joblib| ML[RandomForest Model]
    ML -->|Rank Top 5| API
    API -->|Return JSON| UI
```

## Local Development
Requires Python 3.10+ and Node.js 18+.

1. **Setup Backend:**
   ```bash
   cd backend
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```
2. **Setup Frontend:**
   ```bash
   cd frontend
   npm install
   ```
3. **Run Both Servers:**
   ```bash
   ./run.sh
   ```
   (Or run `python main.py` in backend, and `npm run dev` in frontend).

## Deployment

### Backend (Railway)
- Set root directory to `backend/` or use the provided `Procfile`.
- Ensure `PORT` env var is injected automatically.
- Ensure `FRONTEND_URL` is set to the Vercel domain.

### Frontend (Vercel)
- Deploy the `frontend/` directory.
- Build command: `npm run build`
- Output directory: `dist`
- Env var: `VITE_API_URL` set to the Railway URL.

## API Endpoints
- `GET /`: Health check.
- `GET /categories`: Available mission profiles.
- `POST /predict`: Predicts the top 5 airfoils given `mission_type`, `target_cl`, `reynolds_number`, and `angle_of_attack`.
