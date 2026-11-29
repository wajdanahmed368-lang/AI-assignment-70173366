"""Shared Sedap-styled standalone FastAPI runner for each of the 9 assignment tools."""

import json
import math
import os
import re
from collections import Counter
from typing import Any, Dict

import numpy as np
import pandas as pd
import uvicorn
from fastapi import FastAPI
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from sklearn.calibration import CalibratedClassifierCV
from sklearn.compose import ColumnTransformer
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression, Ridge
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import LabelEncoder, OneHotEncoder, StandardScaler
from sklearn.svm import SVC, LinearSVC

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RANDOM_STATE = 42
_CACHE: Dict[str, Any] = {}

TOOL_CONFIGS = {
    "A1": {
        "folder": "A1_Breast_Cancer_Diagnosis",
        "port": 8001,
        "pool": "Pool A · Numerical",
        "color": "#00B074",
        "title": "Breast Cancer Screening Tool",
        "subtitle": "Using an SVM classifier trained on real tumour measurements — it flags suspicious cases early so doctors can look closer.",
        "fields": [
            {"name": "worst_area", "label": "Worst tumour area seen (pixels²)", "type": "number", "value": "980", "step": "10"},
            {"name": "worst_concave_points", "label": "Worst number of concave dips on the boundary", "type": "number", "value": "0.16", "step": "0.01"},
            {"name": "worst_radius", "label": "Largest measured radius of the tumour (mm)", "type": "number", "value": "18.2", "step": "0.5"},
            {"name": "mean_concave_points", "label": "Average concave indentations across measurements", "type": "number", "value": "0.08", "step": "0.01"},
        ],
    },
    "A2": {
        "folder": "A2_Concrete_Strength",
        "port": 8002,
        "pool": "Pool A · Numerical",
        "color": "#00B074",
        "title": "Concrete Compressive Strength Predictor",
        "subtitle": "Tell us your mix recipe and curing time — the model estimates how strong the concrete will be when it sets.",
        "fields": [
            {"name": "cement", "label": "How much cement did you add? (kg per m³)", "type": "number", "value": "350", "step": "10"},
            {"name": "water", "label": "Water content in the mix (kg per m³)", "type": "number", "value": "165", "step": "5"},
            {"name": "slag", "label": "Blast furnace slag added (kg per m³, or 0)", "type": "number", "value": "90", "step": "5"},
            {"name": "fly_ash", "label": "Fly ash in the mix (kg per m³, or 0)", "type": "number", "value": "0", "step": "5"},
            {"name": "superplasticizer", "label": "Superplasticizer amount (kg per m³)", "type": "number", "value": "8", "step": "1"},
            {"name": "age", "label": "How many days has it been curing?", "type": "number", "value": "28", "step": "1"},
        ],
    },
    "A3": {
        "folder": "A3_Dry_Bean_Varieties",
        "port": 8003,
        "pool": "Pool A · Numerical",
        "color": "#00B074",
        "title": "Dry Bean Variety Identifier",
        "subtitle": "Snap a picture of a bean, measure its shape, and the model tells you which of 7 Turkish bean varieties it most likely is.",
        "fields": [
            {"name": "Area", "label": "Bean's total pixel area in the image", "type": "number", "value": "42000", "step": "500"},
            {"name": "Perimeter", "label": "Total length of the bean's outer boundary (px)", "type": "number", "value": "760", "step": "10"},
            {"name": "MajorAxisLength", "label": "Length of the longest line through the bean", "type": "number", "value": "285", "step": "5"},
            {"name": "MinorAxisLength", "label": "Length of the shortest line through the bean", "type": "number", "value": "188", "step": "5"},
            {"name": "AspectRation", "label": "How elongated is the bean? (major ÷ minor axis)", "type": "number", "value": "1.52", "step": "0.05"},
            {"name": "Roundness", "label": "How circular does the bean look? (0 to 1)", "type": "number", "value": "0.91", "step": "0.01"},
        ],
    },
    "B1": {
        "folder": "B1_Fake_Job_Postings",
        "port": 8004,
        "pool": "Pool B · Mixed Text",
        "color": "#FF5B5B",
        "title": "Fake Job Posting Detector",
        "subtitle": "Paste any job listing and the model will tell you whether it looks like a genuine opportunity or a scam trying to steal your data.",
        "fields": [
            {"name": "has_logo", "label": "Does the posting have a real company logo? (1 = Yes, 0 = No)", "type": "number", "value": "0", "step": "1"},
            {"name": "employment_type", "label": "What type of job is it? (e.g. Full-time, Part-time, Contract)", "type": "text", "value": "Full-time"},
            {"name": "text", "label": "Copy and paste the job title and full description here", "type": "textarea", "value": "Data entry clerk earn money from home, click link to register immediately, no experience required."},
        ],
    },
    "B2": {
        "folder": "B2_Wine_Review_Scores",
        "port": 8005,
        "pool": "Pool B · Mixed Text",
        "color": "#FF5B5B",
        "title": "Wine Critic Score Estimator",
        "subtitle": "Write a tasting note the way a sommelier would, add the price and origin, and see what score a professional critic might give it.",
        "fields": [
            {"name": "price", "label": "What does the bottle cost? (in USD)", "type": "number", "value": "48", "step": "5"},
            {"name": "country", "label": "Which country does the wine come from?", "type": "text", "value": "France"},
            {"name": "text", "label": "Write your tasting note — describe the aromas, taste, and finish", "type": "textarea", "value": "A gorgeous, complex, and richly structured wine with delicious blackberry notes and beautifully balanced acidity."},
        ],
    },
    "B3": {
        "folder": "B3_Clothing_Review_Ratings",
        "port": 8006,
        "pool": "Pool B · Mixed Text",
        "color": "#FF5B5B",
        "title": "Clothing Review Star Rating Predictor",
        "subtitle": "Write a clothing review just like you would on a shopping site — the model predicts how many stars you would have given it.",
        "fields": [
            {"name": "age", "label": "How old is the reviewer?", "type": "number", "value": "34", "step": "1"},
            {"name": "department", "label": "Which department is the item from? (e.g. Dresses, Tops, Bottoms)", "type": "text", "value": "Dresses"},
            {"name": "text", "label": "Write your honest review of the clothing item", "type": "textarea", "value": "Loved this dress — it fits wonderfully and the fabric is so comfortable. Really flattering cut!"},
        ],
    },
    "C1": {
        "folder": "C1_English_Urdu_Translation",
        "port": 8007,
        "pool": "Pool C · Seq2Seq",
        "color": "#2D9CDB",
        "title": "English–Urdu Translation Data Quality Checker",
        "subtitle": "Type an English sentence and its Urdu translation — the tool checks whether the pair is clean enough to use for training a translation model.",
        "fields": [
            {"name": "en_text", "label": "Write the English sentence you want to translate", "type": "textarea", "value": "Machine learning models need clean and well-matched training data to perform well."},
            {"name": "ur_text", "label": "Write the Urdu translation of that sentence", "type": "textarea", "value": "مشین لرننگ ماڈلز کو صاف متوازی تربیتی ڈیٹا کی ضرورت ہوتی ہے۔"},
        ],
    },
    "C2": {
        "folder": "C2_News_Summarisation",
        "port": 8008,
        "pool": "Pool C · Seq2Seq",
        "color": "#2D9CDB",
        "title": "News Article Auto-Summariser",
        "subtitle": "Paste a news article and the tool instantly pulls out the most important sentence — then checks how well it matches a human-written summary.",
        "fields": [
            {"name": "article", "label": "Paste the full news article text here", "type": "textarea", "value": "Scientists in Edinburgh have unveiled a lightweight neural model that condenses long BBC news reports into a single factual headline sentence. Early benchmarks show strong compression ratios while highlighting the ongoing challenge of generating genuinely novel phrasing."},
            {"name": "reference", "label": "Optionally paste a human-written summary to compare against (for ROUGE scoring)", "type": "textarea", "value": "Researchers in Scotland built a compact model for single-sentence news summaries."},
        ],
    },
    "C3": {
        "folder": "C3_Image_Captioning",
        "port": 8009,
        "pool": "Pool C · Seq2Seq",
        "color": "#2D9CDB",
        "title": "Image Caption Vocabulary Checker",
        "subtitle": "Write a caption describing any image and the tool checks whether every word is in the Flickr8k training vocabulary — unknown words get replaced with <unk>.",
        "fields": [
            {"name": "caption", "label": "Describe what you see in the image — write a natural, one-sentence caption", "type": "textarea", "value": "A brown dog is running across the green grass chasing a red ball on a sunny day."},
        ],
    },
}


def _get_a1():
    if "A1" not in _CACHE:
        bunch = load_breast_cancer(as_frame=True)
        X, y = bunch.data, (bunch.target == 0).astype(int)
        X_tr, _, y_tr, _ = train_test_split(X, y, test_size=0.20, stratify=y, random_state=RANDOM_STATE)
        pipe = Pipeline([("sc", StandardScaler()), ("clf", SVC(C=10.0, kernel="rbf", probability=True, random_state=RANDOM_STATE))])
        pipe.fit(X_tr, y_tr)
        _CACHE["A1"] = (pipe, X_tr.mean().to_dict())
    return _CACHE["A1"]


def _get_a2():
    if "A2" not in _CACHE:
        df = pd.read_excel(os.path.join(ROOT, "A2_Concrete_Strength/data/Concrete_Data.xls"))
        df.columns = ["cement", "slag", "fly_ash", "water", "superplasticizer", "coarse_agg", "fine_agg", "age", "strength"]
        df["water_cement_ratio"] = df["water"] / df["cement"]
        df["log_age"] = np.log(df["age"])
        cols = ["cement", "slag", "fly_ash", "water", "superplasticizer", "coarse_agg", "fine_agg", "age", "water_cement_ratio", "log_age"]
        X_tr, _, y_tr, _ = train_test_split(df[cols], df["strength"], test_size=0.20, random_state=RANDOM_STATE)
        pipe = Pipeline([("sc", StandardScaler()), ("reg", GradientBoostingRegressor(n_estimators=300, max_depth=4, learning_rate=0.1, random_state=RANDOM_STATE))])
        pipe.fit(X_tr, y_tr)
        _CACHE["A2"] = (pipe, cols)
    return _CACHE["A2"]


def _get_a3():
    if "A3" not in _CACHE:
        df = pd.read_excel(os.path.join(ROOT, "A3_Dry_Bean_Varieties/data/DryBeanDataset/Dry_Bean_Dataset.xlsx"))
        X = df.drop(columns=["Class"])
        le = LabelEncoder()
        y = le.fit_transform(df["Class"])
        X_tr, _, y_tr, _ = train_test_split(X, y, test_size=0.30, stratify=y, random_state=RANDOM_STATE)
        pipe = Pipeline([("sc", StandardScaler()), ("clf", SVC(kernel="rbf", C=30.0, gamma="scale", probability=True, random_state=RANDOM_STATE))])
        pipe.fit(X_tr, y_tr)
        _CACHE["A3"] = (pipe, le, X_tr.mean().to_dict(), list(X.columns))
    return _CACHE["A3"]


def _get_b1():
    if "B1" not in _CACHE:
        df = pd.read_csv(os.path.join(ROOT, "B1_Fake_Job_Postings/data/fake_job_postings.csv"))
        text_cols = ["title", "company_profile", "description", "requirements", "benefits"]
        df["combined_text"] = df[text_cols].fillna("").agg(" ".join, axis=1)
        df["has_company_logo"] = df["has_company_logo"].fillna(0).astype(int)
        df["employment_type"] = df["employment_type"].fillna("Missing").astype(str)
        X = df[["has_company_logo", "employment_type", "combined_text"]]
        y = df["fraudulent"].astype(int)
        X_tr, _, y_tr, _ = train_test_split(X, y, test_size=0.30, stratify=y, random_state=RANDOM_STATE)
        prep = ColumnTransformer([
            ("num", StandardScaler(), ["has_company_logo"]),
            ("cat", OneHotEncoder(handle_unknown="infrequent_if_exist"), ["employment_type"]),
            ("txt", TfidfVectorizer(max_features=12000, ngram_range=(1, 2), sublinear_tf=True), "combined_text"),
        ])
        pipe = Pipeline([("prep", prep), ("clf", CalibratedClassifierCV(LinearSVC(C=0.5, class_weight="balanced", random_state=RANDOM_STATE), cv=3))])
        pipe.fit(X_tr, y_tr)
        _CACHE["B1"] = pipe
    return _CACHE["B1"]


def _get_b2():
    if "B2" not in _CACHE:
        df = pd.concat([pd.read_csv(os.path.join(ROOT, f"B2_Wine_Review_Scores/data/{s}")) for s in ("train.csv", "validation.csv", "test.csv")], ignore_index=True)
        df = df.drop_duplicates(subset=["description"]).dropna(subset=["description", "points"]).reset_index(drop=True)
        df["log_price"] = np.log(df["price"].clip(lower=1))
        df["country"] = df["country"].fillna("Unknown").astype(str)
        X_tr, _, y_tr, _ = train_test_split(df[["log_price", "country", "description"]], df["points"], test_size=0.20, random_state=RANDOM_STATE)
        prep = ColumnTransformer([
            ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), ["log_price"]),
            ("cat", OneHotEncoder(handle_unknown="infrequent_if_exist", max_categories=30), ["country"]),
            ("txt", TfidfVectorizer(max_features=15000, ngram_range=(1, 2), sublinear_tf=True), "description"),
        ])
        pipe = Pipeline([("prep", prep), ("reg", Ridge(alpha=3.0, random_state=RANDOM_STATE))])
        pipe.fit(X_tr, y_tr)
        _CACHE["B2"] = pipe
    return _CACHE["B2"]


def _get_b3():
    if "B3" not in _CACHE:
        df = pd.concat([pd.read_parquet(os.path.join(ROOT, f"B3_Clothing_Review_Ratings/data/{s}.parquet")) for s in ("train", "val", "test")], ignore_index=True)
        df = df.drop(columns=["recommended_ind"]).dropna(subset=["review_text", "rating"]).reset_index(drop=True)
        df["department_name"] = df["department_name"].fillna("Missing").astype(str)
        X_tr, _, y_tr, _ = train_test_split(df[["age", "department_name", "review_text"]], df["rating"].astype(int), test_size=0.30, stratify=df["rating"], random_state=RANDOM_STATE)
        prep = ColumnTransformer([
            ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), ["age"]),
            ("cat", OneHotEncoder(handle_unknown="infrequent_if_exist"), ["department_name"]),
            ("txt", TfidfVectorizer(max_features=12000, ngram_range=(1, 2), sublinear_tf=True), "review_text"),
        ])
        pipe = Pipeline([("prep", prep), ("clf", LogisticRegression(C=1.0, max_iter=800, class_weight="balanced", random_state=RANDOM_STATE))])
        pipe.fit(X_tr, y_tr)
        _CACHE["B3"] = pipe
    return _CACHE["B3"]


def _get_c3_vocab():
    if "C3" not in _CACHE:
        df = pd.read_csv(os.path.join(ROOT, "C3_Image_Captioning/data/flickr8k.csv"))
        train_df = df[df["split"] == "train"]
        cap_cols = ["caption_0", "caption_1", "caption_2", "caption_3", "caption_4"]
        cnt = Counter()
        for col in cap_cols:
            for c in train_df[col]:
                toks = re.sub(r"[^a-z\s]", "", str(c).lower()).split()
                cnt.update(toks)
        _CACHE["C3"] = {w for w, n in cnt.items() if n >= 5}
    return _CACHE["C3"]


def run_tool_inference(tid: str, payload: Dict[str, Any]) -> Dict[str, Any]:
    if tid == "A1":
        pipe, means = _get_a1()
        row = means.copy()
        row["worst area"] = float(payload.get("worst_area", 980))
        row["worst concave points"] = float(payload.get("worst_concave_points", 0.16))
        row["worst radius"] = float(payload.get("worst_radius", 18.2))
        row["mean concave points"] = float(payload.get("mean_concave_points", 0.08))
        prob = float(pipe.predict_proba(pd.DataFrame([row]))[0, 1])
        label = "Malignant" if prob >= 0.42 else "Benign"
        concern = "concerning" if prob >= 0.42 else "reassuring"
        advice = "This result looks suspicious — a clinician should review the scan urgently." if prob >= 0.42 else "The measurements look within normal range, though always confirm with a doctor."
        return {
            "model": "SVM with RBF Kernel",
            "prediction": f"Likely {label}  ({prob * 100:.1f}% confidence)",
            "detail": f"The model finds this {concern} based on the tumour shape and size measurements. {advice} (Screening threshold set at t = 0.42 to catch at least 95% of real malignancies.)"
        }

    if tid == "A2":
        pipe, cols = _get_a2()
        cement = max(1.0, float(payload.get("cement", 350)))
        water = float(payload.get("water", 165))
        age = max(1.0, float(payload.get("age", 28)))
        row = {
            "cement": cement,
            "slag": float(payload.get("slag", 90)),
            "fly_ash": float(payload.get("fly_ash", 0)),
            "water": water,
            "superplasticizer": float(payload.get("superplasticizer", 8)),
            "coarse_agg": 973.0,
            "fine_agg": 773.0,
            "age": age,
            "water_cement_ratio": water / cement,
            "log_age": math.log(age),
        }
        pred = float(pipe.predict(pd.DataFrame([row])[cols])[0])
        quality = "very strong" if pred >= 50 else ("strong" if pred >= 35 else ("moderate" if pred >= 20 else "relatively weak"))
        tip = "Great mix design — this should hold up well under heavy loads." if pred >= 40 else ("Decent strength for general use, but consider more cement or less water for structural work." if pred >= 25 else "This mix may need adjustment — try reducing water or increasing the cement content.")
        return {
            "model": "Gradient Boosting Regressor",
            "prediction": f"Estimated strength: {pred:.1f} MPa",
            "detail": f"At {age:.0f} days of curing, your mix is expected to be {quality} (water-to-cement ratio: {row['water_cement_ratio']:.2f}). {tip}"
        }

    if tid == "A3":
        pipe, le, means, cols = _get_a3()
        row = means.copy()
        for k in ("Area", "Perimeter", "MajorAxisLength", "MinorAxisLength", "AspectRation", "Roundness"):
            if k in payload:
                row[k] = float(payload[k])
        probs = pipe.predict_proba(pd.DataFrame([row])[cols])[0]
        top_idx = int(np.argmax(probs))
        variety = le.inverse_transform([top_idx])[0]
        confidence = probs[top_idx] * 100
        second_idx = int(np.argsort(probs)[-2])
        second = le.inverse_transform([second_idx])[0]
        second_pct = probs[second_idx] * 100
        sure = "almost certainly" if confidence > 90 else ("most likely" if confidence > 70 else "possibly")
        return {
            "model": "RBF-SVM (7 Bean Varieties)",
            "prediction": f"This bean is {sure} a {variety}  ({confidence:.1f}%)",
            "detail": f"Based on its shape measurements — particularly area, perimeter, and roundness — the model is {confidence:.0f}% confident it's a {variety}. The next closest match is {second} at {second_pct:.1f}%.",
        }

    if tid == "B1":
        pipe = _get_b1()
        df = pd.DataFrame([{
            "has_company_logo": int(float(payload.get("has_logo", 0))),
            "employment_type": str(payload.get("employment_type", "Full-time")),
            "combined_text": str(payload.get("text", "")),
        }])
        prob = float(pipe.predict_proba(df)[0, 1])
        label = "Fraudulent" if prob >= 0.38 else "Looks Genuine"
        if prob >= 0.38:
            verdict = f"Watch out — this posting has a {prob*100:.0f}% chance of being a scam."
            advice = "Red flags detected in the language or structure. Do not click any links or submit personal details."
        elif prob >= 0.20:
            verdict = f"Mostly looks fine ({prob*100:.0f}% fraud risk), but a few minor signals caught our attention."
            advice = "Research the company independently before applying — it passes most checks but isn't entirely clean."
        else:
            verdict = f"This posting looks legitimate (only {prob*100:.0f}% fraud probability)."
            advice = "No major red flags found. The language and structure match real job listings in our training data."
        return {
            "model": "Linear SVM — Fraud Detector",
            "prediction": f"{label}  ({prob * 100:.1f}% fraud risk)",
            "detail": f"{verdict} {advice}"
        }

    if tid == "B2":
        pipe = _get_b2()
        price = max(1.0, float(payload.get("price", 48)))
        country = str(payload.get("country", "France"))
        df = pd.DataFrame([{"log_price": math.log(price), "country": country, "description": str(payload.get("text", ""))}])
        pts = float(np.clip(pipe.predict(df)[0], 80.0, 100.0))
        grade = "exceptional" if pts >= 95 else ("outstanding" if pts >= 92 else ("very good" if pts >= 89 else ("good" if pts >= 86 else "decent")))
        note = "A critic would likely rave about this one." if pts >= 93 else ("Worth picking up — solid quality for the price." if pts >= 88 else "Respectable but won't turn heads in a tasting room.")
        return {
            "model": "Ridge Regression — Wine Scorer",
            "prediction": f"Predicted critic score: {pts:.1f} / 100",
            "detail": f"Based on the tasting notes, origin ({country}), and price (${price:.0f}), this wine is likely {grade}. {note} The model uses professional wine reviews from Winemag as its training reference."
        }

    if tid == "B3":
        pipe = _get_b3()
        df = pd.DataFrame([{
            "age": float(payload.get("age", 34)),
            "department_name": str(payload.get("department", "Dresses")),
            "review_text": str(payload.get("text", "")),
        }])
        star = int(pipe.predict(df)[0])
        tier = "Positive" if star >= 4 else ("Neutral" if star == 3 else "Negative")
        star_str = "⭐" * star
        feeling = {5: "The reviewer absolutely loved it!", 4: "Overall a happy customer.", 3: "Mixed feelings — liked some things, not others.", 2: "Not impressed — several disappointments mentioned.", 1: "Strongly disliked the item."}
        return {
            "model": "Logistic Regression — Review Classifier",
            "prediction": f"{star_str}  {star} out of 5 stars  ({tier})",
            "detail": f"{feeling.get(star, '')} The model picked up on the tone and language of your review and matched it to real customer ratings from the Clothing Reviews dataset."
        }

    if tid == "C1":
        en = str(payload.get("en_text", "")).strip()
        ur = str(payload.get("ur_text", "")).strip()
        en_toks = en.split()
        ur_toks = ur.split()
        has_urdu = bool(re.search(r"[\u0600-\u06FF]", ur))
        ratio = max(len(en_toks), len(ur_toks)) / max(1, min(len(en_toks), len(ur_toks)))
        passes = bool(en and ur and has_urdu and len(en_toks) <= 30 and len(ur_toks) <= 30 and ratio <= 3.0)
        if passes:
            verdict = "This pair passes all our quality checks and is ready for training."
            detail = (f"English has {len(en_toks)} words, Urdu has {len(ur_toks)} words — a reasonable length ratio of {ratio:.2f}. "
                      f"Urdu script is confirmed ✓. This sentence pair would go into the clean training corpus.")
        else:
            issues = []
            if not has_urdu: issues.append("no Urdu script detected")
            if len(en_toks) > 30: issues.append(f"English too long ({len(en_toks)} words, max 30)")
            if len(ur_toks) > 30: issues.append(f"Urdu too long ({len(ur_toks)} words, max 30)")
            if ratio > 3.0: issues.append(f"length mismatch too large (ratio = {ratio:.2f}, max 3.0)")
            verdict = "This pair would be filtered out before training."
            detail = f"Reason(s): {'; '.join(issues)}. Filtered pairs are excluded to keep the training data clean and well-matched."
        return {
            "model": "OPUS-100 Data Quality Filter",
            "prediction": "✅ PASSES Filter" if passes else "❌ FILTERED OUT",
            "detail": f"{verdict} {detail}",
        }

    if tid == "C2":
        art = str(payload.get("article", "")).strip()
        ref = str(payload.get("reference", "")).strip()
        sents = re.split(r"(?<=[.!?])\s+", art)
        lead1 = sents[0] if sents and sents[0] else art
        toks = lambda s: re.findall(r"[a-z0-9]+", s.lower())
        a_toks, l_toks = toks(art), toks(lead1)
        detail = f"The model extracted the opening sentence as the summary: \"{lead1}\" ({len(l_toks)} words)."
        if ref:
            r_toks = toks(ref)
            a_bg = set(zip(a_toks, a_toks[1:]))
            r_bg = set(zip(r_toks, r_toks[1:]))
            novel = (len(r_bg - a_bg) / len(r_bg) * 100) if r_bg else 0.0
            ov1 = len(set(l_toks) & set(r_toks))
            r1 = (2 * ov1 / (len(set(l_toks)) + len(set(r_toks)))) * 100 if (l_toks and r_toks) else 0.0
            overlap_note = "Good word overlap with the reference." if r1 > 30 else "Low word overlap — the two summaries use quite different wording."
            detail += f" Compared to your reference summary: ROUGE-1 = {r1:.1f}% ({overlap_note}) Novel bigrams in reference = {novel:.1f}%."
        return {
            "model": "Lead-1 Sentence Extractor",
            "prediction": f"Summary: {len(l_toks)} words extracted",
            "detail": detail
        }

    vocab = _get_c3_vocab()
    cap = str(payload.get("caption", ""))
    toks = re.sub(r"[^a-z\s]", "", cap.lower()).split()
    in_vocab = [w for w in toks if w in vocab]
    oov = [w for w in toks if w not in vocab]
    seq = " ".join(["<start>"] + [w if w in vocab else "<unk>" for w in toks] + ["<end>"])
    coverage = (len(in_vocab) / len(toks) * 100) if toks else 0
    if not oov:
        oov_note = "Every word is in the vocabulary — perfect coverage!"
    else:
        oov_note = f"Unknown words replaced with <unk>: {', '.join(oov)}."
    return {
        "model": "Flickr8k Tokenizer (vocab trained on 6,000 images)",
        "prediction": f"{len(in_vocab)} / {len(toks)} words known  ({coverage:.0f}% coverage)",
        "detail": f"Tokenised sequence: {seq}  |  {oov_note}  The vocabulary contains {len(vocab):,} words that appear at least 5 times in the Flickr8k training captions.",
    }


def create_tool_app(tid: str) -> FastAPI:
    cfg = TOOL_CONFIGS[tid]
    folder_path = os.path.join(ROOT, cfg["folder"])
    with open(os.path.join(folder_path, "results.json"), encoding="utf-8") as f:
        res = json.load(f)

    app = FastAPI(title=f"{tid} · {cfg['title']}")
    app.mount("/files", StaticFiles(directory=folder_path), name="files")

    figs = sorted(os.listdir(os.path.join(folder_path, "figures")))
    pdf_name = f"70XXXXXX_{tid}_Report.pdf"

    # Build form fields HTML
    fields_html = ""
    for fld in cfg["fields"]:
        if fld["type"] == "textarea":
            fields_html += (
                f'<div class="field full">'
                f'<label>{fld["label"]}</label>'
                f'<textarea name="{fld["name"]}" rows="4" placeholder="Type here…">{fld["value"]}</textarea>'
                f'</div>'
            )
        else:
            step_attr = f'step="{fld.get("step", "any")}"' if fld["type"] == "number" else ""
            fields_html += (
                f'<div class="field">'
                f'<label>{fld["label"]}</label>'
                f'<input type="{fld["type"]}" name="{fld["name"]}" value="{fld["value"]}" {step_attr}/>'
                f'</div>'
            )

    # Build results table
    rows_html = ""
    metrics_list = res.get("test_metrics") or []
    if metrics_list:
        cols = list(metrics_list[0].keys())
        rows_html = "<table><thead><tr>" + "".join(f"<th>{c}</th>" for c in cols) + "</tr></thead><tbody>"
        for row in metrics_list:
            rows_html += "<tr>" + "".join(f"<td>{row[c]}</td>" for c in cols) + "</tr>"
        rows_html += "</tbody></table>"
    else:
        summary_dict = res.get("stats") or res.get("train_filter_counts") or {}
        rows_html = "<table><thead><tr><th>What we measured</th><th>Result</th></tr></thead><tbody>"
        for k, v in summary_dict.items():
            if k != "top_10_words":
                rows_html += f"<tr><td>{k}</td><td>{v}</td></tr>"
        rows_html += "</tbody></table>"

    # Build figures HTML
    figs_html = "".join(
        f'<a class="fig-card" href="/files/figures/{fn}" target="_blank">'
        f'<img src="/files/figures/{fn}" alt="{fn}" loading="lazy"/>'
        f'<p class="fig-label">{fn.replace("_"," ").replace(".png","").strip()}</p>'
        f'</a>'
        for fn in figs
    )

    color = cfg["color"]

    page_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>{cfg['title']}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
  *{{box-sizing:border-box;margin:0;padding:0}}
  body{{font-family:'Plus Jakarta Sans',sans-serif;background:#f0f2f7;color:#1e293b;padding:28px 20px;line-height:1.6}}
  a{{color:inherit;text-decoration:none}}
  .shell{{max-width:1100px;margin:0 auto;display:flex;flex-direction:column;gap:22px}}

  .topbar{{background:#fff;border-radius:16px;padding:22px 28px;
           box-shadow:0 4px 24px rgba(0,0,0,.07);
           display:flex;justify-content:space-between;align-items:flex-start;
           flex-wrap:wrap;gap:14px;border-left:6px solid {color}}}
  .pool-pill{{display:inline-block;font-size:11px;font-weight:700;padding:4px 13px;
              border-radius:999px;background:#f0fdf8;color:{color};
              letter-spacing:.5px;margin-bottom:8px;text-transform:uppercase}}
  .tool-title{{font-size:26px;font-weight:800;color:#0f172a;margin-bottom:5px}}
  .tool-sub{{font-size:13.5px;color:#64748b;max-width:580px;line-height:1.6}}
  .btn{{padding:11px 20px;border-radius:10px;font-size:13px;font-weight:700;
        text-decoration:none;border:none;cursor:pointer;font-family:inherit;
        transition:opacity .15s;display:inline-block}}
  .btn:hover{{opacity:.85}}
  .btn-primary{{background:{color};color:#fff}}
  .btn-outline{{background:#fff;color:#334155;border:1.5px solid #e2e8f0}}

  .grid-2{{display:grid;grid-template-columns:1.2fr .8fr;gap:22px}}
  .card{{background:#fff;border-radius:16px;padding:26px;box-shadow:0 4px 20px rgba(0,0,0,.06)}}
  .card-title{{font-size:16.5px;font-weight:700;color:#0f172a;margin-bottom:4px}}
  .card-hint{{font-size:12.5px;color:#94a3b8;margin-bottom:20px}}

  .form-grid{{display:grid;grid-template-columns:1fr 1fr;gap:14px}}
  .field.full{{grid-column:1/-1}}
  .field label{{display:block;font-size:12px;font-weight:600;color:#475569;margin-bottom:5px}}
  .field input,.field textarea{{width:100%;padding:11px 13px;border:1.5px solid #e2e8f0;
      border-radius:10px;font-family:inherit;font-size:13px;color:#1e293b;
      transition:border .15s;resize:vertical;background:#fafbfc}}
  .field input:focus,.field textarea:focus{{outline:none;border-color:{color};background:#fff}}
  .run-btn{{width:100%;padding:14px;border-radius:11px;background:{color};color:#fff;
            font-size:15px;font-weight:800;border:none;cursor:pointer;
            font-family:inherit;margin-top:6px;letter-spacing:.2px;transition:opacity .15s}}
  .run-btn:hover{{opacity:.88}}

  .result-box{{background:linear-gradient(135deg,#f0fdf8 0%,#ebf5fd 100%);
               border-radius:14px;padding:26px;display:flex;flex-direction:column;
               justify-content:center;gap:12px;border:1.5px solid #d1fae5;min-height:220px}}
  .result-label{{font-size:11px;font-weight:700;color:#94a3b8;letter-spacing:.8px;text-transform:uppercase}}
  .result-value{{font-size:25px;font-weight:800;color:{color};line-height:1.3}}
  .result-detail{{font-size:13.5px;color:#334155;line-height:1.75}}
  .result-idle{{font-size:13.5px;color:#94a3b8;font-style:italic;line-height:1.6}}

  .spinner{{width:30px;height:30px;border:3px solid #d1fae5;border-top:3px solid {color};
            border-radius:50%;animation:spin .7s linear infinite;margin:0 auto 10px}}
  @keyframes spin{{to{{transform:rotate(360deg)}}}}

  .table-wrap{{overflow-x:auto;border-radius:10px;border:1px solid #f1f5f9}}
  table{{width:100%;border-collapse:collapse;font-size:12.5px}}
  th{{padding:12px 14px;background:#f8fafc;color:#64748b;font-weight:600;
      text-align:left;border-bottom:1.5px solid #f1f5f9}}
  td{{padding:11px 14px;border-bottom:1px solid #f8fafc;color:#334155}}
  tr:last-child td{{border-bottom:none}}
  tr:hover td{{background:#fafcff}}

  .figs{{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}}
  .fig-card{{border:1.5px solid #f1f5f9;border-radius:12px;padding:12px;
             text-align:center;background:#fafbfc;transition:box-shadow .2s}}
  .fig-card:hover{{box-shadow:0 6px 20px rgba(0,0,0,.1)}}
  .fig-card img{{width:100%;border-radius:8px;display:block}}
  .fig-label{{font-size:11.5px;color:#94a3b8;margin-top:8px;font-weight:500;text-transform:capitalize}}

  @media(max-width:800px){{.grid-2,.form-grid{{grid-template-columns:1fr}}}}
</style>
</head>
<body>
<div class="shell">

  <header class="topbar">
    <div>
      <span class="pool-pill">{tid} &nbsp;·&nbsp; {cfg['pool']}</span>
      <div class="tool-title">{cfg['title']}</div>
      <div class="tool-sub">{cfg['subtitle']}</div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;padding-top:4px">
      <a class="btn btn-outline" href="/files/report/{pdf_name}" target="_blank">📄 Read the Report</a>
    </div>
  </header>

  <section class="grid-2">
    <div class="card">
      <div class="card-title">Give it a try 🚀</div>
      <div class="card-hint">Adjust any of the values below, then click <strong>Run the Model</strong> to get a fresh prediction.</div>
      <form id="toolForm" class="form-grid">
        {fields_html}
        <div class="field full">
          <button type="submit" class="run-btn">▶&nbsp;&nbsp;Run the Model</button>
        </div>
      </form>
    </div>

    <div class="result-box" id="resultBox">
      <div class="result-label">Your result will show up here</div>
      <div class="result-idle">
        Fill in the form on the left and hit <strong>Run the Model</strong>.<br><br>
        Everything runs live on your own machine — no internet, no API keys, no waiting.
      </div>
    </div>
  </section>

  <section class="card">
    <div class="card-title">How well did it do? 📊</div>
    <div class="card-hint">These numbers come directly from the notebook evaluation on the held-out test set — not cherry-picked, just the real results.</div>
    <div class="table-wrap">{rows_html}</div>
  </section>

  <section class="card">
    <div class="card-title">Visualisations from the notebook 🖼️</div>
    <div class="card-hint">Click any chart to open it full-size. These were generated automatically when the notebook was executed.</div>
    <div class="figs">{figs_html}</div>
  </section>

</div>
<script>
document.getElementById('toolForm').addEventListener('submit', async (e) => {{
  e.preventDefault();
  const box = document.getElementById('resultBox');
  box.innerHTML = `
    <div class="spinner"></div>
    <div class="result-label">One moment…</div>
    <div class="result-idle">The model is thinking. This normally takes less than a second.</div>
  `;
  const payload = Object.fromEntries(new FormData(e.target).entries());
  try {{
    const resp = await fetch('/api/predict', {{
      method: 'POST',
      headers: {{'Content-Type': 'application/json'}},
      body: JSON.stringify(payload)
    }});
    const d = await resp.json();
    box.innerHTML = `
      <div class="result-label">${{d.model}}</div>
      <div class="result-value">${{d.prediction}}</div>
      <div class="result-detail">${{d.detail}}</div>
    `;
  }} catch(err) {{
    box.innerHTML = `
      <div class="result-label" style="color:#ef4444">Oops — something went wrong</div>
      <div class="result-idle">The server didn't respond. Check that it's still running and try again.</div>
    `;
  }}
}});
</script>
</body>
</html>"""

    @app.get("/", response_class=HTMLResponse)
    def index():
        return page_html

    @app.post("/api/predict")
    def predict(payload: Dict[str, Any]):
        return run_tool_inference(tid, payload)

    return app


def launch_tool(tid: str) -> None:
    cfg = TOOL_CONFIGS[tid]
    app = create_tool_app(tid)
    print(f"[{tid}] Launching {cfg['title']} at http://127.0.0.1:{cfg['port']}/")
    uvicorn.run(app, host="127.0.0.1", port=cfg["port"])
