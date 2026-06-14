import { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, Legend,
} from 'recharts';
import { api } from '../../utils/api';
import s from './SimulationLab.module.css';

export default function SimulationLab() {
  const [zones, setZones] = useState([]);
  const [params, setParams] = useState({
    zone_id: '', // '' means all zones
    tree_increase_pct: 15,
    green_space_pct: 10,
    roof_greening_pct: 5,
    cool_roof_pct: 10,
    budget_lakhs: 50,
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadZones() {
      try {
        const data = await api.getHeatmap();
        setZones(data);
      } catch (err) {
        console.error('Failed to load zones:', err);
      }
    }
    loadZones();
  }, []);

  const update = (key, value) => setParams((p) => ({ ...p, [key]: value }));

  const runSimulation = async () => {
    setLoading(true);
    try {
      const payload = { ...params };
      if (payload.zone_id === '') {
        delete payload.zone_id;
      }
      const data = await api.simulate(payload);
      setResults(data);
    } catch (err) {
      console.error('Simulation failed:', err);
    } finally {
      setLoading(false);
    }
  };

  // Prepare chart data
  const beforeAfterData = results?.zones?.slice(0, 12).map(z => ({
    name: z.zone_id,
    before: z.current_temp,
    after: z.predicted_temp,
    reduction: z.temp_reduction,
  })) || [];

  return (
    <div className={s.page}>
      <div className={s.header}>
        <h1 className={s.pageTitle}>Simulation Lab</h1>
        <p className={s.pageSubtitle}>
          Determine where your next climate investment will generate the maximum environmental benefit.
        </p>
      </div>

      <div className={s.simLayout}>
        {/* Workflow Controls */}
        <div className={s.controlsPanel}>
          <div className={s.workflowStep}>
            <div className={s.stepHeader}>
              <span className={s.stepNumber}>1</span>
              <span className={s.stepTitle}>Select Zone</span>
            </div>
            <select 
              className={s.selectInput} 
              value={params.zone_id} 
              onChange={(e) => update('zone_id', e.target.value)}
            >
              <option value="">🏙️ All Zones (City-Wide)</option>
              {zones.map(z => (
                <option key={z.zone_id} value={z.zone_id}>
                  {z.zone_id} — {z.zone_name}
                </option>
              ))}
            </select>
          </div>

          <div className={s.workflowStep}>
            <div className={s.stepHeader}>
              <span className={s.stepNumber}>2</span>
              <span className={s.stepTitle}>Choose Interventions</span>
            </div>
            
            <div className={s.sliderGroup}>
              <div className={s.sliderHeader}>
                <span className={s.sliderLabel}>Tree Plantation</span>
                <span className={s.sliderValue}>{params.tree_increase_pct}%</span>
              </div>
              <input type="range" className={s.slider} min={0} max={50} step={1}
                value={params.tree_increase_pct} onChange={(e) => update('tree_increase_pct', Number(e.target.value))} />
            </div>

            <div className={s.sliderGroup}>
              <div className={s.sliderHeader}>
                <span className={s.sliderLabel}>Green Space Expansion</span>
                <span className={s.sliderValue}>{params.green_space_pct}%</span>
              </div>
              <input type="range" className={s.slider} min={0} max={40} step={1}
                value={params.green_space_pct} onChange={(e) => update('green_space_pct', Number(e.target.value))} />
            </div>

            <div className={s.sliderGroup}>
              <div className={s.sliderHeader}>
                <span className={s.sliderLabel}>Rooftop Greening</span>
                <span className={s.sliderValue}>{params.roof_greening_pct}%</span>
              </div>
              <input type="range" className={s.slider} min={0} max={30} step={1}
                value={params.roof_greening_pct} onChange={(e) => update('roof_greening_pct', Number(e.target.value))} />
            </div>

            <div className={s.sliderGroup}>
              <div className={s.sliderHeader}>
                <span className={s.sliderLabel}>Cool Roof Adoption</span>
                <span className={s.sliderValue}>{params.cool_roof_pct}%</span>
              </div>
              <input type="range" className={s.slider} min={0} max={50} step={1}
                value={params.cool_roof_pct} onChange={(e) => update('cool_roof_pct', Number(e.target.value))} />
            </div>
          </div>

          <div className={s.workflowStep}>
            <div className={s.stepHeader}>
              <span className={s.stepNumber}>3</span>
              <span className={s.stepTitle}>Set Budget</span>
            </div>
            <div className={s.budgetPresets}>
              <button className={params.budget_lakhs === 10 ? s.presetActive : s.presetBtn} onClick={() => update('budget_lakhs', 10)}>₹10L</button>
              <button className={params.budget_lakhs === 25 ? s.presetActive : s.presetBtn} onClick={() => update('budget_lakhs', 25)}>₹25L</button>
              <button className={params.budget_lakhs === 50 ? s.presetActive : s.presetBtn} onClick={() => update('budget_lakhs', 50)}>₹50L</button>
              <button className={params.budget_lakhs === 100 ? s.presetActive : s.presetBtn} onClick={() => update('budget_lakhs', 100)}>₹1Cr</button>
            </div>
            <input
              type="number"
              className={s.budgetInput}
              value={params.budget_lakhs}
              onChange={(e) => update('budget_lakhs', Number(e.target.value))}
              placeholder="Custom Budget in Lakhs"
            />
          </div>

          <div className={s.workflowStep} style={{ borderBottom: 'none', paddingBottom: 0 }}>
            <div className={s.stepHeader}>
              <span className={s.stepNumber}>4</span>
              <span className={s.stepTitle}>Run AI Simulation</span>
            </div>
            <button className={s.runBtn} onClick={runSimulation} disabled={loading}>
              {loading ? '⏳ Simulating Impact...' : '▶ Run AI Simulation'}
            </button>
          </div>
        </div>

        {/* Results */}
        <div className={s.resultsArea}>
          {!results ? (
            <div className={s.placeholder}>
              <div className={s.placeholderIcon}>🧪</div>
              <div className={s.placeholderTitle}>Awaiting Simulation Parameters</div>
              <p className={s.placeholderText}>
                Complete the workflow on the left and click "Run AI Simulation"
                to review predicted impact and AI recommendations.
              </p>
            </div>
          ) : (
            <div className={s.resultsContainer}>
              <div className={s.stepHeader} style={{ marginBottom: 'var(--space-4)' }}>
                <span className={s.stepNumber}>5</span>
                <span className={s.stepTitle}>Review Impact</span>
              </div>

              {/* Executive Summary Card */}
              <div className={s.execSummaryCard}>
                <div className={s.execSummaryHeader}>
                  <div className={s.execSummaryTitle}>Executive Summary</div>
                  <div className={s.confidenceBadge}>
                    Confidence Score: {results.executive_summary.confidence_score.toFixed(1)}%
                  </div>
                </div>
                
                <div className={s.aiRecommendationText}>
                  {results.executive_summary.ai_recommendation}
                </div>

                <div className={s.execGrid}>
                  <div className={s.execItem}>
                    <div className={s.execLabel}>Recommended Zone</div>
                    <div className={s.execValue}>{results.executive_summary.recommended_zone}</div>
                  </div>
                  <div className={s.execItem}>
                    <div className={s.execLabel}>Expected Cooling</div>
                    <div className={s.execValue} style={{ color: 'var(--color-success)' }}>
                      -{results.executive_summary.expected_temp_reduction.toFixed(1)}°C
                    </div>
                  </div>
                  <div className={s.execItem}>
                    <div className={s.execLabel}>Carbon Sequestration</div>
                    <div className={s.execValue} style={{ color: 'var(--color-info)' }}>
                      {results.executive_summary.expected_carbon_sequestration.toFixed(1)} t/yr
                    </div>
                  </div>
                  <div className={s.execItem}>
                    <div className={s.execLabel}>Required Budget</div>
                    <div className={s.execValue}>₹{results.executive_summary.required_budget} Lakhs</div>
                  </div>
                  <div className={s.execItem}>
                    <div className={s.execLabel}>Priority Level</div>
                    <div className={`${s.execValue} ${results.executive_summary.priority_level === 'Critical' ? s.textDanger : ''}`}>
                      {results.executive_summary.priority_level}
                    </div>
                  </div>
                  <div className={s.execItem}>
                    <div className={s.execLabel}>Avg Climate ROI</div>
                    <div className={s.execValue} style={{ color: 'var(--color-accent)' }}>
                      {results.avg_climate_roi.toFixed(1)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Before vs After Chart */}
              {results.zones.length > 1 && (
                <div className={s.chartCard}>
                  <div className={s.chartTitle}>Before vs After Temperature Comparison</div>
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={beforeAfterData} barGap={2}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} />
                      <YAxis tick={{ fontSize: 12, fill: '#64748B' }} domain={['auto', 'auto']} unit="°C" />
                      <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 13 }} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="before" fill="#EF4444" name="Current Temp" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="after" fill="#15803D" name="Predicted Temp" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}

              {/* Zone Results Table */}
              <div className={s.chartCard}>
                <div className={s.chartTitle}>Zone-Level Simulation Results</div>
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th>Zone</th>
                      <th>Name</th>
                      <th>Temp Reduction</th>
                      <th>CO₂ Seq.</th>
                      <th>Climate ROI</th>
                      <th>Priority</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.zones
                      .sort((a, b) => b.climate_roi - a.climate_roi)
                      .map((z) => (
                        <tr key={z.zone_id}>
                          <td style={{ fontWeight: 600 }}>{z.zone_id}</td>
                          <td>{z.zone_name}</td>
                          <td className={s.tempDown}>-{z.temp_reduction}°C</td>
                          <td>{z.carbon_sequestration} t</td>
                          <td style={{ fontWeight: 600, color: 'var(--color-accent)' }}>{z.climate_roi.toFixed(1)}</td>
                          <td>
                            <span className={`${s.badge} ${z.priority_level === 'Critical' ? s.badgeCritical : z.priority_level === 'High' ? s.badgeHigh : s.badgeMedium}`}>
                              {z.priority_level}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
