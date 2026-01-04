
export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'ERROR' | 'CRITICAL' | 'BREACH';
  message: string;
}

export interface Vulnerability {
  id: string;
  type: string;
  severity: 'BAIXA' | 'MÉDIA' | 'ALTA' | 'CRÍTICA';
  description: string;
  leakedData?: string;
}
