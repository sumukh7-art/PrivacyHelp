from fastapi import FastAPI, HTTPException  # type: ignore[import]
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware  # type: ignore[import]
import traceback

from analyzer import analyze_policy
from scoring import calculate_score

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PolicyInput(BaseModel):
    policy: str

@app.get("/")
def home():
    return {"message": "PrivacyLens AI Backend"}

@app.post("/analyze")
def analyze(data: PolicyInput):
    """Analyze privacy policy and return summary, risks, government access, and data collected."""
    
    try:
        if not data.policy or len(data.policy.strip()) < 20:
            raise HTTPException(status_code=400, detail="Policy text must be at least 20 characters")
        
        analysis = analyze_policy(data.policy)
        score = calculate_score(analysis)
        
        return {
            "score": score,
            "summary": analysis.get("summary", ""),
            "risks": analysis.get("risks", []),
            "government_access": analysis.get("government_access", {"allowed": False, "details": ""}),
            "data_collected": analysis.get("data_collected", [])
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error in /analyze: {traceback.format_exc()}")
        raise HTTPException(status_code=500, detail=str(e))