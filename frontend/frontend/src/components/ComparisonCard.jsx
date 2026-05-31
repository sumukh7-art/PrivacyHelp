export default function ComparisonCard({ policy, policyName }) {
  if (!policy) {
    return (
      <div className="card h-100 bg-light">
        <div className="card-body text-center">
          <p className="text-muted">No analysis yet</p>
        </div>
      </div>
    );
  }

  const getScoreColor = (score) => {
    if (score >= 70) return "#22c55e";
    if (score >= 40) return "#f59e0b";
    return "#ef4444";
  };

  const getRiskCount = (risks) => {
    return risks?.length || 0;
  };

  const getHighRiskCount = (risks) => {
    return risks?.filter((r) => r.severity?.toLowerCase() === "high").length || 0;
  };

  return (
    <div className="card h-100">
      <div className="card-header bg-light">
        <h5 className="card-title mb-0">{policyName}</h5>
      </div>
      <div className="card-body">
        {/* Score Circle */}
        <div className="text-center mb-3">
          <div
            className="mx-auto d-flex align-items-center justify-content-center rounded-circle"
            style={{
              width: "80px",
              height: "80px",
              backgroundColor: getScoreColor(policy.score) + "20",
              border: `3px solid ${getScoreColor(policy.score)}`,
            }}
          >
            <span style={{ fontSize: "28px", fontWeight: "bold", color: getScoreColor(policy.score) }}>
              {policy.score}
            </span>
          </div>
          <small className="text-muted d-block mt-2">Privacy Score</small>
        </div>

        {/* Summary */}
        <div className="mb-3">
          <h6 className="fw-bold mb-2">Summary</h6>
          <p className="small text-muted">{policy.summary}</p>
        </div>

        {/* Data Collected */}
        <div className="mb-3">
          <h6 className="fw-bold mb-2">
            📊 Data Collected ({policy.data_collected?.length || 0})
          </h6>
          <div>
            {policy.data_collected && policy.data_collected.length > 0 ? (
              <div>
                {policy.data_collected.map((item, idx) => (
                  <span key={idx} className="badge bg-light text-dark me-1 mb-1">
                    {item}
                  </span>
                ))}
              </div>
            ) : (
              <p className="small text-muted">None mentioned</p>
            )}
          </div>
        </div>

        {/* Government Access */}
        <div className="mb-3">
          <h6 className="fw-bold mb-2">🏛️ Government Access</h6>
          <span
            className={`badge ${
              policy.government_access?.allowed ? "bg-danger" : "bg-success"
            }`}
          >
            {policy.government_access?.allowed ? "Allowed" : "Not Mentioned"}
          </span>
        </div>

        {/* Risk Count */}
        <div className="mb-3">
          <h6 className="fw-bold mb-2">⚠️ Risks</h6>
          <div className="d-flex gap-2">
            <span className="badge bg-danger">
              High: {getHighRiskCount(policy.risks)}
            </span>
            <span className="badge bg-warning">
              Total: {getRiskCount(policy.risks)}
            </span>
          </div>
        </div>

        {/* Top Risks */}
        {policy.risks && policy.risks.length > 0 && (
          <div>
            <h6 className="fw-bold mb-2">Top Risks</h6>
            {policy.risks.slice(0, 2).map((risk, idx) => (
              <div
                key={idx}
                className={`p-2 mb-2 rounded bg-${
                  risk.severity === "high"
                    ? "danger"
                    : risk.severity === "medium"
                    ? "warning"
                    : "info"
                }  bg-opacity-10`}
              >
                <small className="fw-bold">{risk.category}</small>
                <p className="small mb-0 text-muted">{risk.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
