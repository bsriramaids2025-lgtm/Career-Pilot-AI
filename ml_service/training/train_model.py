"""
CareerPilot AI - ML Training Pipeline & Model Comparison (Phase 3)
"""

import math
import random
import json
import os
import sys
from datetime import datetime
from typing import List, Dict, Tuple, Any

sys.path.insert(0, os.getcwd())

from ml_service.preprocessing.features import FeaturePipeline, ENGINEERED_FEATURE_NAMES, RAW_FEATURE_NAMES

RANDOM_SEED = 42

def set_seed(seed: int = RANDOM_SEED):
    random.seed(seed)

# ----------------------------------------------------
# 1. SYNTHETIC DATASET GENERATOR
# ----------------------------------------------------
def generate_synthetic_dataset(num_samples: int = 1000) -> List[Dict[str, Any]]:
    """
    Generates a realistic student dataset for career placement readiness classification.
    Target variable `placed` (1 = High Placement Readiness, 0 = Low Placement Readiness).
    """
    set_seed(RANDOM_SEED)
    dataset = []

    for i in range(num_samples):
        cgpa = round(random.uniform(5.5, 9.8), 2)
        dsa_level = round(random.uniform(2.0, 10.0), 1)
        system_design_level = round(random.uniform(1.0, 9.5), 1)
        project_count = random.randint(0, 6)
        internship_months = random.choice([0, 0, 3, 6, 12])
        communication = round(random.uniform(3.0, 10.0), 1)
        aptitude = round(random.uniform(3.0, 10.0), 1)
        target_role_match = round(random.uniform(40.0, 98.0), 1)

        # True latent logit formula for generating placement ground truth
        logit = (
            (cgpa - 7.5) * 0.80 +
            (dsa_level - 5.5) * 0.60 +
            (system_design_level - 5.0) * 0.35 +
            (project_count - 2) * 0.35 +
            (internship_months - 3) * 0.15 +
            (communication - 6.5) * 0.40 +
            (aptitude - 6.5) * 0.40 +
            (target_role_match - 70) * 0.03 +
            random.gauss(0, 0.4) # controlled noise
        )

        prob = 1.0 / (1.0 + math.exp(-logit))
        placed = 1 if prob >= 0.50 else 0

        dataset.append({
            "cgpa": cgpa,
            "dsa_level": dsa_level,
            "system_design_level": system_design_level,
            "project_count": project_count,
            "internship_months": internship_months,
            "communication": communication,
            "aptitude": aptitude,
            "target_role_match": target_role_match,
            "placed": placed,
            "prob_true": round(prob, 4)
        })

    return dataset

# ----------------------------------------------------
# 2. METRICS EVALUATION ENGINE
# ----------------------------------------------------
def calculate_metrics(y_true: List[int], y_pred_probs: List[float], threshold: float = 0.5) -> Dict[str, Any]:
    y_pred = [1 if p >= threshold else 0 for p in y_pred_probs]
    
    tp = sum(1 for gt, pred in zip(y_true, y_pred) if gt == 1 and pred == 1)
    fp = sum(1 for gt, pred in zip(y_true, y_pred) if gt == 0 and pred == 1)
    tn = sum(1 for gt, pred in zip(y_true, y_pred) if gt == 0 and pred == 0)
    fn = sum(1 for gt, pred in zip(y_true, y_pred) if gt == 1 and pred == 0)

    total = len(y_true) if len(y_true) > 0 else 1
    accuracy = (tp + tn) / total
    precision = tp / (tp + fp) if (tp + fp) > 0 else 0.0
    recall = tp / (tp + fn) if (tp + fn) > 0 else 0.0
    f1 = (2 * precision * recall) / (precision + recall) if (precision + recall) > 0 else 0.0

    # Trapezoidal ROC-AUC calculation
    thresholds = [i / 100.0 for i in range(101)]
    roc_points = []
    for t in sorted(thresholds, reverse=True):
        preds_t = [1 if p >= t else 0 for p in y_pred_probs]
        t_tp = sum(1 for gt, pred in zip(y_true, preds_t) if gt == 1 and pred == 1)
        t_fp = sum(1 for gt, pred in zip(y_true, preds_t) if gt == 0 and pred == 1)
        t_tn = sum(1 for gt, pred in zip(y_true, preds_t) if gt == 0 and pred == 0)
        t_fn = sum(1 for gt, pred in zip(y_true, preds_t) if gt == 1 and pred == 0)
        
        tpr = t_tp / (t_tp + t_fn) if (t_tp + t_fn) > 0 else 0.0
        fpr = t_fp / (t_fp + t_tn) if (t_fp + t_tn) > 0 else 0.0
        roc_points.append((fpr, tpr))

    # Sort ROC points by FPR
    roc_points.sort(key=lambda x: x[0])
    auc = 0.0
    for i in range(1, len(roc_points)):
        x_diff = roc_points[i][0] - roc_points[i-1][0]
        y_avg = (roc_points[i][1] + roc_points[i-1][1]) / 2.0
        auc += x_diff * y_avg

    return {
        "accuracy": round(accuracy, 4),
        "precision": round(precision, 4),
        "recall": round(recall, 4),
        "f1_score": round(f1, 4),
        "roc_auc": round(auc, 4),
        "confusion_matrix": {
            "tp": tp,
            "fp": fp,
            "tn": tn,
            "fn": fn
        }
    }

# ----------------------------------------------------
# 3. PURE PYTHON MODEL IMPLEMENTATIONS
# ----------------------------------------------------

# --- A. Logistic Regression ---
class LogisticRegressionModel:
    def __init__(self, num_features: int, lr: float = 0.1, l2: float = 0.01, epochs: int = 300):
        self.weights = [0.0] * num_features
        self.bias = 0.0
        self.lr = lr
        self.l2 = l2
        self.epochs = epochs

    def fit(self, X: List[List[float]], y: List[int]):
        n_samples = len(X)
        n_feats = len(self.weights)

        for _ in range(self.epochs):
            dw = [0.0] * n_feats
            db = 0.0

            for i in range(n_samples):
                dot = sum(w * x for w, x in zip(self.weights, X[i])) + self.bias
                pred = 1.0 / (1.0 + math.exp(-max(-15.0, min(15.0, dot))))
                err = pred - y[i]

                for j in range(n_feats):
                    dw[j] += err * X[i][j]
                db += err

            for j in range(n_feats):
                self.weights[j] -= self.lr * ((dw[j] / n_samples) + (self.l2 * self.weights[j]))
            self.bias -= self.lr * (db / n_samples)

    def predict_proba(self, X: List[List[float]]) -> List[float]:
        probs = []
        for x in X:
            dot = sum(w * xi for w, xi in zip(self.weights, x)) + self.bias
            p = 1.0 / (1.0 + math.exp(-max(-15.0, min(15.0, dot))))
            probs.append(round(p, 5))
        return probs

    def to_dict(self) -> Dict[str, Any]:
        return {"weights": self.weights, "bias": self.bias}

# --- B. Decision Tree & Random Forest ---
class DecisionTreeNode:
    def __init__(self, feature: int = None, threshold: float = None, left = None, right = None, value: float = None):
        self.feature = feature
        self.threshold = threshold
        self.left = left
        self.right = right
        self.value = value

    def to_dict(self) -> Dict[str, Any]:
        if self.value is not None:
            return {"value": self.value}
        return {
            "feature": self.feature,
            "threshold": self.threshold,
            "left": self.left.to_dict() if self.left else None,
            "right": self.right.to_dict() if self.right else None
        }

    @classmethod
    def from_dict(cls, d: Dict[str, Any]):
        if d is None:
            return None
        if "value" in d and d["value"] is not None:
            return cls(value=d["value"])
        return cls(
            feature=d["feature"],
            threshold=d["threshold"],
            left=cls.from_dict(d["left"]),
            right=cls.from_dict(d["right"])
        )

def build_decision_tree(X: List[List[float]], y: List[int], depth: int = 0, max_depth: int = 5, min_samples_split: int = 5) -> DecisionTreeNode:
    n_samples = len(X)
    n_labels = len(set(y))

    if depth >= max_depth or n_samples < min_samples_split or n_labels == 1:
        val = sum(y) / n_samples if n_samples > 0 else 0.5
        return DecisionTreeNode(value=val)

    num_features = len(X[0])
    feature_indices = list(range(num_features))
    random.shuffle(feature_indices)

    best_gain = -1.0
    best_feat, best_thresh = None, None

    # Calculate Gini parent
    p1 = sum(y) / n_samples
    gini_parent = 1.0 - (p1**2 + (1 - p1)**2)

    for feat in feature_indices[:max(2, int(num_features ** 0.5))]:
        vals = sorted(list(set(row[feat] for row in X)))
        for k in range(0, len(vals) - 1, max(1, len(vals) // 8)):
            thresh = (vals[k] + vals[k+1]) / 2.0
            
            left_y = [y[i] for i in range(n_samples) if X[i][feat] < thresh]
            right_y = [y[i] for i in range(n_samples) if X[i][feat] >= thresh]

            if not left_y or not right_y:
                continue

            pl = sum(left_y) / len(left_y)
            pr = sum(right_y) / len(right_y)
            gini_left = 1.0 - (pl**2 + (1 - pl)**2)
            gini_right = 1.0 - (pr**2 + (1 - pr)**2)

            w_gini = (len(left_y) / n_samples) * gini_left + (len(right_y) / n_samples) * gini_right
            gain = gini_parent - w_gini

            if gain > best_gain:
                best_gain = gain
                best_feat = feat
                best_thresh = thresh

    if best_gain <= 0:
        val = sum(y) / n_samples if n_samples > 0 else 0.5
        return DecisionTreeNode(value=val)

    left_X, left_y, right_X, right_y = [], [], [], []
    for i in range(n_samples):
        if X[i][best_feat] < best_thresh:
            left_X.append(X[i])
            left_y.append(y[i])
        else:
            right_X.append(X[i])
            right_y.append(y[i])

    left_child = build_decision_tree(left_X, left_y, depth + 1, max_depth, min_samples_split)
    right_child = build_decision_tree(right_X, right_y, depth + 1, max_depth, min_samples_split)

    return DecisionTreeNode(feature=best_feat, threshold=best_thresh, left=left_child, right=right_child)

def eval_node(node: DecisionTreeNode, x: List[float]) -> float:
    if node.value is not None:
        return node.value
    if x[node.feature] < node.threshold:
        return eval_node(node.left, x)
    return eval_node(node.right, x)

class RandomForestModel:
    def __init__(self, n_trees: int = 15, max_depth: int = 5):
        self.n_trees = n_trees
        self.max_depth = max_depth
        self.trees: List[DecisionTreeNode] = []

    def fit(self, X: List[List[float]], y: List[int]):
        self.trees = []
        n_samples = len(X)
        for _ in range(self.n_trees):
            # Bootstrap sample
            indices = [random.randint(0, n_samples - 1) for _ in range(n_samples)]
            boot_X = [X[idx] for idx in indices]
            boot_y = [y[idx] for idx in indices]

            tree = build_decision_tree(boot_X, boot_y, max_depth=self.max_depth)
            self.trees.append(tree)

    def predict_proba(self, X: List[List[float]]) -> List[float]:
        probs = []
        for x in X:
            tree_preds = [eval_node(tree, x) for tree in self.trees]
            avg_p = sum(tree_preds) / len(tree_preds)
            probs.append(round(avg_p, 5))
        return probs

    def to_dict(self) -> Dict[str, Any]:
        return {
            "n_trees": self.n_trees,
            "max_depth": self.max_depth,
            "trees": [t.to_dict() for t in self.trees]
        }

# --- C. Gradient Boosted Trees (XGBoost Style) ---
class GradientBoostedTreesModel:
    def __init__(self, n_estimators: int = 12, lr: float = 0.1, max_depth: int = 3):
        self.n_estimators = n_estimators
        self.lr = lr
        self.max_depth = max_depth
        self.init_logit = 0.0
        self.trees: List[DecisionTreeNode] = []

    def fit(self, X: List[List[float]], y: List[int]):
        n_samples = len(X)
        pos = sum(y)
        p0 = pos / n_samples if n_samples > 0 else 0.5
        self.init_logit = math.log(p0 / (1.0 - p0))

        curr_logits = [self.init_logit] * n_samples
        self.trees = []

        for _ in range(self.n_estimators):
            # Calculate gradient residual = (y - p)
            residuals = []
            for i in range(n_samples):
                p = 1.0 / (1.0 + math.exp(-max(-15.0, min(15.0, curr_logits[i]))))
                residuals.append(y[i] - p)

            tree = build_decision_tree(X, residuals, max_depth=self.max_depth)
            self.trees.append(tree)

            for i in range(n_samples):
                curr_logits[i] += self.lr * eval_node(tree, X[i])

    def predict_proba(self, X: List[List[float]]) -> List[float]:
        probs = []
        for x in X:
            logit = self.init_logit + sum(self.lr * eval_node(tree, x) for tree in self.trees)
            p = 1.0 / (1.0 + math.exp(-max(-15.0, min(15.0, logit))))
            probs.append(round(p, 5))
        return probs

    def to_dict(self) -> Dict[str, Any]:
        return {
            "n_estimators": self.n_estimators,
            "lr": self.lr,
            "max_depth": self.max_depth,
            "init_logit": self.init_logit,
            "trees": [t.to_dict() for t in self.trees]
        }

# --- D. MLP Neural Network Classifier ---
class MLPNeuralNetworkModel:
    def __init__(self, num_inputs: int, num_hidden: int = 8, lr: float = 0.05, epochs: int = 250):
        self.num_inputs = num_inputs
        self.num_hidden = num_hidden
        self.lr = lr
        self.epochs = epochs

        # Xavier initialization
        limit1 = math.sqrt(6 / (num_inputs + num_hidden))
        self.W1 = [[random.uniform(-limit1, limit1) for _ in range(num_hidden)] for _ in range(num_inputs)]
        self.b1 = [0.0] * num_hidden

        limit2 = math.sqrt(6 / (num_hidden + 1))
        self.W2 = [random.uniform(-limit2, limit2) for _ in range(num_hidden)]
        self.b2 = 0.0

    def relu(self, x: float) -> float:
        return max(0.0, x)

    def relu_deriv(self, x: float) -> float:
        return 1.0 if x > 0 else 0.0

    def fit(self, X: List[List[float]], y: List[int]):
        n_samples = len(X)

        for _ in range(self.epochs):
            for i in range(n_samples):
                x = X[i]
                target = y[i]

                # Forward pass
                hidden_raw = [sum(x[j] * self.W1[j][h] for j in range(self.num_inputs)) + self.b1[h] for h in range(self.num_hidden)]
                hidden_act = [self.relu(h) for h in hidden_raw]

                out_raw = sum(hidden_act[h] * self.W2[h] for h in range(self.num_hidden)) + self.b2
                out_act = 1.0 / (1.0 + math.exp(-max(-15.0, min(15.0, out_raw))))

                # Backward pass
                err_out = out_act - target # dLoss/dOut

                # Update output layer
                for h in range(self.num_hidden):
                    self.W2[h] -= self.lr * err_out * hidden_act[h]
                self.b2 -= self.lr * err_out

                # Update hidden layer
                for h in range(self.num_hidden):
                    err_h = err_out * self.W2[h] * self.relu_deriv(hidden_raw[h])
                    for j in range(self.num_inputs):
                        self.W1[j][h] -= self.lr * err_h * x[j]
                    self.b1[h] -= self.lr * err_h

    def predict_proba(self, X: List[List[float]]) -> List[float]:
        probs = []
        for x in X:
            hidden_act = [self.relu(sum(x[j] * self.W1[j][h] for j in range(self.num_inputs)) + self.b1[h]) for h in range(self.num_hidden)]
            out_raw = sum(hidden_act[h] * self.W2[h] for h in range(self.num_hidden)) + self.b2
            p = 1.0 / (1.0 + math.exp(-max(-15.0, min(15.0, out_raw))))
            probs.append(round(p, 5))
        return probs

    def to_dict(self) -> Dict[str, Any]:
        return {
            "W1": self.W1,
            "b1": self.b1,
            "W2": self.W2,
            "b2": self.b2,
            "num_inputs": self.num_inputs,
            "num_hidden": self.num_hidden
        }

# ----------------------------------------------------
# 4. TRAINING & EVALUATION PIPELINE
# ----------------------------------------------------
def run_training_pipeline() -> Dict[str, Any]:
    set_seed(RANDOM_SEED)

    # A. Generate Dataset
    raw_dataset = generate_synthetic_dataset(num_samples=1000)
    random.shuffle(raw_dataset)

    # B. Train/Validation/Test Split (70% Train, 15% Val, 15% Test)
    n = len(raw_dataset)
    n_train = int(n * 0.70)
    n_val = int(n * 0.15)

    train_data = raw_dataset[:n_train]
    val_data = raw_dataset[n_train:n_train + n_val]
    test_data = raw_dataset[n_train + n_val:]

    # C. Fit Preprocessing Pipeline
    pipeline = FeaturePipeline()
    pipeline.fit([row for row in train_data])

    def prepare_xy(data_list: List[Dict[str, Any]]) -> Tuple[List[List[float]], List[int]]:
        X_list, y_list = [], []
        for row in data_list:
            vector, _ = pipeline.transform_single(row)
            X_list.append(vector)
            y_list.append(row["placed"])
        return X_list, y_list

    X_train, y_train = prepare_xy(train_data)
    X_val, y_val = prepare_xy(val_data)
    X_test, y_test = prepare_xy(test_data)

    num_features = len(ENGINEERED_FEATURE_NAMES)

    # D. Instantiate and Train Models
    models = {
        "Logistic Regression": LogisticRegressionModel(num_features=num_features, lr=0.1, epochs=350),
        "Random Forest Classifier": RandomForestModel(n_trees=20, max_depth=6),
        "Gradient Boosted Trees": GradientBoostedTreesModel(n_estimators=25, lr=0.1, max_depth=4),
        "MLP Neural Network": MLPNeuralNetworkModel(num_inputs=num_features, num_hidden=12, lr=0.03, epochs=300)
    }

    model_evaluations = {}
    fitted_models = {}

    print("--- Training Models on 700 samples ---")
    for name, model_inst in models.items():
        print(f"Training {name}...")
        set_seed(RANDOM_SEED)
        model_inst.fit(X_train, y_train)
        fitted_models[name] = model_inst

        # Evaluate on Train, Val, Test
        train_probs = model_inst.predict_proba(X_train)
        val_probs = model_inst.predict_proba(X_val)
        test_probs = model_inst.predict_proba(X_test)

        train_metrics = calculate_metrics(y_train, train_probs)
        val_metrics = calculate_metrics(y_val, val_probs)
        test_metrics = calculate_metrics(y_test, test_probs)

        model_evaluations[name] = {
            "train": train_metrics,
            "validation": val_metrics,
            "test": test_metrics
        }
        print(f" -> {name} Val F1: {val_metrics['f1_score']} | Val ROC-AUC: {val_metrics['roc_auc']}")

    # E. Model Selection based on Validation ROC-AUC & F1 Score
    best_model_name = max(
        model_evaluations.keys(),
        key=lambda k: (model_evaluations[k]["validation"]["roc_auc"], model_evaluations[k]["validation"]["f1_score"])
    )
    winning_model = fitted_models[best_model_name]
    winning_eval = model_evaluations[best_model_name]

    print(f"\n==========================================")
    print(f"WINNING MODEL SELECTED: {best_model_name}")
    print(f"Validation ROC-AUC: {winning_eval['validation']['roc_auc']} | Test ROC-AUC: {winning_eval['test']['roc_auc']}")
    print(f"Validation F1: {winning_eval['validation']['f1_score']} | Test F1: {winning_eval['test']['f1_score']}")
    print(f"==========================================\n")

    # F. Save Artifacts to `ml_service/models/`
    models_dir = os.path.join(os.getcwd(), "ml_service", "models")
    os.makedirs(models_dir, exist_ok=True)

    # 1. Trained Model
    trained_model_payload = {
        "model_name": best_model_name,
        "model_version": "v3.0.0-phase3",
        "model_type": winning_model.__class__.__name__,
        "model_params": winning_model.to_dict()
    }
    with open(os.path.join(models_dir, "trained_model.json"), "w") as f:
        json.dump(trained_model_payload, f, indent=2)

    # 2. Preprocessing Pipeline
    with open(os.path.join(models_dir, "preprocessing_pipeline.json"), "w") as f:
        json.dump(pipeline.to_dict(), f, indent=2)

    # 3. Feature Metadata
    feature_metadata = {
        "raw_features": RAW_FEATURE_NAMES,
        "engineered_features": ENGINEERED_FEATURE_NAMES,
        "feature_descriptions": {
            "cgpa": "Cumulative Grade Point Average (0-10)",
            "dsa_level": "Data Structures & Algorithms Proficiency Level (0-10)",
            "system_design_level": "System Design Architecture Competency (0-10)",
            "project_count": "Number of Production Full Stack/AI Projects Completed",
            "internship_months": "Months of Professional Tech Internship Experience",
            "target_role_match": "Target Role Skill Alignment Percentage (0-100)",
            "dsa_cgpa_interaction": "Interaction product term of CGPA and DSA Proficiency",
            "experience_score": "Weighted sum of projects and internship experience",
            "overall_skill_avg": "Average of core technical skills"
        }
    }
    with open(os.path.join(models_dir, "feature_metadata.json"), "w") as f:
        json.dump(feature_metadata, f, indent=2)

    # 4. Model Metadata & Synthetic Notice
    model_metadata = {
        "model_name": best_model_name,
        "model_version": "v3.0.0-phase3",
        "trained_at": datetime.now().isoformat(),
        "random_seed": RANDOM_SEED,
        "dataset_info": {
            "num_samples": 1000,
            "train_samples": n_train,
            "validation_samples": n_val,
            "test_samples": len(test_data),
            "synthetic_notice": "Prototype model trained on synthetic dataset (N=1,000 samples, Seed=42). Notice: Prototype model trained on synthetic data. Does not represent real-world employment probability guarantee."
        },
        "performance_summary": {
            "test_accuracy": winning_eval["test"]["accuracy"],
            "test_precision": winning_eval["test"]["precision"],
            "test_recall": winning_eval["test"]["recall"],
            "test_f1_score": winning_eval["test"]["f1_score"],
            "test_roc_auc": winning_eval["test"]["roc_auc"]
        }
    }
    with open(os.path.join(models_dir, "model_metadata.json"), "w") as f:
        json.dump(model_metadata, f, indent=2)

    # 5. Full Evaluation Metrics JSON
    with open(os.path.join(models_dir, "evaluation_metrics.json"), "w") as f:
        json.dump(model_evaluations, f, indent=2)

    print("All artifacts successfully persisted to ml_service/models/")
    return model_metadata

if __name__ == "__main__":
    run_training_pipeline()
