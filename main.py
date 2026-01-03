from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import uvicorn
from pathlib import Path
from core.pipeline import process_text

app = FastAPI()

class RewriteRequest(BaseModel):
    text: str

@app.post("/api/rewrite")
async def rewrite_text(request: RewriteRequest):
    # In a real app, we might offload this to a background task or optimization
    # But for local single-user, direct call is fine.
    try:
        result = process_text(request.text)
        return result
    except Exception as e:
        return {"error": str(e)}

# Resolve static path relative to this file
static_dir = Path(__file__).parent / "static"
app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")

if __name__ == "__main__":
    # Reload is disabled to prevent double-process startup which can trigger multiple browser tabs in some environments.
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=False)
