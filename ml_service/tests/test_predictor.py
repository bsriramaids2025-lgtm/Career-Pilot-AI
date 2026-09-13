"""
CareerPilot AI - Unit & Integration Tests for Inference Predictor (Phase 3)
"""

import unittest
import os
import json
from ml_service.training.train_model import run_training_pipeline
from ml_service.inference.predictor import ModelPredictor

class TestModelPredictor(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        # Ensure model is trained first before running predictor tests
        run_training_pipeline()
        cls.predictor = ModelPredictor()

    def test_successful_inference(self):
        valid_input = {
            "cgpa": 8.85,
            "dsa_level": 8.0,
            "system_design_level": 6.0,
            "project_count": 3,
            "internship_months": 3,
            "target_role_match": 85.0
        }
        res = self.predictor.predict(valid_input)
        self.assertTrue(res["success"])
        data = res["data"]
        self.assertIn(data["prediction"], [0, 1])
        self.assertGreaterEqual(data["probability"], 0.0)
        self.assertLessEqual(data["probability"], 1.0)
        self.assertIn(data["readiness_band"], ["High Placement Probability", "Moderate Placement Probability", "Requires Skill Enhancement"])
        self.assertIsNotNone(data["model_name"])
        self.assertEqual(data["model_version"], "v3.0.0-phase3")
        self.assertIn("synthetic_notice", data["model_metadata"])

    def test_missing_field_inference(self):
        missing_input = {
            "cgpa": 8.85,
            "dsa_level": 8.0,
            # missing system_design_level
            "project_count": 3,
            "internship_months": 3,
            "target_role_match": 85.0
        }
        res = self.predictor.predict(missing_input)
        self.assertFalse(res["success"])
        self.assertEqual(res["error"]["code"], "INVALID_INPUT")
        self.assertIn("system_design_level", res["error"]["message"])

    def test_out_of_bounds_inference(self):
        oob_input = {
            "cgpa": 8.85,
            "dsa_level": 15.0, # invalid > 10.0
            "system_design_level": 6.0,
            "project_count": 3,
            "internship_months": 3,
            "target_role_match": 85.0
        }
        res = self.predictor.predict(oob_input)
        self.assertFalse(res["success"])
        self.assertEqual(res["error"]["code"], "INVALID_INPUT")

if __name__ == "__main__":
    unittest.main()
