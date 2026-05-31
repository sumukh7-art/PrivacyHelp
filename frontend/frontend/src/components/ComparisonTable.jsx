export default function ComparisonTable({ comparisonData }) {
  const getRiskColor = (severity) => {
    if (!severity) return "text-secondary";
    if (severity.toLowerCase() === "high") return "text-danger";
    if (severity.toLowerCase() === "medium") return "text-warning";
    return "text-success";
  };

  const getScoreBadge = (score) => {
    if (score >= 70) return "bg-success";
    if (score >= 40) return "bg-warning";
    return "bg-danger";
  };

  const getRiskLevel = (risks) => {
    if (!risks || risks.length === 0) return "Low";
    const highRisks = risks.filter((r) => r.severity?.toLowerCase() === "high").length;
    if (highRisks > 0) return "High";
    const mediumRisks = risks.filter((r) => r.severity?.toLowerCase() === "medium").length;
    return mediumRisks > 0 ? "Medium" : "Low";
  };

  const rows = [
    {
      label: "Privacy Score",
      key: "score",
      render: (data) => (
        <span className={`badge ${getScoreBadge(data.score)} px-3 py-2`}>
          {data.score}/100
        </span>
      ),
    },
    {
      label: "Risk Level",
      key: "riskLevel",
      render: (data) => {
        const level = getRiskLevel(data.risks);
        const levelColor =
          level === "High" ? "danger" : level === "Medium" ? "warning" : "success";
        return <span className={`badge bg-${levelColor} px-3 py-2`}>{level}</span>;
      },
    },
    {
      label: "Data Collected",
      key: "dataCount",
      render: (data) => (
        <div>
          <small className="text-muted">
            {data.data_collected?.length || 0} types collected
          </small>
          {data.data_collected && data.data_collected.length > 0 && (
            <div className="mt-2">
              {data.data_collected.slice(0, 3).map((item, idx) => (
                <span key={idx} className="badge bg-light text-dark me-1 mb-1">
                  {item}
                </span>
              ))}
              {data.data_collected.length > 3 && (
                <span className="badge bg-light text-dark">
                  +{data.data_collected.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>
      ),
    },
    {
      label: "Government Access",
      key: "govAccess",
      render: (data) => {
        const allowed = data.government_access?.allowed;
        return (
          <div>
            <span className={`badge ${allowed ? "bg-danger" : "bg-success"} px-3 py-2`}>
              {allowed ? "Allowed" : "Not Mentioned"}
            </span>
            {data.government_access?.details && (
              <small className="d-block text-muted mt-2">{data.government_access.details}</small>
            )}
          </div>
        );
      },
    },
    {
      label: "High Risk Issues",
      key: "highRisks",
      render: (data) => {
        const highRisks = data.risks?.filter((r) => r.severity?.toLowerCase() === "high") || [];
        return (
          <div>
            <span className="badge bg-danger px-3 py-2">{highRisks.length}</span>
            {highRisks.length > 0 && (
              <div className="mt-2">
                {highRisks.slice(0, 2).map((risk, idx) => (
                  <small key={idx} className="d-block text-dark mb-1">
                    • {risk.category}
                  </small>
                ))}
              </div>
            )}
          </div>
        );
      },
    },
  ];

  const hasData = Object.values(comparisonData).some((v) => v !== null);

  if (!hasData) {
    return (
      <div className="alert alert-info">
        <strong>ℹ️ No Data</strong> - Analyze at least one policy to see comparison.
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover border">
        <thead className="table-light">
          <tr>
            <th>Metric</th>
            {["A", "B", "C"].map((tab) => (
              <th key={tab} className="text-center">
                <strong>Policy {tab}</strong>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key}>
              <td className="fw-bold">{row.label}</td>
              {["A", "B", "C"].map((tab) => (
                <td key={tab} className="text-center">
                  {comparisonData[tab] ? (
                    row.render(comparisonData[tab])
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
