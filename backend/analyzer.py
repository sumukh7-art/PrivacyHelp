import google.generativeai as genai  # type: ignore
import os
import json
import re
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise ValueError("GEMINI_API_KEY not set in .env")

genai.configure(api_key=api_key)
model = genai.GenerativeModel("gemini-2.5-flash")


def analyze_policy(policy_text: str) -> dict:
    """Analyze privacy policy and return structured JSON."""
    
    if not policy_text or len(policy_text) < 20:
        raise ValueError("Policy text too short")
    
    prompt = f"""Analyze this privacy policy carefully. Extract and return ONLY valid JSON (no markdown, no code blocks):

{{
    "summary": "2-3 sentence summary of key privacy practices",
    "risks": [
        {{"category": "Data Sharing", "severity": "high", "description": "specific risk identified"}},
        {{"category": "Tracking", "severity": "medium", "description": "specific risk identified"}}
    ],
    "government_access": {{
        "allowed": true,
        "details": "explanation of government data access clauses if present"
    }},
    "data_collected": ["email", "location data", "browsing history"]
}}

PRIVACY POLICY TEXT:
{policy_text}"""

    try:
        response = model.generate_content(prompt)
        response_text = response.text.strip()
        
        # Remove markdown code blocks if present
        if response_text.startswith("```"):
            response_text = re.sub(r"^```(json)?\n?", "", response_text)
            response_text = re.sub(r"\n?```$", "", response_text)
            response_text = response_text.strip()
        
        # Try to extract JSON if there's extra text
        json_match = re.search(r'\{.*\}', response_text, re.DOTALL)
        if json_match:
            response_text = json_match.group()
        
        # Parse and return JSON
        result = json.loads(response_text)
        return _validate_and_clean(result)
        
    except json.JSONDecodeError as e:
        print(f"JSON Parse Error: {str(e)}\nResponse: {response_text}")
        # Fallback with simpler response
        return {
            "summary": "Unable to parse policy details",
            "risks": [{"category": "Analysis Failed", "severity": "medium", "description": "Could not parse full analysis"}],
            "government_access": {"allowed": False, "details": ""},
            "data_collected": []
        }
    except Exception as e:
        print(f"Gemini API Error: {str(e)}")
        raise Exception(f"Analysis failed: {str(e)}")


def _validate_and_clean(result: dict) -> dict:
    """Ensure result has all required fields."""
    if not isinstance(result, dict):
        result = {}
    
    result.setdefault("summary", "Analysis completed")
    result.setdefault("risks", [])
    result.setdefault("government_access", {"allowed": False, "details": ""})
    result.setdefault("data_collected", [])
    
    return result