"""
CareerPilot AI - Inference Engine Predictor (Phase 3)
"""

import json
import os
import sys
import math
from typing import Dict, Any

sys.path.insert(0, os.getcwd())

from ml_service.schemas.schemas import validate_input_features
from ml_service.preprocessing.features import FeaturePipeline, ENGINEERED_FEATURE_NAMES
from ml_service.training.train_model import (
    LogisticRegressionModel,
    RandomForestModel,
    GradientBoostedTreesModel,
    MLPNeuralNetworkModel,
    DecisionTreeNode,
    eval_node
)

class ModelPredictor:
    def __init__(self, models_dir: str = None):
        if models_dir is None:
            models_dir = os.path.join(os.getcwd(), "ml_service", "models")

        self.models_dir = models_dir
        self.load_artifacts()

    def load_artifacts(self):
        trained_model_path = os.path.join(self.models_dir, "trained_model.json")
        pipeline_path = os.path.join(self.models_dir, "preprocessing_pipeline.json")
        meta_path = os.path.join(self.models_dir, "model_metadata.json")

        if not os.path.exists(trained_model_path):
            raise FileNotFoundError(f"Model artifact not found at {trained_model_path}. Run ml_service/training/train_model.py first!")

        with open(trained_model_path, "r") as f:
            self.model_data = json.load(f)

        with open(pipeline_path, "r") as f:
            pipeline_dict = json.load(f)
            self.pipeline = FeaturePipeline.from_dict(pipeline_dict)

        with open(meta_path, "r") as f:
            self.model_metadata = json.load(f)

        # Reconstruct trained model instance
        self.model_name = self.model_data["model_name"]
        self.model_type = self.model_data["model_type"]
        params = self.model_data["model_params"]

        if self.model_type == "LogisticRegressionModel":
            num_feats = len(params["weights"])
            self.model = LogisticRegressionModel(num_features=num_feats)
            self.model.weights = params["weights"]
            self.model.bias = params["bias"]
        elif self.model_type == "RandomForestModel":
            self.model = RandomForestModel(n_trees=params["n_trees"], max_depth=params["max_depth"])
            self.model.trees = [DecisionTreeNode.from_dict(t) for t in params["trees"]]
        elif self.model_type == "GradientBoostedTreesModel":
            self.model = GradientBoostedTreesModel(
                n_estimators=params["n_estimators"],
                lr=params["lr"],
                max_depth=params["max_depth"]
            )
            self.model.init_logit = params["init_logit"]
            self.model.trees = [DecisionTreeNode.from_dict(t) for t in params["trees"]]
        elif self.model_type == "MLPNeuralNetworkModel":
            self.model = MLPNeuralNetworkModel(
                num_inputs=params["num_inputs"],
                num_hidden=params["num_hidden"]
            )
            self.model.W1 = params["W1"]
            self.model.b1 = params["b1"]
            self.model.W2 = params["W2"]
            self.model.b2 = params["b2"]
        else:
            raise ValueError(f"Unknown model type: {self.model_type}")

    def predict(self, raw_input: Dict[str, Any]) -> Dict[str, Any]:
        # 1. Schema Validation
        is_valid, err_msg, sanitized_features = validate_input_features(raw_input)
        if not is_valid:
            return {
                "success": False,
                "error": {
                    "code": "INVALID_INPUT",
                    "message": err_msg
                }
            }

        # 2. Preprocessing & Feature Engineering
        vector, engineered_dict = self.pipeline.transform_single(sanitized_features)

        # 3. Model Inference Probability
        probs = self.model.predict_proba([vector])
        prob = probs[0]
        prediction = 1 if prob >= 0.50 else 0

        # 4. Readiness Band Designation
        if prob >= 0.80:
            readiness_band = "High Placement Probability"
        elif prob >= 0.60:
            readiness_band = "Moderate Placement Probability"
        else:
            readiness_band = "Requires Skill Enhancement"

        # 5. Feature Attribution / Importance calculation
        feature_contributions = []
        scaling_params = self.pipeline.scaling_params

        for i, feat_name in enumerate(ENGINEERED_FEATURE_NAMES):
            raw_val = engineered_dict[feat_name]
            mean = scaling_params.get(feat_name, {}).get("mean", raw_val)
            std = scaling_params.get(feat_name, {}).get("std", 1.0)
            scaled_val = vector[i]

            # Approximate marginal impact relative to mean
            impact = (raw_val - mean) / (std if std > 1e-6 else 1.0) * 0.05
            feature_contributions.append({
                "feature": feat_name,
                "value": raw_val,
                "scaled_value": round(scaled_val, 3),
                "marginal_impact": round(impact, 4)
            })

        feature_contributions.sort(key=lambda x: abs(x["marginal_impact"]), reverse=True)

        return {
            "success": True,
            "data": {
                "prediction": prediction,
                "probability": round(prob, 4),
                "readiness_band": readiness_band,
                "model_name": self.model_name,
                "model_version": self.model_metadata.get("model_version", "v3.0.0-phase3"),
                "feature_values": sanitized_features,
                "engineered_features": engineered_dict,
                "feature_contributions": feature_contributions,
                "model_metadata": {
                    "trained_at": self.model_metadata.get("trained_at"),
                    "random_seed": self.model_metadata.get("random_seed"),
                    "test_roc_auc": self.model_metadata.get("performance_summary", {}).get("test_roc_auc"),
                    "test_f1_score": self.model_metadata.get("performance_summary", {}).get("test_f1_score"),
                    "synthetic_notice": self.model_metadata.get("dataset_info", {}).get("synthetic_notice")
                }
            }
        }

def main():
    if len(sys.argv) > 1:
        raw_str = sys.argv[1]
    else:
        raw_str = sys.stdin.read()

    try:
        raw_input = json.loads(raw_str)
    except Exception as e:
        print(json.dumps({"success": False, "error": {"code": "JSON_PARSE_ERROR", "message": str(e)}}))
        sys.exit(1)

    predictor = ModelPredictor()
    res = predictor.predict(raw_input)
    print(json.dumps(res, indent=2))

if __name__ == "__main__":
    main()
