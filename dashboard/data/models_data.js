window.MODELS_DATA = [
  {
    "id": "A1",
    "folder": "A1_Breast_Cancer_Diagnosis",
    "pool": "A",
    "poolName": "Pool A \u00b7 Numerical",
    "title": "Breast Cancer Diagnosis",
    "setting": "Supervised Binary Classification",
    "status": "Executed",
    "notebook": "../A1_Breast_Cancer_Diagnosis/A1_notebook.ipynb",
    "reportPdf": "../A1_Breast_Cancer_Diagnosis/report/70XXXXXX_A1_Report.pdf",
    "figures": [
      {
        "src": "../A1_Breast_Cancer_Diagnosis/figures/a1_eda_overview.png",
        "caption": "Class Distribution & Mean Nucleus Correlation Heatmap"
      },
      {
        "src": "../A1_Breast_Cancer_Diagnosis/figures/a1_roc_confusion.png",
        "caption": "Test ROC Curves & SVM Confusion Matrix (t=0.50)"
      },
      {
        "src": "../A1_Breast_Cancer_Diagnosis/figures/a1_threshold_study.png",
        "caption": "Threshold Study (Recall >= 0.95 at t=0.42)"
      }
    ],
    "qa": [
      {
        "q": "Which model is best, and why is accuracy alone misleading?",
        "a": "SVM (RBF) and Random Forest tie at 0.9630 F1 (0.9737 accuracy), with SVM leading 5-fold CV F1 (0.9674 \u00b1 0.0114). Because 62.7% of samples are benign, high accuracy masks missed malignancies (false negatives)."
      },
      {
        "q": "What does lowering the threshold do to FN and FP?",
        "a": "Lowering the threshold from 0.50 to 0.42 boosts malignant recall from 0.9286 to 0.9524 (FN drops to 2) while adding only 1 false positive (precision 1.0000 \u2192 0.9756)."
      },
      {
        "q": "Which features matter most, and does pruning |r|>0.90 help?",
        "a": "Top features are worst area (0.1504), worst concave points (0.1268), and worst radius (0.0939). Dropping 10 redundant features with |r|>0.90 kept accuracy at 0.9737 and nudged F1 from 0.9630 to 0.9639."
      }
    ],
    "results": {
      "task_id": "A1",
      "title": "Breast Cancer Diagnosis",
      "pool": "Pool A (Numerical)",
      "dataset": "Breast Cancer Wisconsin (Diagnostic)",
      "samples": 569,
      "features": 30,
      "train_size": 455,
      "test_size": 114,
      "malignant_count": 212,
      "benign_count": 357,
      "best_model": "SVM (RBF)",
      "test_metrics": [
        {
          "Model": "SVM (RBF)",
          "Accuracy": 0.9737,
          "Precision": 1.0,
          "Recall": 0.9286,
          "F1 (Malignant)": 0.963,
          "ROC-AUC": 0.9927,
          "CV_F1_mean": 0.9674,
          "CV_F1_std": 0.0114
        },
        {
          "Model": "Random Forest",
          "Accuracy": 0.9737,
          "Precision": 1.0,
          "Recall": 0.9286,
          "F1 (Malignant)": 0.963,
          "ROC-AUC": 0.9931,
          "CV_F1_mean": 0.9519,
          "CV_F1_std": 0.0207
        },
        {
          "Model": "Logistic Regression",
          "Accuracy": 0.9649,
          "Precision": 0.975,
          "Recall": 0.9286,
          "F1 (Malignant)": 0.9512,
          "ROC-AUC": 0.996,
          "CV_F1_mean": 0.964,
          "CV_F1_std": 0.0207
        },
        {
          "Model": "MLP Classifier",
          "Accuracy": 0.9211,
          "Precision": 0.9459,
          "Recall": 0.8333,
          "F1 (Malignant)": 0.8861,
          "ROC-AUC": 0.9884,
          "CV_F1_mean": 0.8687,
          "CV_F1_std": 0.1017
        }
      ],
      "tuning": [
        {
          "Model": "Logistic Regression",
          "Best Params": {
            "C": 1.0,
            "penalty": "l2"
          },
          "CV F1 (mean\u00b1sd)": "0.9640 \u00b1 0.0207",
          "CV Recall (mean\u00b1sd)": "0.9529 \u00b1 0.0399"
        },
        {
          "Model": "SVM (RBF)",
          "Best Params": {
            "C": 10.0,
            "gamma": "scale"
          },
          "CV F1 (mean\u00b1sd)": "0.9674 \u00b1 0.0114",
          "CV Recall (mean\u00b1sd)": "0.9647 \u00b1 0.0288"
        },
        {
          "Model": "Random Forest",
          "Best Params": {
            "max_depth": 8,
            "min_samples_leaf": 1,
            "n_estimators": 100
          },
          "CV F1 (mean\u00b1sd)": "0.9519 \u00b1 0.0207",
          "CV Recall (mean\u00b1sd)": "0.9412 \u00b1 0.0416"
        },
        {
          "Model": "MLP Classifier",
          "Best Params": {
            "alpha": 0.0001,
            "hidden_layer_sizes": [
              64
            ]
          },
          "CV F1 (mean\u00b1sd)": "0.8687 \u00b1 0.1017",
          "CV Recall (mean\u00b1sd)": "0.8235 \u00b1 0.1234"
        }
      ],
      "threshold_study": {
        "default_threshold": 0.5,
        "default_recall": 0.9286,
        "default_precision": 1.0,
        "tuned_threshold": 0.42,
        "tuned_recall": 0.9524,
        "tuned_precision": 0.9756,
        "fp_at_tuned": 1,
        "fn_at_tuned": 2
      },
      "top_features": [
        {
          "feature": "worst area",
          "abs_lr_coef": 0.9005,
          "lr_coef": 0.9005,
          "rf_importance": 0.1504
        },
        {
          "feature": "worst concave points",
          "abs_lr_coef": 0.704,
          "lr_coef": 0.704,
          "rf_importance": 0.1268
        },
        {
          "feature": "worst radius",
          "abs_lr_coef": 0.897,
          "lr_coef": 0.897,
          "rf_importance": 0.0939
        },
        {
          "feature": "worst perimeter",
          "abs_lr_coef": 0.7231,
          "lr_coef": 0.7231,
          "rf_importance": 0.0842
        },
        {
          "feature": "mean concave points",
          "abs_lr_coef": 0.9528,
          "lr_coef": 0.9528,
          "rf_importance": 0.0806
        },
        {
          "feature": "mean perimeter",
          "abs_lr_coef": 0.3532,
          "lr_coef": 0.3532,
          "rf_importance": 0.0773
        },
        {
          "feature": "mean radius",
          "abs_lr_coef": 0.3612,
          "lr_coef": 0.3612,
          "rf_importance": 0.0617
        },
        {
          "feature": "mean concavity",
          "abs_lr_coef": 0.7823,
          "lr_coef": 0.7823,
          "rf_importance": 0.0509
        }
      ],
      "ablation_corr_pruning": [
        {
          "Feature Set": "All Features (30)",
          "Accuracy": 0.9737,
          "Recall": 0.9286,
          "F1": 0.963,
          "ROC-AUC": 0.9927
        },
        {
          "Feature Set": "Pruned |r|<=0.90 (20)",
          "Accuracy": 0.9737,
          "Recall": 0.9524,
          "F1": 0.9639,
          "ROC-AUC": 0.9911
        }
      ]
    }
  },
  {
    "id": "A2",
    "folder": "A2_Concrete_Strength",
    "pool": "A",
    "poolName": "Pool A \u00b7 Numerical",
    "title": "Concrete Compressive Strength",
    "setting": "Supervised Regression",
    "status": "Executed",
    "notebook": "../A2_Concrete_Strength/A2_notebook.ipynb",
    "reportPdf": "../A2_Concrete_Strength/report/70XXXXXX_A2_Report.pdf",
    "figures": [
      {
        "src": "../A2_Concrete_Strength/figures/a2_eda_distributions.png",
        "caption": "Age Skew & Non-Linear Strength Relationships"
      },
      {
        "src": "../A2_Concrete_Strength/figures/a2_pred_residuals.png",
        "caption": "Predicted vs. Actual & Residuals (Gradient Boosting)"
      }
    ],
    "qa": [
      {
        "q": "Why does the linear baseline underperform?",
        "a": "Raw Linear Regression gets RMSE 9.797 MPa (R\u00b2=0.6275) because it assumes linear additivity, whereas hydration strength grows logarithmically with age and inversely with water/cement."
      },
      {
        "q": "Did engineered features help every model?",
        "a": "Yes\u2014adding water/cement and log(age) cut Linear Regression RMSE from 9.797 to 6.563 MPa, Poly+Ridge from 7.092 to 5.777, Random Forest from 5.575 to 5.275, and Gradient Boosting from 4.752 to 4.082 MPa (R\u00b2=0.9353)."
      },
      {
        "q": "Where are the largest errors, and what does feature importance show?",
        "a": "The 8\u201328 day curing window has the highest MAE (3.097 MPa vs. 2.281 MPa after 28 days). Top GB importances are water_cement_ratio (0.329), age (0.210), and log_age (0.171)."
      }
    ],
    "results": {
      "task_id": "A2",
      "title": "Concrete Compressive Strength",
      "pool": "Pool A (Numerical)",
      "dataset": "UCI Concrete Compressive Strength",
      "samples": 1030,
      "features_base": 8,
      "features_engineered": 10,
      "target_min": 2.33,
      "target_max": 82.6,
      "target_mean": 35.82,
      "target_std": 16.71,
      "train_size": 824,
      "test_size": 206,
      "best_model": "Gradient Boosting",
      "test_metrics": [
        {
          "Feature Set": "Base (8)",
          "Model": "Linear Regression",
          "MAE": 7.745,
          "RMSE": 9.797,
          "R2": 0.6275,
          "CV_RMSE_mean": 10.628,
          "CV_RMSE_std": 0.477
        },
        {
          "Feature Set": "Base (8)",
          "Model": "Poly + Ridge",
          "MAE": 4.929,
          "RMSE": 7.092,
          "R2": 0.8048,
          "CV_RMSE_mean": 6.221,
          "CV_RMSE_std": 0.514
        },
        {
          "Feature Set": "Base (8)",
          "Model": "Random Forest",
          "MAE": 3.807,
          "RMSE": 5.575,
          "R2": 0.8794,
          "CV_RMSE_mean": 5.304,
          "CV_RMSE_std": 0.407
        },
        {
          "Feature Set": "Base (8)",
          "Model": "Gradient Boosting",
          "MAE": 3.293,
          "RMSE": 4.752,
          "R2": 0.9124,
          "CV_RMSE_mean": 4.958,
          "CV_RMSE_std": 0.49
        },
        {
          "Feature Set": "Base (8)",
          "Model": "MLP Regressor",
          "MAE": 4.134,
          "RMSE": 5.684,
          "R2": 0.8746,
          "CV_RMSE_mean": 5.661,
          "CV_RMSE_std": 0.711
        },
        {
          "Feature Set": "Engineered (10)",
          "Model": "Linear Regression",
          "MAE": 5.295,
          "RMSE": 6.563,
          "R2": 0.8329,
          "CV_RMSE_mean": 7.06,
          "CV_RMSE_std": 0.528
        },
        {
          "Feature Set": "Engineered (10)",
          "Model": "Poly + Ridge",
          "MAE": 4.074,
          "RMSE": 5.777,
          "R2": 0.8705,
          "CV_RMSE_mean": 4.861,
          "CV_RMSE_std": 0.518
        },
        {
          "Feature Set": "Engineered (10)",
          "Model": "Random Forest",
          "MAE": 3.664,
          "RMSE": 5.275,
          "R2": 0.892,
          "CV_RMSE_mean": 5.283,
          "CV_RMSE_std": 0.29
        },
        {
          "Feature Set": "Engineered (10)",
          "Model": "Gradient Boosting",
          "MAE": 2.736,
          "RMSE": 4.082,
          "R2": 0.9353,
          "CV_RMSE_mean": 4.777,
          "CV_RMSE_std": 0.42
        },
        {
          "Feature Set": "Engineered (10)",
          "Model": "MLP Regressor",
          "MAE": 3.794,
          "RMSE": 5.245,
          "R2": 0.8932,
          "CV_RMSE_mean": 5.214,
          "CV_RMSE_std": 0.383
        }
      ],
      "tuning": [
        {
          "Model": "Linear Regression",
          "Selected": {
            "default": true
          },
          "CV RMSE": "7.060 \u00b1 0.528"
        },
        {
          "Model": "Poly + Ridge",
          "Selected": {
            "poly_degree": 3,
            "alpha": 10.0
          },
          "CV RMSE": "4.861 \u00b1 0.518"
        },
        {
          "Model": "Random Forest",
          "Selected": {
            "max_depth": null,
            "n_estimators": 150
          },
          "CV RMSE": "5.283 \u00b1 0.290"
        },
        {
          "Model": "Gradient Boosting",
          "Selected": {
            "learning_rate": 0.1,
            "max_depth": 4,
            "n_estimators": 300
          },
          "CV RMSE": "4.777 \u00b1 0.420"
        },
        {
          "Model": "MLP Regressor",
          "Selected": {
            "alpha": 0.1,
            "hidden_layer_sizes": [
              128,
              64
            ]
          },
          "CV RMSE": "5.214 \u00b1 0.383"
        }
      ],
      "feature_importance": [
        {
          "feature": "water_cement_ratio",
          "importance": 0.329
        },
        {
          "feature": "age",
          "importance": 0.2095
        },
        {
          "feature": "log_age",
          "importance": 0.1707
        },
        {
          "feature": "slag",
          "importance": 0.0875
        },
        {
          "feature": "superplasticizer",
          "importance": 0.0554
        },
        {
          "feature": "cement",
          "importance": 0.0415
        },
        {
          "feature": "water",
          "importance": 0.0373
        },
        {
          "feature": "fine_agg",
          "importance": 0.0366
        },
        {
          "feature": "coarse_agg",
          "importance": 0.0206
        },
        {
          "feature": "fly_ash",
          "importance": 0.0119
        }
      ],
      "age_error_breakdown": [
        {
          "age_group": "<=7 days",
          "count": 56,
          "mean": 2.627,
          "max": 10.111
        },
        {
          "age_group": "8-28 days",
          "count": 91,
          "mean": 3.097,
          "max": 19.065
        },
        {
          "age_group": ">28 days",
          "count": 59,
          "mean": 2.281,
          "max": 12.178
        }
      ]
    }
  },
  {
    "id": "A3",
    "folder": "A3_Dry_Bean_Varieties",
    "pool": "A",
    "poolName": "Pool A \u00b7 Numerical",
    "title": "Dry Bean Variety Recognition",
    "setting": "7-Class Imbalanced Classification",
    "status": "Executed",
    "notebook": "../A3_Dry_Bean_Varieties/A3_notebook.ipynb",
    "reportPdf": "../A3_Dry_Bean_Varieties/report/70XXXXXX_A3_Report.pdf",
    "figures": [
      {
        "src": "../A3_Dry_Bean_Varieties/figures/a3_eda_pca.png",
        "caption": "7-Class Counts & 2-D PCA Projection"
      },
      {
        "src": "../A3_Dry_Bean_Varieties/figures/a3_top5_boxplots.png",
        "caption": "Top-5 Discriminative Features per Variety"
      },
      {
        "src": "../A3_Dry_Bean_Varieties/figures/a3_cm_pca_curve.png",
        "caption": "7x7 Confusion Matrix & Macro-F1 vs. PCA Components"
      }
    ],
    "qa": [
      {
        "q": "Which varieties are most confused, and why?",
        "a": "Sira (F1 0.8763) and Dermason (F1 0.9221) overlap heavily in compactness and area, whereas Bombay (F1 1.0000) is cleanly separated by size."
      },
      {
        "q": "Does class weighting improve Macro-F1?",
        "a": "In Logistic Regression, class_weight='balanced' reduced accuracy (0.9182 \u2192 0.9123) and slightly lowered Macro-F1 (0.9304 \u2192 0.9275) by over-predicting smaller adjacent classes."
      },
      {
        "q": "How many PCA components keep ~98% of best Macro-F1?",
        "a": "k=8 components achieve 0.9368 Macro-F1, matching 100% of the 16-feature RBF-SVM performance."
      }
    ],
    "results": {
      "task_id": "A3",
      "title": "Dry Bean Variety Recognition",
      "pool": "Pool A (Numerical)",
      "dataset": "UCI Dry Bean Dataset",
      "samples": 13611,
      "features": 16,
      "classes": [
        "BARBUNYA",
        "BOMBAY",
        "CALI",
        "DERMASON",
        "HOROZ",
        "SEKER",
        "SIRA"
      ],
      "class_counts": {
        "DERMASON": 3546,
        "SIRA": 2636,
        "SEKER": 2027,
        "HOROZ": 1928,
        "CALI": 1630,
        "BARBUNYA": 1322,
        "BOMBAY": 522
      },
      "train_size": 9527,
      "val_size": 2042,
      "test_size": 2042,
      "best_model": "SVM (RBF)",
      "test_metrics": [
        {
          "Model": "SVM (RBF)",
          "Val Macro-F1": 0.9418,
          "Accuracy": 0.9265,
          "Macro-F1": 0.9368,
          "Weighted-F1": 0.9265
        },
        {
          "Model": "MLP Classifier",
          "Val Macro-F1": 0.9397,
          "Accuracy": 0.9212,
          "Macro-F1": 0.9324,
          "Weighted-F1": 0.9211
        },
        {
          "Model": "Random Forest",
          "Val Macro-F1": 0.9338,
          "Accuracy": 0.9202,
          "Macro-F1": 0.9318,
          "Weighted-F1": 0.9201
        },
        {
          "Model": "LogReg (unweighted)",
          "Val Macro-F1": 0.9382,
          "Accuracy": 0.9182,
          "Macro-F1": 0.9304,
          "Weighted-F1": 0.9184
        },
        {
          "Model": "LogReg (balanced)",
          "Val Macro-F1": 0.9354,
          "Accuracy": 0.9123,
          "Macro-F1": 0.9275,
          "Weighted-F1": 0.9127
        }
      ],
      "tuning": [
        {
          "Model": "LogReg (unweighted)",
          "Selected": "{'C': 10.0, 'class_weight': None}",
          "Val Macro-F1": 0.9382
        },
        {
          "Model": "LogReg (balanced)",
          "Selected": "{'C': 10.0, 'class_weight': 'balanced'}",
          "Val Macro-F1": 0.9354
        },
        {
          "Model": "SVM (RBF)",
          "Selected": "{'C': 30.0, 'gamma': 'scale'}",
          "Val Macro-F1": 0.9418
        },
        {
          "Model": "Random Forest",
          "Selected": "{'n_estimators': 200, 'max_depth': None}",
          "Val Macro-F1": 0.9338
        },
        {
          "Model": "MLP Classifier",
          "Selected": "{'hidden': (64, 32), 'alpha': 0.001}",
          "Val Macro-F1": 0.9397
        }
      ],
      "per_class_report": {
        "BARBUNYA": {
          "precision": 0.9275,
          "recall": 0.8995,
          "f1-score": 0.9133,
          "support": 199.0
        },
        "BOMBAY": {
          "precision": 1.0,
          "recall": 1.0,
          "f1-score": 1.0,
          "support": 78.0
        },
        "CALI": {
          "precision": 0.9312,
          "recall": 0.9388,
          "f1-score": 0.935,
          "support": 245.0
        },
        "DERMASON": {
          "precision": 0.9212,
          "recall": 0.9229,
          "f1-score": 0.9221,
          "support": 532.0
        },
        "HOROZ": {
          "precision": 0.9555,
          "recall": 0.9654,
          "f1-score": 0.9604,
          "support": 289.0
        },
        "SEKER": {
          "precision": 0.9536,
          "recall": 0.9474,
          "f1-score": 0.9505,
          "support": 304.0
        },
        "SIRA": {
          "precision": 0.8741,
          "recall": 0.8785,
          "f1-score": 0.8763,
          "support": 395.0
        }
      },
      "pca_ablation": [
        {
          "k": 2,
          "Macro-F1": 0.8749
        },
        {
          "k": 4,
          "Macro-F1": 0.9024
        },
        {
          "k": 8,
          "Macro-F1": 0.9368
        },
        {
          "k": 16,
          "Macro-F1": 0.9368
        }
      ]
    }
  },
  {
    "id": "B1",
    "folder": "B1_Fake_Job_Postings",
    "pool": "B",
    "poolName": "Pool B \u00b7 Mixed Text",
    "title": "Fraudulent Job Postings",
    "setting": "Imbalanced Binary Classification",
    "status": "Executed",
    "notebook": "../B1_Fake_Job_Postings/B1_notebook.ipynb",
    "reportPdf": "../B1_Fake_Job_Postings/report/70XXXXXX_B1_Report.pdf",
    "figures": [
      {
        "src": "../B1_Fake_Job_Postings/figures/b1_eda_fraud.png",
        "caption": "Missingness %, Logo Fraud Rate & Word Counts"
      },
      {
        "src": "../B1_Fake_Job_Postings/figures/b1_pr_confusion.png",
        "caption": "Precision\u2013Recall Curves & Linear SVM Confusion Matrix"
      }
    ],
    "qa": [
      {
        "q": "Why is accuracy misleading here?",
        "a": "Only 4.84% of postings are fraudulent, so a trivial 'always real' model gets 95.15% accuracy while missing 100% of scams."
      },
      {
        "q": "Does combining text and structured features beat either alone?",
        "a": "Yes: Structured-only gets 0.4129 F1 (0.3794 PR-AUC), Text-only gets 0.8071 F1 (0.9152 PR-AUC), and Combined jumps to 0.8745 F1 (0.9349 PR-AUC)."
      },
      {
        "q": "What drives fraud predictions and false positives?",
        "a": "Top fraud tokens include 'link', 'earn', 'money', and 'data entry', plus missing company profiles. Legitimate clerical/hourly ads lacking a logo triggered the top false positives."
      }
    ],
    "results": {
      "task_id": "B1",
      "title": "Fraudulent Job Posting Detection",
      "pool": "Pool B (Mixed Numerical + Text)",
      "dataset": "EMSCAD Fake Job Postings",
      "samples": 17880,
      "fraud_count": 866,
      "fraud_pct": 4.84,
      "always_real_accuracy": 0.9515,
      "train_size": 12516,
      "val_size": 2682,
      "test_size": 2682,
      "best_model": "Linear SVM (Calibrated)",
      "test_metrics": [
        {
          "Model": "Logistic Regression",
          "Val Threshold": 0.77,
          "Accuracy": 0.9877,
          "Precision": 0.945,
          "Recall": 0.7923,
          "F1 (Fraud)": 0.8619,
          "PR-AUC": 0.9156,
          "ROC-AUC": 0.9893
        },
        {
          "Model": "Linear SVM (Calibrated)",
          "Val Threshold": 0.38,
          "Accuracy": 0.9884,
          "Precision": 0.9231,
          "Recall": 0.8308,
          "F1 (Fraud)": 0.8745,
          "PR-AUC": 0.9349,
          "ROC-AUC": 0.9895
        },
        {
          "Model": "Complement Naive Bayes",
          "Val Threshold": 0.77,
          "Accuracy": 0.9676,
          "Precision": 0.6693,
          "Recall": 0.6538,
          "F1 (Fraud)": 0.6615,
          "PR-AUC": 0.7546,
          "ROC-AUC": 0.9678
        },
        {
          "Model": "Random Forest",
          "Val Threshold": 0.56,
          "Accuracy": 0.9743,
          "Precision": 0.8675,
          "Recall": 0.5538,
          "F1 (Fraud)": 0.6761,
          "PR-AUC": 0.7982,
          "ROC-AUC": 0.9798
        }
      ],
      "ablation": [
        {
          "Feature Set": "Structured Only",
          "Threshold": 0.15,
          "Precision": 0.3169,
          "Recall": 0.5923,
          "F1 (Fraud)": 0.4129,
          "PR-AUC": 0.3794,
          "ROC-AUC": 0.91
        },
        {
          "Feature Set": "Text Only",
          "Threshold": 0.21,
          "Precision": 0.7533,
          "Recall": 0.8692,
          "F1 (Fraud)": 0.8071,
          "PR-AUC": 0.9152,
          "ROC-AUC": 0.9862
        },
        {
          "Feature Set": "Combined",
          "Threshold": 0.38,
          "Precision": 0.9231,
          "Recall": 0.8308,
          "F1 (Fraud)": 0.8745,
          "PR-AUC": 0.9349,
          "ROC-AUC": 0.9895
        }
      ],
      "top_fraud_features": [
        {
          "feature": "txt__link",
          "coef": 3.4098
        },
        {
          "feature": "txt__accion",
          "coef": 3.1651
        },
        {
          "feature": "txt__aptitude staffing",
          "coef": 3.0934
        },
        {
          "feature": "txt__earn",
          "coef": 2.8341
        },
        {
          "feature": "txt__money",
          "coef": 2.8271
        },
        {
          "feature": "txt__data entry",
          "coef": 2.5777
        },
        {
          "feature": "txt__aptitude",
          "coef": 2.5409
        },
        {
          "feature": "txt__hotel",
          "coef": 2.4661
        },
        {
          "feature": "txt__bottom line",
          "coef": 2.4238
        },
        {
          "feature": "txt__his",
          "coef": 2.3844
        },
        {
          "feature": "txt__leveraging your",
          "coef": 2.3715
        },
        {
          "feature": "txt__out of",
          "coef": 2.3418
        }
      ],
      "false_positive_examples": [
        {
          "prob": 0.917,
          "has_logo": 0,
          "miss_profile": 1,
          "snippet": "Accounting Clerk $15/hr The Accounting Clerk will work in a team environment providing general clerical, accounting and office support. Primary duties will include but are not limi"
        },
        {
          "prob": 0.687,
          "has_logo": 0,
          "miss_profile": 1,
          "snippet": "Order Entry Ninja Full-time and Part-time Normal 0 false false false EN-US X-NONE X-NONE /* Style Definitions */ #URL_22932ad710cc8bab5012d10e1dc768a71064c391fef21e0fceddb0e7a66f97"
        },
        {
          "prob": 0.56,
          "has_logo": 0,
          "miss_profile": 1,
          "snippet": "Sr Customer Care Executive US Outbound processfixed shift - 6.00 pm 3.00 pmfixed sat &amp; sun off min 15 months of international voice experiencegood communication skills Variable"
        }
      ]
    }
  },
  {
    "id": "B2",
    "folder": "B2_Wine_Review_Scores",
    "pool": "B",
    "poolName": "Pool B \u00b7 Mixed Text",
    "title": "Wine Critic Score Prediction",
    "setting": "Supervised Regression (Mixed Text)",
    "status": "Executed",
    "notebook": "../B2_Wine_Review_Scores/B2_notebook.ipynb",
    "reportPdf": "../B2_Wine_Review_Scores/report/70XXXXXX_B2_Report.pdf",
    "figures": [
      {
        "src": "../B2_Wine_Review_Scores/figures/b2_eda_wine.png",
        "caption": "Points Distribution, log(Price) & Top Varieties"
      },
      {
        "src": "../B2_Wine_Review_Scores/figures/b2_residuals_bands.png",
        "caption": "Ridge Residuals & MAE per Points Band"
      }
    ],
    "qa": [
      {
        "q": "How much does the tasting note add beyond price and origin?",
        "a": "Metadata alone gets R\u00b2=0.5590 (MAE 1.668); adding TF-IDF tasting notes boosts Ridge to R\u00b2=0.7820 (MAE 1.161, RMSE 1.477)."
      },
      {
        "q": "Which words push scores up or down?",
        "a": "Positive: delicious (+5.97), beautiful (+5.80), complex (+5.72), gorgeous (+5.53). Negative: lacks (-5.46), vegetal (-4.85), simple (-4.55), sour (-4.48)."
      },
      {
        "q": "Why are extremes (80\u201384 and 95+) predicted worst, and why deduplicate?",
        "a": "MSE shrinks predictions toward the mean (88.7), yielding MAE 1.507 (80\u201384) and 1.818 (95\u2013100) vs. 1.022 (85\u201389). Deduplication removed 6,209 repeated reviews that would leak test targets into training."
      }
    ],
    "results": {
      "task_id": "B2",
      "title": "Wine Critic Score Prediction",
      "pool": "Pool B (Mixed Numerical + Text)",
      "dataset": "WineEnthusiast Reviews (GroNLP mirror)",
      "raw_samples": 80458,
      "dedup_samples": 74249,
      "duplicates_removed": 6209,
      "target_min": 80,
      "target_max": 100,
      "target_mean": 88.7,
      "target_std": 3.14,
      "corr_log_price": 0.6118,
      "train_size": 59399,
      "val_size": 7425,
      "test_size": 7425,
      "best_model": "Ridge (alpha=3.0)",
      "test_metrics": [
        {
          "Model": "Ridge (alpha=3.0)",
          "MAE": 1.161,
          "RMSE": 1.4772,
          "R2": 0.782
        },
        {
          "Model": "SGDRegressor (alpha=1e-05)",
          "MAE": 1.2445,
          "RMSE": 1.5757,
          "R2": 0.7519
        },
        {
          "Model": "HistGB (Meta + SVD-100)",
          "MAE": 1.2959,
          "RMSE": 1.6502,
          "R2": 0.7279
        },
        {
          "Model": "Mean Baseline",
          "MAE": 2.5993,
          "RMSE": 3.1639,
          "R2": -0.0001
        }
      ],
      "ablation": [
        {
          "Feature Set": "Metadata Only",
          "MAE": 1.668,
          "RMSE": 2.101,
          "R2": 0.559
        },
        {
          "Feature Set": "Text Only",
          "MAE": 1.3393,
          "RMSE": 1.703,
          "R2": 0.7102
        },
        {
          "Feature Set": "Combined",
          "MAE": 1.161,
          "RMSE": 1.4772,
          "R2": 0.782
        }
      ],
      "band_mae": [
        {
          "band": "80-84",
          "count": 725,
          "mean": 1.507
        },
        {
          "band": "85-89",
          "count": 3635,
          "mean": 1.022
        },
        {
          "band": "90-94",
          "count": 2878,
          "mean": 1.207
        },
        {
          "band": "95-100",
          "count": 187,
          "mean": 1.818
        }
      ],
      "top_positive_words": [
        {
          "word": "delicious",
          "coef": 5.974
        },
        {
          "word": "beautiful",
          "coef": 5.803
        },
        {
          "word": "complex",
          "coef": 5.722
        },
        {
          "word": "gorgeous",
          "coef": 5.525
        },
        {
          "word": "beautifully",
          "coef": 4.585
        },
        {
          "word": "impressive",
          "coef": 4.458
        },
        {
          "word": "rich",
          "coef": 4.282
        },
        {
          "word": "wonderful",
          "coef": 3.925
        },
        {
          "word": "superb",
          "coef": 3.692
        },
        {
          "word": "great",
          "coef": 3.669
        }
      ],
      "top_negative_words": [
        {
          "word": "lacks",
          "coef": -5.457
        },
        {
          "word": "vegetal",
          "coef": -4.847
        },
        {
          "word": "simple",
          "coef": -4.546
        },
        {
          "word": "sour",
          "coef": -4.48
        },
        {
          "word": "thin",
          "coef": -4.388
        },
        {
          "word": "flat",
          "coef": -3.947
        },
        {
          "word": "sugary",
          "coef": -3.908
        },
        {
          "word": "bitter",
          "coef": -3.892
        },
        {
          "word": "watery",
          "coef": -3.786
        },
        {
          "word": "overripe",
          "coef": -3.748
        }
      ]
    }
  },
  {
    "id": "B3",
    "folder": "B3_Clothing_Review_Ratings",
    "pool": "B",
    "poolName": "Pool B \u00b7 Mixed Text",
    "title": "Clothing Review Star Ratings",
    "setting": "5-Class Ordinal Classification",
    "status": "Executed",
    "notebook": "../B3_Clothing_Review_Ratings/B3_notebook.ipynb",
    "reportPdf": "../B3_Clothing_Review_Ratings/report/70XXXXXX_B3_Report.pdf",
    "figures": [
      {
        "src": "../B3_Clothing_Review_Ratings/figures/b3_eda_clothing.png",
        "caption": "Star Rating Skew, Review Length & Age Distribution"
      },
      {
        "src": "../B3_Clothing_Review_Ratings/figures/b3_confusion_matrices.png",
        "caption": "5-Star vs. 3-Class Reframed Confusion Matrices"
      }
    ],
    "qa": [
      {
        "q": "Which ratings are most confused, and why?",
        "a": "Adjacent 4-vs-5 and 2-vs-3 ratings show heavy overlap due to subjective rating thresholds (e.g., praising a dress in petite but giving 4 stars)."
      },
      {
        "q": "Do structured features add beyond text?",
        "a": "No\u2014Structured-only gets 0.1860 Macro-F1 while Text-only gets 0.4790 vs. 0.4679 combined; age and department carry minimal star-rating signal."
      },
      {
        "q": "Is 3-class framing more useful for a business?",
        "a": "Yes: Negative (1\u20132), Neutral (3), Positive (4\u20135) boosts accuracy from 0.6294 to 0.8081 and Macro-F1 from 0.4679 to 0.6371."
      }
    ],
    "results": {
      "task_id": "B3",
      "title": "Clothing Review Star Ratings",
      "pool": "Pool B (Mixed Numerical + Text)",
      "dataset": "Women's E-Commerce Clothing Reviews",
      "samples": 22641,
      "rating_counts": {
        "1": 821,
        "2": 1549,
        "3": 2823,
        "4": 4908,
        "5": 12540
      },
      "train_size": 15848,
      "val_size": 3396,
      "test_size": 3397,
      "best_model": "LogReg (balanced)",
      "test_metrics": [
        {
          "Model": "LogReg (unweighted)",
          "Val Macro-F1": 0.391,
          "Accuracy": 0.6529,
          "Macro-F1": 0.3874,
          "Weighted-F1": 0.6128,
          "Ordinal MAE": 0.4595
        },
        {
          "Model": "LogReg (balanced)",
          "Val Macro-F1": 0.4454,
          "Accuracy": 0.6294,
          "Macro-F1": 0.4679,
          "Weighted-F1": 0.6378,
          "Ordinal MAE": 0.4698
        },
        {
          "Model": "LinearSVC (unweighted)",
          "Val Macro-F1": 0.4022,
          "Accuracy": 0.6488,
          "Macro-F1": 0.3967,
          "Weighted-F1": 0.6119,
          "Ordinal MAE": 0.4592
        },
        {
          "Model": "LinearSVC (balanced)",
          "Val Macro-F1": 0.4498,
          "Accuracy": 0.6473,
          "Macro-F1": 0.4575,
          "Weighted-F1": 0.6367,
          "Ordinal MAE": 0.4486
        },
        {
          "Model": "Random Forest (balanced)",
          "Val Macro-F1": 0.3476,
          "Accuracy": 0.612,
          "Macro-F1": 0.3477,
          "Weighted-F1": 0.5564,
          "Ordinal MAE": 0.5611
        }
      ],
      "ablation": [
        {
          "Feature Set": "Structured Only",
          "Accuracy": 0.2417,
          "Macro-F1": 0.186,
          "Weighted-F1": 0.2886,
          "Ordinal MAE": 1.6721
        },
        {
          "Feature Set": "Text Only",
          "Accuracy": 0.635,
          "Macro-F1": 0.479,
          "Weighted-F1": 0.6429,
          "Ordinal MAE": 0.4607
        },
        {
          "Feature Set": "Combined",
          "Accuracy": 0.6294,
          "Macro-F1": 0.4679,
          "Weighted-F1": 0.6378,
          "Ordinal MAE": 0.4698
        }
      ],
      "three_class_metrics": {
        "Accuracy": 0.8081,
        "Macro-F1": 0.6371,
        "Weighted-F1": 0.8201
      },
      "per_class_recall": {
        "1": 0.3577,
        "2": 0.3534,
        "3": 0.4151,
        "4": 0.4803,
        "5": 0.7879
      },
      "misclassified_examples": [
        {
          "true": 2,
          "pred": 3,
          "dept": "Tops",
          "snippet": "I really wanted to love this shirt. the snowflake and stripe design is really cute, and the fabric is of nice quality. it's a very loose fit, which i would've been willing to work "
        },
        {
          "true": 5,
          "pred": 3,
          "dept": "Tops",
          "snippet": "I actually like my shirt more than the other reviewers it seems. i am little (5'1\" and 103) and i don't think it's too boxy at all. i like the way it hangs. and i'll say i like it "
        },
        {
          "true": 4,
          "pred": 5,
          "dept": "Dresses",
          "snippet": "Loved this dress and was even happier to learn i could order it in petite!!"
        }
      ]
    }
  },
  {
    "id": "C1",
    "folder": "C1_English_Urdu_Translation",
    "pool": "C",
    "poolName": "Pool C \u00b7 Seq2Seq",
    "title": "English\u2192Urdu Machine Translation",
    "setting": "Sequence-to-Sequence (Text \u2192 Text)",
    "status": "EDA Executed \u00b7 GPU Ready",
    "notebook": "../C1_English_Urdu_Translation/C1_notebook.ipynb",
    "reportPdf": "../C1_English_Urdu_Translation/report/70XXXXXX_C1_Report.pdf",
    "figures": [
      {
        "src": "../C1_English_Urdu_Translation/figures/c1_eda_lengths.png",
        "caption": "OPUS-100 Filtering Funnel & Sentence Lengths (Executed)"
      }
    ],
    "qa": [
      {
        "q": "What did local corpus cleaning and OOV auditing reveal?",
        "a": "Filtering removed 42.8% of raw pairs (753,913 \u2192 431,215 clean; 80k subset sampled). A capped 8k word vocabulary leaves 14.04% English and 8.33% Urdu OOV tokens, justifying SentencePiece/BPE."
      },
      {
        "q": "Why is GPU execution separated for Model 1 & Model 2?",
        "a": "This host has 7.9 GB RAM and no CUDA GPU; PyTorch Bi-GRU+Bahdanau and MarianMT evaluation cells run directly on Google Colab T4 GPU."
      }
    ],
    "results": {
      "task_id": "C1",
      "title": "English-to-Urdu Neural Machine Translation",
      "pool": "Pool C (Sequence-to-Sequence)",
      "dataset": "OPUS-100 (en-ur)",
      "train_filter_counts": {
        "Raw pairs": 753913,
        "After removing empty": 753913,
        "After deduplication": 724408,
        "After Urdu-script check": 722898,
        "After length<=30 & ratio<=3": 431215
      },
      "train_subset_size": 80000,
      "val_clean_size": 1331,
      "test_clean_size": 1334,
      "stats": {
        "en_mean_len": 13.88,
        "en_median_len": 13.0,
        "ur_mean_len": 16.04,
        "ur_median_len": 15.0,
        "en_full_vocab": 38030,
        "ur_full_vocab": 22642,
        "en_oov_at_8k": 14.04,
        "ur_oov_at_8k": 8.33
      },
      "gpu_training_status": "Pending Colab/Kaggle T4 GPU execution (PyTorch not installed on local CPU host)"
    }
  },
  {
    "id": "C2",
    "folder": "C2_News_Summarisation",
    "pool": "C",
    "poolName": "Pool C \u00b7 Seq2Seq",
    "title": "Abstractive News Summarisation",
    "setting": "Sequence-to-Sequence (XSum)",
    "status": "Baseline Executed \u00b7 GPU Ready",
    "notebook": "../C2_News_Summarisation/C2_notebook.ipynb",
    "reportPdf": "../C2_News_Summarisation/report/70XXXXXX_C2_Report.pdf",
    "figures": [
      {
        "src": "../C2_News_Summarisation/figures/c2_eda_xsum.png",
        "caption": "XSum Article/Summary Lengths & 82.92% Novel Bigrams"
      }
    ],
    "qa": [
      {
        "q": "Why does Lead-1 score poorly on XSum?",
        "a": "Executed analysis on 1,000 test articles shows 82.92% of summary bigrams never appear in the article, limiting Lead-1 to ROUGE-1 16.06, ROUGE-2 1.61, and ROUGE-L 12.01."
      },
      {
        "q": "What does 400-token truncation cost?",
        "a": "With 95th-percentile articles reaching 931.9 words, truncating at 400 tokens discards late-article details; t5-small fine-tuning cells are ready for Colab T4 GPU."
      }
    ],
    "results": {
      "task_id": "C2",
      "title": "Abstractive News Summarisation (XSum)",
      "pool": "Pool C (Sequence-to-Sequence)",
      "dataset": "EdinburghNLP/xsum",
      "val_sample": 1000,
      "test_sample": 1000,
      "stats": {
        "article_mean_len": 388.2,
        "article_median_len": 298.0,
        "article_p95_len": 931.9,
        "summary_mean_len": 21.6,
        "summary_median_len": 21.0,
        "summary_p95_len": 30.0,
        "compression_ratio": 0.0969,
        "novel_bigram_pct": 82.92
      },
      "lead1_baseline": {
        "Model": "Lead-1 Baseline",
        "ROUGE-1": 16.06,
        "ROUGE-2": 1.61,
        "ROUGE-L": 12.01,
        "Avg Length": 22.0
      },
      "gpu_training_status": "Lead-1 baseline & EDA executed locally; Model 1 (BiGRU+Attn) & Model 2 (t5-small) ready for Colab/Kaggle GPU"
    }
  },
  {
    "id": "C3",
    "folder": "C3_Image_Captioning",
    "pool": "C",
    "poolName": "Pool C \u00b7 Seq2Seq",
    "title": "Image Captioning (CNN + LSTM)",
    "setting": "Sequence-to-Sequence (Image \u2192 Text)",
    "status": "EDA Executed \u00b7 GPU Ready",
    "notebook": "../C3_Image_Captioning/C3_notebook.ipynb",
    "reportPdf": "../C3_Image_Captioning/report/70XXXXXX_C3_Report.pdf",
    "figures": [
      {
        "src": "../C3_Image_Captioning/figures/c3_eda_captions.png",
        "caption": "Flickr8k Caption Length & Top Word Frequencies (Executed)"
      }
    ],
    "qa": [
      {
        "q": "Why do captioners produce safe, repetitive phrases?",
        "a": "Executed Flickr8k vocabulary analysis (6,000/1,000/1,000 zero-overlap image split) shows 7,590 raw words condense to 2,531 at min_freq=5, heavily skewed toward 'a', 'in', 'the', 'dog', and 'man'."
      },
      {
        "q": "How is CNN training configured?",
        "a": "Frozen ResNet-50 / EfficientNet-B0 feature extraction and Merge/Attention LSTM cells with greedy vs. beam (k=3,5) decoding are ready for Kaggle/Colab GPU."
      }
    ],
    "results": {
      "task_id": "C3",
      "title": "Image Captioning (CNN + LSTM)",
      "pool": "Pool C (Sequence-to-Sequence)",
      "dataset": "Flickr8k",
      "stats": {
        "images_total": 8000,
        "captions_total": 40000,
        "train_images": 6000,
        "val_images": 1000,
        "test_images": 1000,
        "caption_mean_len": 10.8,
        "caption_median_len": 10.0,
        "caption_max_len": 35,
        "vocab_before_threshold": 7590,
        "vocab_after_min_freq_5": 2531,
        "top_10_words": [
          [
            "a",
            46781
          ],
          [
            "in",
            14085
          ],
          [
            "the",
            13509
          ],
          [
            "on",
            8006
          ],
          [
            "is",
            6907
          ],
          [
            "and",
            6672
          ],
          [
            "dog",
            6159
          ],
          [
            "with",
            5763
          ],
          [
            "man",
            5374
          ],
          [
            "of",
            4967
          ]
        ]
      },
      "gpu_training_status": "Caption EDA & vocab statistics executed locally; CNN feature extraction & LSTM Merge/Attention models ready for Kaggle/Colab GPU"
    }
  }
];
