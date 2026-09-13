/**
 * CareerPilot AI - Audit Repository (Phase 11)
 * 
 * Manages operations on audit_logs table.
 */

import { dbEngine } from '../database/dbEngine';

export interface AuditLogDTO {
  id: string;
  action: string;
  category: string;
  actor: string;
  timestamp: string;
  details: string;
}

export class AuditRepository {
  public getAuditLogs(): AuditLogDTO[] {
    const store = dbEngine.getStore();
    return (store.auditLogs || []).map((l) => ({
      id: l.id,
      action: l.action,
      category: l.category,
      actor: l.actor,
      timestamp: l.timestamp ? l.timestamp.replace('T', ' ').substring(0, 19) : new Date().toISOString(),
      details: l.details,
    }));
  }

  public addAuditLog(log: Omit<AuditLogDTO, 'id' | 'timestamp'>): AuditLogDTO {
    const store = dbEngine.getStore();
    const newLog = {
      id: `al_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
      userId: 'usr_101',
      action: log.action,
      category: log.category,
      actor: log.actor,
      details: log.details,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };

    store.auditLogs.unshift(newLog);
    if (store.auditLogs.length > 50) {
      store.auditLogs = store.auditLogs.slice(0, 50);
    }
    dbEngine.saveStore();

    return {
      id: newLog.id,
      action: newLog.action,
      category: newLog.category,
      actor: newLog.actor,
      timestamp: newLog.timestamp,
      details: newLog.details,
    };
  }
}

export const auditRepository = new AuditRepository();
