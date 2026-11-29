"""Launch all 9 standalone task servers (ports 8001-8009) and the main dashboard (8050).
   Staggered: each server is started and we wait up to 60s for it to respond before next.
"""

import os
import subprocess
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PYTHON = sys.executable

SCRIPTS = [
    ("A1", "A1_Breast_Cancer_Diagnosis/app.py", 8001),
    ("A2", "A2_Concrete_Strength/app.py", 8002),
    ("A3", "A3_Dry_Bean_Varieties/app.py", 8003),
    ("B1", "B1_Fake_Job_Postings/app.py", 8004),
    ("B2", "B2_Wine_Review_Scores/app.py", 8005),
    ("B3", "B3_Clothing_Review_Ratings/app.py", 8006),
    ("C1", "C1_English_Urdu_Translation/app.py", 8007),
    ("C2", "C2_News_Summarisation/app.py", 8008),
    ("C3", "C3_Image_Captioning/app.py", 8009),
]


def wait_for_port(port: int, timeout: int = 90) -> bool:
    url = f"http://127.0.0.1:{port}/"
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            urllib.request.urlopen(url, timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


def main() -> None:
    procs = []
    for label, rel_path, port in SCRIPTS:
        full_path = os.path.join(ROOT, rel_path)
        log_path = os.path.join(ROOT, f"dashboard/logs/{label}.log")
        os.makedirs(os.path.dirname(log_path), exist_ok=True)
        with open(log_path, "w") as logf:
            proc = subprocess.Popen(
                [PYTHON, full_path],
                cwd=ROOT,
                stdout=logf,
                stderr=subprocess.STDOUT,
            )
        procs.append((label, port, proc))
        print(f"[{label}] Started PID {proc.pid} -> http://127.0.0.1:{port}/  (waiting...)", flush=True)
        ok = wait_for_port(port, timeout=90)
        if ok:
            print(f"[{label}] ✅ Ready at http://127.0.0.1:{port}/", flush=True)
        else:
            print(f"[{label}] ⚠️  Did not respond within 90s — check dashboard/logs/{label}.log", flush=True)

    print("\n=== All 9 localhost tool servers launched ===", flush=True)
    for label, port, _ in procs:
        print(f"  {label:3s}  http://127.0.0.1:{port}/", flush=True)
    print("\nPress Ctrl+C to stop all.", flush=True)

    try:
        while True:
            time.sleep(5)
    except KeyboardInterrupt:
        print("Stopping all servers...", flush=True)
        for _, _, proc in procs:
            proc.terminate()


if __name__ == "__main__":
    main()
