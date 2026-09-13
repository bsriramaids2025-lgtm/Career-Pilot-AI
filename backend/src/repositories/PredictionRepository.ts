/**
 * CareerPilot AI - Prediction Repository (Phase 11)
 * 
 * Manages queries and logging for predictions and model_versions tables.
 */

import { dbEngine } from '../database/dbEngine';

export interface PredictionDTO {
  id: string;
  userId: string;
  roleId?: string;
  prediction: number;
  probability: number;
  readinessBand: string;
  modelName: string;
  modelVersion: string;
  featureInputs: Record<string, any>;
  explanations: Record<string, any>;
  createdAt: string;
}

export class PredictionRepository {
  public savePrediction(pred: Omit<PredictionDTO, 'id' | 'createdAt'>): PredictionDTO {
    const store = dbEngine.getStore();
    const entry = {
      id: `pred_${Date.now()}`,
      userId: pred.userId || 'usr_101',
      roleId: pred.roleId || 'fullstack_developer',
      prediction: pred.prediction,
      probability: pred.probability,
      readinessBand: pred.readinessBand,
      modelName: pred.modelName,
      modelVersion: pred.modelVersion,
      featureInputs: pred.featureInputs,
      explanations: pred.explanations,
      createdAt: new Date().toISOString(),
    };

    store.predictions.unshift(entry);
    dbEngine.saveStore();
    return entry;
  }

  public getLatestPrediction(userId: string = 'usr_101'): PredictionDTO | null {
    const store = dbEngine.getStore();
    const userPreds = store.predictions.filter((p) => p.userId === userId);
    return userPreds.length > 0 ? (userPreds[0] as any) : null;
  }
}

export const predictionRepository = new PredictionRepository();
