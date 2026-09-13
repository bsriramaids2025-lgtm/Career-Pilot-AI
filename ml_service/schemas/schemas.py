"""
CareerPilot AI - Input Validation & Schema Engine (Phase 10)
"""

from typing import Dict, Any, List, Optional, Tuple

try:
    from pydantic import BaseModel, Field
    HAS_PYDANTIC = True
except ImportError:
    HAS_PYDANTIC = False
    class BaseModel:
        pass


REQUIRED_FIELDS = [
    "cgpa",
    "dsa_level",
    "system_design_level",
    "project_count",
    "internship_months",
    "communication",
    "aptitude",
    "target_role_match"
]

FIELD_BOUNDS = {
    "cgpa": (0.0, 10.0),
    "dsa_level": (0.0, 10.0),
    "system_design_level": (0.0, 10.0),
    "project_count": (0.0, 50.0),
    "internship_months": (0.0, 60.0),
    "communication": (0.0, 10.0),
    "aptitude": (0.0, 10.0),
    "target_role_match": (0.0, 100.0)
}

DEFAULTS = {
    "communication": 7.5,
    "aptitude": 7.5,
    "system_design_level": 6.5,
    "target_role_match": 80.0
}

def validate_input_features(input_data: Dict[str, Any]) -> Tuple[bool, Optional[str], Dict[str, float]]:
    """
    Validates input features for missing fields and numeric range constraints.
    Applies default fallbacks if optional fields are missing.
    Returns (is_valid, error_message, sanitized_features).
    """
    if not isinstance(input_data, dict):
        return False, "Input payload must be a JSON object", {}

    data_copy = dict(input_data)
    for k, default_val in DEFAULTS.items():
        if k not in data_copy or data_copy[k] is None:
            data_copy[k] = default_val

    missing_fields = [field for field in REQUIRED_FIELDS if field not in data_copy or data_copy[field] is None]
    if missing_fields:
        return False, f"Missing required feature fields: {', '.join(missing_fields)}", {}

    sanitized = {}
    for field in REQUIRED_FIELDS:
        val = data_copy[field]
        try:
            num_val = float(val)
        except (ValueError, TypeError):
            return False, f"Field '{field}' must be a valid numeric value, got '{val}'", {}

        min_val, max_val = FIELD_BOUNDS[field]
        if not (min_val <= num_val <= max_val):
            return False, f"Field '{field}' value {num_val} is out of valid bounds [{min_val}, {max_val}]", {}

        sanitized[field] = num_val

    return True, None, sanitized
