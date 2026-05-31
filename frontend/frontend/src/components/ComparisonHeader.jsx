export default function ComparisonHeader({ activeTab, setActiveTab, comparisonData, onReset }) {
  return (
    <div className="comparison-header mb-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">
          <span>📊 Compare Privacy Policies</span>
        </h2>
        <button
          className="btn btn-outline-danger btn-sm"
          onClick={onReset}
          disabled={!comparisonData.A && !comparisonData.B && !comparisonData.C}
        >
          Reset Comparison
        </button>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        {["A", "B", "C"].map((tab) => (
          <li className="nav-item" key={tab}>
            <button
              className={`nav-link ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
              style={{
                cursor: "pointer",
                borderBottom: activeTab === tab ? "3px solid #3b82f6" : "1px solid #e5e7eb",
              }}
            >
              Policy {tab}
              {comparisonData[tab] && <span className="badge bg-success ms-2">Analyzed</span>}
            </button>
          </li>
        ))}
      </ul>

      {/* Tab Content - Policy Input */}
      <div className="tab-content">
        {["A", "B", "C"].map((tab) => (
          <div
            key={tab}
            className={`tab-pane fade ${activeTab === tab ? "show active" : ""}`}
          >
            {comparisonData[tab] ? (
              <div className="alert alert-success">
                <strong>✓ Analyzed</strong> - Score: {comparisonData[tab].score}/100
              </div>
            ) : (
              <p className="text-muted">No policy analyzed for Policy {tab} yet</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
