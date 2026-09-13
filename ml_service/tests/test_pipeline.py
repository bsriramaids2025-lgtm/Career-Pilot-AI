"""
CareerPilot AI - Unit Tests for Feature Pipeline (Phase 3)
"""

import unittest
from ml_service.preprocessing.features import FeaturePipeline, ENGINEERED_FEATURE_NAMES

class TestFeaturePipeline(unittest.TestCase):
    def test_feature_engineering_calculation(self):
        pipeline = FeaturePipeline()
        raw = {
            "cgpa": 8.0,
            "dsa_level": 6.0,
            "system_design_level": 4.0,
            "project_count": 2,
            "internship_months": 3,
            "target_role_match": 80.0
        }
        vector, engineered = pipeline.transform_single(raw)

        self.assertEqual(engineered["dsa_cgpa_interaction"], 48.0) # 8.0 * 6.0
        self.assertEqual(engineered["experience_score"], 6.0) # 2*1.5 + 3*1.0
        self.assertEqual(engineered["overall_skill_avg"], 5.0) # (6+4)/2
        self.assertEqual(len(vector), len(ENGINEERED_FEATURE_NAMES))

    def test_pipeline_fit_and_transform(self):
        dataset = [
            {"cgpa": 6.0, "dsa_level": 4.0, "system_design_level": 3.0, "project_count": 1, "internship_months": 0, "target_role_match": 50.0},
            {"cgpa": 9.0, "dsa_level": 8.0, "system_design_level": 7.0, "project_count": 4, "internship_months": 6, "target_role_match": 90.0}
        ]
        pipeline = FeaturePipeline()
        scaling_params = pipeline.fit(dataset)

        self.assertIn("cgpa", scaling_params)
        self.assertEqual(scaling_params["cgpa"]["mean"], 7.5)

        v, _ = pipeline.transform_single({"cgpa": 7.5, "dsa_level": 6.0, "system_design_level": 5.0, "project_count": 2, "internship_months": 3, "target_role_match": 70.0})
        # At mean, scaled value should be approximately 0.0
        self.assertAlmostEqual(v[0], 0.0, places=2)

if __name__ == "__main__":
    unittest.main()
