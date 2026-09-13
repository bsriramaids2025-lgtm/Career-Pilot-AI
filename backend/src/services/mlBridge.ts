import { execFile } from 'child_process';
import path from 'path';

export interface MLInferenceInput {
  cgpa: number;
  dsa_level: number;
  system_design_level?: number;
  project_count: number;
  internship_months: number;
  communication?: number;
  aptitude?: number;
  target_role_match?: number;
}

export interface MLInferenceResponse {
  success: boolean;
  data?: {
    prediction: number;
    probability: number;
    readiness_band: string;
    model_name: string;
    model_version: string;
    feature_values: Record<string, number>;
    engineered_features: Record<string, number>;
    feature_contributions: Array<{
      feature: string;
      value: number;
      scaled_value: number;
      marginal_impact: number;
    }>;
    model_metadata: {
      trained_at: string;
      random_seed: number;
      test_roc_auc: number;
      test_f1_score: number;
      synthetic_notice: string;
    };
  };
  error?: {
    code: string;
    message: string;
  };
}

export function runMLInference(input: MLInferenceInput): Promise<MLInferenceResponse> {
  return new Promise((resolve) => {
    const pythonScript = path.join(process.cwd(), 'ml_service', 'inference', 'predictor.py');
    const payload = JSON.stringify(input);

    execFile('python3', [pythonScript, payload], { cwd: process.cwd() }, (err, stdout, stderr) => {
      if (err) {
        console.error('Python ML Inference Error:', stderr || err.message);
        try {
          const parsedErr = JSON.parse(stdout);
          return resolve(parsedErr);
        } catch {
          return resolve({
            success: false,
            error: {
              code: 'ML_INFERENCE_EXEC_ERROR',
              message: stderr || err.message,
            },
          });
        }
      }

      try {
        const result: MLInferenceResponse = JSON.parse(stdout);
        resolve(result);
      } catch (parseErr: any) {
        console.error('Failed to parse Python ML output:', stdout);
        resolve({
          success: false,
          error: {
            code: 'PARSE_ERROR',
            message: 'Failed to parse JSON output from ML inference engine',
          },
        });
      }
    });
  });
}
