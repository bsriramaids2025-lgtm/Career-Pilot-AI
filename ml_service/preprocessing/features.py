"""
CareerPilot AI - Feature Engineering & Preprocessing Pipeline (Phase 3)
"""

import math
from typing import Dict, List, Any, Tuple

RAW_FEATURE_NAMES = [
    "cgpa",
    "dsa_level",
    "system_design_level",
    "project_count",
    "internship_months",
    "communication",
    "aptitude",
    "target_role_match"
]

ENGINEERED_FEATURE_NAMES = [
    "cgpa",
    "dsa_level",
    "system_design_level",
    "project_count",
    "internship_months",
    "communication",
    "aptitude",
    "target_role_match",
    "dsa_cgpa_interaction",
    "experience_score",
    "soft_aptitude_composite"
]

class FeaturePipeline:
    def __init__(self, scaling_params: Dict[str, Dict[str, float]] = None):
        """
        scaling_params maps feature_name -> {'mean': float, 'std': float}
        """
        self.scaling_params = scaling_params or {}

    def transform_single(self, raw_features: Dict[str, float]) -> Tuple[List[float], Dict[str, float]]:
        """
        Applies feature engineering and standardization scaling to a single feature dict.
        Returns (scaled_vector, engineered_feature_dict).
        """
        cgpa = raw_features.get("cgpa", 8.0)
        dsa = raw_features.get("dsa_level", 6.0)
        sys_des = raw_features.get("system_design_level", 5.0)
        projects = raw_features.get("project_count", 2.0)
        internships = raw_features.get("internship_months", 3.0)
        comm = raw_features.get("communication", 7.5)
        apt = raw_features.get("aptitude", 7.5)
        role_match = raw_features.get("target_role_match", 80.0)

        # Feature Engineering
        dsa_cgpa_interaction = cgpa * dsa
        experience_score = (projects * 1.5) + (internships * 1.0)
        soft_aptitude_composite = (comm * 0.5) + (apt * 0.5)

        engineered = {
            "cgpa": cgpa,
            "dsa_level": dsa,
            "system_design_level": sys_des,
            "project_count": projects,
            "internship_months": internships,
            "communication": comm,
            "aptitude": apt,
            "target_role_match": role_match,
            "dsa_cgpa_interaction": dsa_cgpa_interaction,
            "experience_score": experience_score,
            "soft_aptitude_composite": soft_aptitude_composite
        }

        # Scale features if parameters exist
        vector = []
        for feat_name in ENGINEERED_FEATURE_NAMES:
            val = engineered[feat_name]
            if feat_name in self.scaling_params:
                mean = self.scaling_params[feat_name]["mean"]
                std = self.scaling_params[feat_name]["std"]
                if std > 1e-6:
                    scaled_val = (val - mean) / std
                else:
                    scaled_val = val - mean
            else:
                scaled_val = val
            vector.append(scaled_val)

        return vector, engineered

    def fit(self, dataset: List[Dict[str, float]]) -> Dict[str, Dict[str, float]]:
        """
        Fits mean and standard deviation on a training dataset.
        """
        engineered_dataset = []
        for item in dataset:
            _, eng = self.transform_single(item)
            engineered_dataset.append(eng)

        self.scaling_params = {}
        for feat_name in ENGINEERED_FEATURE_NAMES:
            vals = [row[feat_name] for row in engineered_dataset]
            n = len(vals)
            mean = sum(vals) / n if n > 0 else 0.0
            variance = sum((x - mean) ** 2 for x in vals) / n if n > 0 else 1.0
            std = math.sqrt(variance)
            self.scaling_params[feat_name] = {
                "mean": mean,
                "std": std if std > 1e-6 else 1.0
            }

        return self.scaling_params

    def to_dict(self) -> Dict[str, Any]:
        return {
            "raw_feature_names": RAW_FEATURE_NAMES,
            "engineered_feature_names": ENGINEERED_FEATURE_NAMES,
            "scaling_params": self.scaling_params
        }

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "FeaturePipeline":
        pipeline = cls(scaling_params=data.get("scaling_params", {}))
        return pipeline
