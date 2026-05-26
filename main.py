import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

# Import your existing analyzer logic
from analyzer import SARGuardAnalyzer

app = FastAPI(title="SARGuard AI Compliance Firewall")

# --- CORS SETUP (This prevents the "Refused to Connect" error in browsers) ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows React, local browser, etc.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize your analyzer
# Make sure your .env or analyzer script has your Gemini & Neo4j keys!
try:
    analyzer = SARGuardAnalyzer()
except Exception as e:
    print(f"Startup Error: {e}")
    analyzer = None

# --- API ROUTES ---

@app.get("/")
def read_root():
    """Health check endpoint"""
    return {
        "status": "online",
        "project": "SARGuard",
        "engine": "Gemini 1.5 Pro",
        "database": "Neo4j Aura"
    }

@app.get("/analyze/{account_id}")
async def get_account_risk(account_id: str):
    """
    Main endpoint to fetch AI-driven risk reports.
    Usage: http://127.0.0.1:8000/analyze/ACC_TEST_001
    """
    if not analyzer:
        raise HTTPException(status_code=500, detail="Analyzer not initialized.")
    
    try:
        # Calls the function you wrote in analyzer.py
        report = analyzer.analyze_red_flags(account_id)
        
        return {
            "account_id": account_id,
            "risk_report": report,
            "timestamp": "2026-05-12"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Running instructions:
# python -m uvicorn main:app --reload