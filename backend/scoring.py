def calculate_score(analysis_result: dict) -> int:
    """Calculate privacy score (0-100) from analysis results."""
    
    score = 100
    
    # Penalize for risks (high=20, medium=10, low=5)
    risk_penalties = {"high": 20, "medium": 10, "low": 5}
    for risk in analysis_result.get("risks", []):
        severity = risk.get("severity", "low").lower()
        score -= risk_penalties.get(severity, 5)
    
    # Penalize for government access
    if analysis_result.get("government_access", {}).get("allowed", False):
        score -= 15
    
    # Penalize for extensive data collection
    data_count = len(analysis_result.get("data_collected", []))
    if data_count > 10:
        score -= 10
    elif data_count > 5:
        score -= 5
    
    return max(0, min(100, score))
