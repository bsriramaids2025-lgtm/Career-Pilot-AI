/**
 * CareerPilot AI - Structured Logger Utility (Phase 18)
 * Provides high-performance structured logging, request duration tracking, and security event logs.
 */

export interface LogEntry {
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'SECURITY';
  message: string;
  meta?: Record<string, any>;
}

class Logger {
  private formatLog(level: LogEntry['level'], message: string, meta?: Record<string, any>): string {
    const timestamp = new Date().toISOString();
    const metaString = meta ? ` | ${JSON.stringify(meta)}` : '';
    return `[${timestamp}] [${level}] ${message}${metaString}`;
  }

  public info(message: string, meta?: Record<string, any>) {
    console.log(this.formatLog('INFO', message, meta));
  }

  public warn(message: string, meta?: Record<string, any>) {
    console.warn(this.formatLog('WARN', message, meta));
  }

  public error(message: string, meta?: Record<string, any>) {
    console.error(this.formatLog('ERROR', message, meta));
  }

  public security(message: string, meta?: Record<string, any>) {
    console.warn(this.formatLog('SECURITY', message, meta));
  }
}

export const logger = new Logger();
