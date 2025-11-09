"""
FastAPI backend for T-Mobile Sentiment Map.
Serves mock sentiment data for all 50 US states.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Dict, List
from mock_data import generate_all_states_data, get_summary_stats

# Initialize FastAPI app
app = FastAPI(
    title="T-Mobile Sentiment API",
    description="API for T-Mobile sentiment analysis across US states",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Store mock data in memory
state_data: Dict[str, Dict] = {}

# Generate mock data immediately (works even if startup event doesn't fire)
print("Generating mock sentiment data for all 50 US states...")
state_data = generate_all_states_data()
print(f"✓ Generated sentiment data for {len(state_data)} states")
if state_data:
    sample_codes = list(state_data.keys())[:5]
    print(f"Sample state codes: {sample_codes}")
    sample_state = list(state_data.values())[0]
    print(f"Sample state data keys: {list(sample_state.keys())}")

@app.on_event("startup")
async def startup_event():
    """Generate mock data on application startup (if not already generated)."""
    global state_data
    if not state_data or len(state_data) == 0:
        state_data = generate_all_states_data()
        print(f"Generated sentiment data for {len(state_data)} states")
    else:
        print(f"Using existing data for {len(state_data)} states")


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "message": "T-Mobile Sentiment API",
        "status": "active",
        "endpoints": {
            "all_states": "/api/sentiment/states",
            "state_detail": "/api/sentiment/states/{state_code}",
            "summary": "/api/sentiment/summary",
            "regenerate": "/api/sentiment/regenerate"
        }
    }


@app.get("/api/sentiment/states")
async def get_all_states():
    """Get sentiment data for all states."""
    from datetime import datetime, timezone
    
    return {
        "data": list(state_data.values()),
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "total_states": len(state_data)
    }


@app.get("/api/sentiment/states/{state_code}")
async def get_state_detail(state_code: str):
    """Get detailed sentiment data for a specific state."""
    state_code_upper = state_code.upper()
    
    if state_code_upper not in state_data:
        raise HTTPException(
            status_code=404,
            detail=f"State code '{state_code}' not found"
        )
    
    return state_data[state_code_upper]


@app.get("/api/sentiment/summary")
async def get_summary():
    """Get aggregated statistics across all states."""
    return get_summary_stats(state_data)


@app.post("/api/sentiment/regenerate")
async def regenerate_data():
    """Regenerate mock data with new random values."""
    from datetime import datetime, timezone
    
    global state_data
    state_data = generate_all_states_data()
    
    return {
        "message": "Data regenerated successfully",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "states_generated": len(state_data)
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)


