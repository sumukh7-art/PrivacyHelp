export default function ScoreLeaderboard({ comparisonData }) {
  // Sample popular apps for comparison
  const leaderboard = [
    { name: "Signal", score: 92, icon: "🔐" },
    { name: "Telegram", score: 85, icon: "💬" },
    { name: "WhatsApp", score: 78, icon: "📱" },
    { name: "Your Policy A", score: comparisonData.A?.score || null, icon: "A" },
    { name: "Your Policy B", score: comparisonData.B?.score || null, icon: "B" },
    { name: "Your Policy C", score: comparisonData.C?.score || null, icon: "C" },
    { name: "Gmail", score: 45, icon: "📧" },
    { name: "Facebook", score: 38, icon: "f" },
    { name: "TikTok", score: 28, icon: "♪" },
  ].filter((item) => item.score !== null);

  // Sort by score descending
  const sorted = [...leaderboard].sort((a, b) => b.score - a.score);

  const getScoreColor = (score) => {
    if (score >= 70) return "#22c55e";
    if (score >= 40) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="card">
      <div className="card-header bg-light">
        <h5 className="card-title mb-0">🏆 Privacy Score Leaderboard</h5>
      </div>
      <div className="card-body">
        <div className="list-group list-group-flush">
          {sorted.map((item, idx) => (
            <div key={idx} className="list-group-item d-flex justify-content-between align-items-center py-3">
              <div className="d-flex align-items-center gap-3" style={{ flex: 1 }}>
                <span className="fw-bold text-muted" style={{ minWidth: "25px" }}>
                  #{idx + 1}
                </span>
                <span style={{ fontSize: "20px" }}>{item.icon}</span>
                <span className="fw-bold">{item.name}</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <div
                  className="progress"
                  style={{ width: "100px", height: "8px" }}
                >
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{
                      width: `${item.score}%`,
                      backgroundColor: getScoreColor(item.score),
                    }}
                    aria-valuenow={item.score}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  />
                </div>
                <span
                  className="badge"
                  style={{
                    backgroundColor: getScoreColor(item.score),
                    minWidth: "45px",
                    textAlign: "center",
                  }}
                >
                  {item.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
