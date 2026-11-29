"""Main Sedap ML Studio hub server (127.0.0.1:8050).
Pure static-file server – no ML imports, no sklearn/pandas.
Each task's ML inference is handled by its own :800X server.
"""

import os
import uvicorn
from fastapi import FastAPI
from fastapi.responses import JSONResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

app = FastAPI(title="Sedap AI-101 Model Studio Hub")


@app.get("/health")
def health():
    return JSONResponse({"status": "ok", "hub": "8050"})


@app.get("/")
def root_redirect():
    return RedirectResponse(url="/dashboard/index.html")


# Serve everything under ROOT as static files
app.mount("/", StaticFiles(directory=ROOT, html=True), name="root")

if __name__ == "__main__":
    print("=" * 60)
    print("  Sedap ML Dashboard -> http://127.0.0.1:8050/dashboard/index.html")
    print("=" * 60)
    uvicorn.run(app, host="127.0.0.1", port=8050)
