import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import ComparisonHeader from "./components/ComparisonHeader";
import ComparisonTable from "./components/ComparisonTable";
import ComparisonCard from "./components/ComparisonCard";
import ScoreLeaderboard from "./components/ScoreLeaderboard";

const BACKEND_URL = "http://127.0.0.1:8000";

function App() {
  const [page, setPage] = useState("home");
  const [policy, setPolicy] = useState("");
  const [result, setResult] = useState(null);
  const [backendStatus, setBackendStatus] = useState("checking...");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Comparison state
  const [comparisonData, setComparisonData] = useState({ A: null, B: null, C: null });
  const [activeTab, setActiveTab] = useState("A");
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    checkBackend();
  }, []);

  const checkBackend = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/`, {
        method: "GET",
      });
      if (response.ok) {
        const data = await response.json();
        setBackendStatus("online");
      }
    } catch (err) {
      setBackendStatus("offline");
    }
  };

  const analyzePolicy = async () => {
    setError("");
    setLoading(true);
    setResult(null);

    try {
      if (!policy.trim()) {
        setError("Kindly paste a privacy policy");
        setLoading(false);
        return;
      }

      const response = await fetch(`${BACKEND_URL}/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ policy }),
      });

      if (!response.ok) {
        throw new Error(`Backend error ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
      setPage("result");
    } catch (err) {
      setError(err.message || "Failed to analyze policy");
    } finally {
      setLoading(false);
    }
  };

  const analyzeForComparison = async () => {
    setError("");
    setLoading(true);

    try {
      if (!policy.trim()) {
        setError("Kindly paste a privacy policy");
        setLoading(false);
        return;
      }

      const response = await fetch(`${BACKEND_URL}/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ policy }),
      });

      if (!response.ok) {
        throw new Error(`Backend error ${response.status}`);
      }

      const data = await response.json();
      setComparisonData((prev) => ({ ...prev, [activeTab]: data }));
      setPolicy("");
      setError("");
    } catch (err) {
      setError(err.message || "Failed to analyze policy");
    } finally {
      setLoading(false);
    }
  };

  const handleResetComparison = () => {
    setComparisonData({ A: null, B: null, C: null });
    setShowComparison(false);
    setPolicy("");
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-content">
          <h1 className="logo">PrivacyGuardian</h1>
          <div className="nav-buttons">
            <button
              onClick={() => {
                setPage("home");
                setShowComparison(false);
              }}
              className={`nav-btn ${page === "home" && !showComparison ? "active" : ""}`}
            >
              Home
            </button>
            <button
              onClick={() => {
                setPage("analyze");
                setShowComparison(false);
              }}
              className={`nav-btn ${page === "analyze" && !showComparison ? "active" : ""}`}
            >
              Analyze
            </button>
            <button
              onClick={() => {
                setPage("analyze");
                setShowComparison(true);
              }}
              className={`nav-btn ${showComparison ? "active" : ""}`}
            >
              Compare
            </button>
            <div
              className={`status-badge ${
                backendStatus === "online" ? "online" : "offline"
              }`}
            >
              {backendStatus === "online" ? "✓ Online" : "✗ Offline"}
            </div>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {/* HOME PAGE */}
        {page === "home" && !showComparison && (
          <div className="page home-page">
            <div className="hero">
              <div className="hero-content">
                <h2>Understand Privacy Policies in Seconds with a score</h2>
                <p>
                  PrivacyGuardian analyzes privacy policies to identify
                  risks, summarize key points and provide a privacy score.
                </p>
              </div>
            </div>

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">📋</div>
                <h3>Paste Policy</h3>
                <p>Paste any privacy policy text</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🤖</div>
                <h3>AI Analysis</h3>
                <p>Read complex policies in simple language generated by AI.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Privacy Score</h3>
                <p>Get an easy-to-understand score that shows your overall privacy risk.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🔄</div>
                <h3>Compare Policies</h3>
                <p>Side-by-side analysis</p>
              </div>
            </div>

            <div className="cta-section">
              <button
                className="cta-button"
                onClick={() => setPage("analyze")}
              >
                Start Analyzing →
              </button>
            </div>

            {backendStatus === "offline" && (
              <div className="alert alert-error">
                <strong>Backend Offline:</strong> Make sure the FastAPI backend
                is running on port 8000.
              </div>
            )}
          </div>
        )}

        {/* ANALYZE PAGE */}
        {page === "analyze" && !showComparison && (
          <div className="page analyze-page">
            <h2  style={{ color: "white" }}>Analyze Privacy Policy</h2>
            <p  style={{ color: "white" }} className="subtitle">
              Paste your privacy policy below and let AI analyze it
            </p>

            <div className="input-section">
              <textarea
                className="policy-input"
                placeholder="Paste privacy policy here (minimum 50 characters required)"
                value={policy}
                onChange={(e) => setPolicy(e.target.value)}
                rows="12"
              />
              <div className="char-count">
                {policy.length} characters
              </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            <div className="button-group">
              <button
                className="btn btn-primary"
                onClick={analyzePolicy}
                disabled={loading || !policy.trim() || backendStatus === "offline"}
              >
                {loading ? "Analyzing..." : "Analyze Policy"}
              </button>
              <button className="btn btn-secondary" onClick={() => setPolicy("")}>
                Clear
              </button>
            </div>
          </div>
        )}

        {/* COMPARISON PAGE */}
        {page === "analyze" && showComparison && (
          <div className="page comparison-page">
            <ComparisonHeader
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              comparisonData={comparisonData}
              onReset={handleResetComparison}
            />

            <div className="input-section">
              <textarea
                className="policy-input"
                placeholder={`Paste Policy ${activeTab} here (minimum 50 characters)`}
                value={policy}
                onChange={(e) => setPolicy(e.target.value)}
                rows="8"
              />
              <div className="char-count">
                {policy.length} characters
              </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            <div className="button-group">
              <button
                className="btn btn-primary"
                onClick={analyzeForComparison}
                disabled={loading || !policy.trim() || backendStatus === "offline"}
              >
                {loading ? "Analyzing..." : `Analyze Policy ${activeTab}`}
              </button>
              <button className="btn btn-secondary" onClick={() => setPolicy("")}>
                Clear
              </button>
            </div>

            {/* Comparison Results */}
            {(comparisonData.A || comparisonData.B || comparisonData.C) && (
              <div className="mt-5">
                <h3 className="mb-4">📋 Comparison Summary</h3>

                {/* Comparison Table */}
                <div className="mb-5">
                  <h4 className="mb-3" style={{ color: "white" }}>Comparison Table</h4>
                  <ComparisonTable comparisonData={comparisonData} />
                </div>

                {/* Side-by-side Cards */}
                <div className="mb-5">
                  <h4 className="mb-3" style={{ color: "white" }}>Detailed Analysis</h4>
                  <div className="row g-3">
                    {["A", "B", "C"].map((tab) => (
                      <div key={tab} className="col-lg-4 col-md-6">
                        <ComparisonCard
                          policy={comparisonData[tab]}
                          policyName={`Policy ${tab}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Leaderboard */}
                <div className="mb-5">
                  <ScoreLeaderboard comparisonData={comparisonData} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* RESULT PAGE */}
        {page === "result" && result && (
          <div className="page result-page">
            <div className="result-header">
              <h2>Analysis Results</h2>
              <div className="d-flex gap-2">
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setComparisonData((prev) => ({
                      ...prev,
                      A: result,
                    }));
                    setShowComparison(true);
                    setPage("analyze");
                  }}
                >
                  Add to Comparison
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setPage("analyze")}
                >
                  Analyze Another
                </button>
              </div>
            </div>

            {/* Score Card */}
            <div
              className={`score-card ${
                result.score >= 70
                  ? "score-good"
                  : result.score >= 40
                  ? "score-fair"
                  : "score-poor"
              }`}
            >
              <div className="score-value">{result.score}</div>
              <div className="score-label">Privacy Score</div>
              <div className="score-interpretation">
                {result.score >= 70
                  ? "✓ Good Privacy Protection"
                  : result.score >= 40
                  ? "⚠ Moderate Risks"
                  : "✗ Significant Concerns"}
              </div>
            </div>

            {/* Summary */}
            <div className="result-section">
              <h3>📄 Summary</h3>
              <p className="summary-text">{result.summary}</p>
            </div>

            {/* Data Collected */}
            <div className="result-section">
              <h3>📈 Data Collected</h3>
              {result.data_collected && result.data_collected.length > 0 ? (
                <div className="data-grid">
                  {result.data_collected.map((item, idx) => (
                    <div key={idx} className="data-item">
                      {item}
                    </div>
                  ))}
                </div>
              ) : (
                <p>No specific data collection mentioned</p>
              )}
            </div>

            {/* Government Access */}
            <div className="result-section">
              <h3>🏛️ Government Access</h3>
              <div
                className={`gov-access ${
                  result.government_access?.allowed ? "allowed" : "not-allowed"
                }`}
              >
                <div className="gov-status">
                  {result.government_access?.allowed ? (
                    <>
                      <span className="badge-danger">⚠ Allowed</span>
                      <span>Government agencies can request your data</span>
                    </>
                  ) : (
                    <>
                      <span className="badge-success">✓ Not Mentioned</span>
                      <span>No explicit government access clause</span>
                    </>
                  )}
                </div>
                {result.government_access?.details && (
                  <p className="gov-details">{result.government_access.details}</p>
                )}
              </div>
            </div>

            {/* Risks */}
            {result.risks && result.risks.length > 0 && (
              <div className="result-section">
                <h3>⚠️ Identified Risks ({result.risks.length})</h3>
                <div className="risks-list">
                  {result.risks.map((risk, idx) => (
                    <div
                      key={idx}
                      className={`risk-item risk-${risk.severity}`}
                    >
                      <div className="risk-header">
                        <span className="risk-category">{risk.category}</span>
                        <span className={`risk-badge risk-${risk.severity}`}>
                          {risk.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="risk-description">{risk.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="result-footer">
              <button
                className="btn btn-primary"
                onClick={() => setPage("analyze")}
              >
                Analyze Another Policy
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
