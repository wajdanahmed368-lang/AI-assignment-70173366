import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

from dashboard.tool_runner import launch_tool

if __name__ == "__main__":
    launch_tool("A1")
