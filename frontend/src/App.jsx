import React, { useState, useEffect, Suspense } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import InputPanel from './components/InputPanel';
import ResultsTable from './components/ResultsTable';
import HistoryPanel from './components/HistoryPanel';
import { predictAirfoils, checkHealth, fetchCategories } from './services/api';
import './App.css';

// Lazy load the chart component
const PerformanceChart = React.lazy(() => import('./components/PerformanceChart'));

function App() {
  const [missionType, setMissionType] = useState('Endurance (UAV)');
  const [targetCl, setTargetCl] = useState(0.85);
  const [reynolds, setReynolds] = useState(500000);
  const [alpha, setAlpha] = useState(5.0);
  
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const [isHealthy, setIsHealthy] = useState(false);
  const [categories, setCategories] = useState([]);
  const [errorMsg, setErrorMsg] = useState(null);
  
  const [history, setHistory] = useState([]);

  useEffect(() => {
    // Load history from localStorage
    const saved = localStorage.getItem('airfoil_history');
    if (saved) {
      try { setHistory(JSON.parse(saved)); } catch(e) {}
    }

    async function initialize() {
      const healthy = await checkHealth();
      setIsHealthy(healthy);
      
      if (healthy) {
        try {
          const catsObj = await fetchCategories();
          const catsList = Object.keys(catsObj);
          setCategories(catsList);
          if (catsList.length > 0 && !catsList.includes(missionType)) {
            setMissionType(catsList[0]);
          }
        } catch (e) {
          console.error("Failed to load categories:", e);
        }
      }
    }
    initialize();
  }, []);

  const handleOptimize = async () => {
    setErrorMsg(null);
    setIsLoading(true);
    
    const params = {
      mission_type: missionType,
      target_cl: targetCl,
      reynolds_number: reynolds,
      angle_of_attack: alpha
    };

    try {
      const data = await predictAirfoils(params);
      setResults(data.top_airfoils);
      
      // Update history
      if (data.top_airfoils && data.top_airfoils.length > 0) {
        const newEntry = {
          timestamp: new Date().toISOString(),
          params,
          topAirfoil: data.top_airfoils[0].name
        };
        const updatedHistory = [newEntry, ...history].slice(0, 5);
        setHistory(updatedHistory);
        localStorage.setItem('airfoil_history', JSON.stringify(updatedHistory));
      }

    } catch (error) {
      console.error("Optimization failed:", error);
      setErrorMsg("Failed to reach backend API. Is the server running?");
    } finally {
      setIsLoading(false);
    }
  };

  const loadHistoryParams = (params) => {
    setMissionType(params.mission_type);
    setTargetCl(params.target_cl);
    setReynolds(params.reynolds_number);
    setAlpha(params.angle_of_attack);
  };

  return (
    <div className="app-container">
      {/* Animated particle background effect */}
      <div className="particle-bg"></div>

      <Header isHealthy={isHealthy} />
      
      {errorMsg && (
        <div style={{ backgroundColor: '#ef4444', color: 'white', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', textAlign: 'center', zIndex: 1, position: 'relative' }}>
          {errorMsg}
        </div>
      )}
      
      <main className="main-content">
        <aside className="sidebar">
          <InputPanel 
            missionType={missionType}
            setMissionType={setMissionType}
            targetCl={targetCl}
            setTargetCl={setTargetCl}
            reynolds={reynolds}
            setReynolds={setReynolds}
            alpha={alpha}
            setAlpha={setAlpha}
            onOptimize={handleOptimize}
            isLoading={isLoading}
            categories={categories}
          />
          <HistoryPanel history={history} onLoadHistory={loadHistoryParams} />
        </aside>
        
        <section className="results-section">
          <ResultsTable 
            results={results} 
            isLoading={isLoading} 
          />
          
          {results.length > 0 && !isLoading && (
            <Suspense fallback={<div className="glass-panel flex-center" style={{marginTop: '2rem'}}>Loading Chart...</div>}>
              <PerformanceChart results={results} />
            </Suspense>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
