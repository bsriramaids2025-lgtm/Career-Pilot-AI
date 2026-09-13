"""
CareerPilot AI - Unit Tests for Schemas (Phase 3)
"""

import unittest
from ml_service.schemas.schemas import validate_input_features

class TestSchemas(unittest.TestCase):
    def test_valid_input(self):
        valid_payload = {
            "cgpa": 8.5,
            "dsa_level": 7.0,
            "system_design_level": 6.0,
            "project_count": 3,
            "internship_months": 3,
            "target_role_match": 85.0
        }
        is_valid, err, sanitized = validate_input_features(valid_payload)
        self.assertTrue(is_valid)
        self.assertIsNone(err)
        self.assertEqual(sanitized["cgpa"], 8.5)

    def test_missing_field(self):
        invalid_payload = {
            "cgpa": 8.5,
            "dsa_level": 7.0,
            # missing system_design_level
            "project_count": 3,
            "internship_months": 3,
            "target_role_match": 85.0
        }
        is_valid, err, sanitized = validate_input_features(invalid_payload)
        self.assertFalse(is_valid)
        self.assertIn("Missing required feature fields", err)

    def test_out_of_bounds_cgpa(self):
        invalid_payload = {
            "cgpa": 12.5, # > 10.0
            "dsa_level": 7.0,
            "system_design_level": 6.0,
            "project_count": 3,
            "internship_months": 3,
            "target_role_match": 85.0
        }
        is_valid, err, sanitized = validate_input_features(invalid_payload)
        self.assertFalse(is_valid)
        self.assertIn("out of valid bounds", err)

    def test_non_numeric_input(self):
        invalid_payload = {
            "cgpa": "eight_point_five",
            "dsa_level": 7.0,
            "system_design_level": 6.0,
            "project_count": 3,
            "internship_months": 3,
            "target_role_match": 85.0
        }
        is_valid, err, sanitized = validate_input_features(invalid_payload)
        self.assertFalse(is_valid)
        self.assertIn("must be a valid numeric value", err)

if __name__ == "__main__":
    unittest.main()
