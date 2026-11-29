# AI-101 Assignment — All 9 Tools

A collection of nine machine-learning and NLP tools built for the AI-101 course assignment.
Each tool ships as a standalone web app (Flask) you can run locally.

---

## Tools at a Glance

| Folder | Tool | Model | Key Metric |
|--------|------|-------|------------|
| `A1_Breast_Cancer_Diagnosis` | Breast Cancer Diagnosis | SVM (RBF) | F1 = 0.963 |
| `A2_Concrete_Strength` | Concrete Compressive Strength | Gradient Boosting | R² = 0.935 |
| `A3_Dry_Bean_Varieties` | Dry Bean Variety Classifier | SVM (7-class) | F1 = 0.937 |
| `B1_Fake_Job_Postings` | Fake Job Posting Detector | LinearSVC | PR-AUC = 0.935 |
| `B2_Wine_Review_Scores` | Wine Critic Score Estimator | Ridge Regression | R² = 0.782 |
| `B3_Clothing_Review_Ratings` | Clothing Review Star Predictor | Logistic Regression | F1 = 0.638 |
| `C1_English_Urdu_Translation` | English–Urdu Translation Filter | Helsinki-NLP | Quality score |
| `C2_News_Summarisation` | News Article Auto-Summariser | Lead-1 + ROUGE | ROUGE-1 |
| `C3_Image_Captioning` | Image Caption Vocabulary Checker | Flickr8k vocab | Coverage % |

---

## Folder Structure

```
ai101-all-tools/
├── A1_Breast_Cancer_Diagnosis/
│   ├── train.py
│   ├── tool_runner.py
│   ├── model/
│   └── README.md
├── A2_Concrete_Strength/
├── A3_Dry_Bean_Varieties/
├── B1_Fake_Job_Postings/
├── B2_Wine_Review_Scores/
├── B3_Clothing_Review_Ratings/
├── C1_English_Urdu_Translation/
├── C2_News_Summarisation/
├── C3_Image_Captioning/
└── dashboard/          ← launcher + shared assets
```

---

## Quick Start

### Run a single tool

```bash
cd A1_Breast_Cancer_Diagnosis
pip install -r requirements.txt
python tool_runner.py          # starts on http://localhost:8001
```

### Run all 9 tools at once

```bash
pip install flask scikit-learn pandas numpy transformers sentence-transformers
python dashboard/launch_all.py   # starts ports 8001–8009
```

| Port | Tool |
|------|------|
| 8001 | A1 — Breast Cancer Diagnosis |
| 8002 | A2 — Concrete Strength |
| 8003 | A3 — Dry Bean Varieties |
| 8004 | B1 — Fake Job Postings |
| 8005 | B2 — Wine Review Scores |
| 8006 | B3 — Clothing Reviews |
| 8007 | C1 — English–Urdu Translation |
| 8008 | C2 — News Summarisation |
| 8009 | C3 — Image Captioning |

---

## Requirements

- Python 3.9+
- See each tool's `requirements.txt` for specific packages
- No GPU needed — all models run on CPU

---

## Notes

- Random seed = 42 everywhere for reproducibility
- No data leakage (train/test split before any preprocessing)
- Large data files (`.csv`, `.parquet`, `.xlsx`) are excluded via `.gitignore`
- Train each model by running `python train.py` inside the tool folder

---

## Author

**wajdanahmed368-lang** — AI-101 Assignment, 2024
