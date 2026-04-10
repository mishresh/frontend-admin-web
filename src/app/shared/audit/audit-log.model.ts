export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  entityType: string;
  entityRef: string;
  details: string;
  metadata?: Record<string, any>;
}
