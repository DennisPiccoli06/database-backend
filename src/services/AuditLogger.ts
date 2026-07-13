// src/services/AuditLogger.ts
// Questa classe ha UN SOLO compito: scrivere voci di registro (log).
// Non sa nulla di animali o database: sa solo "loggare".
export default class AuditLogger {
  log(azione: string, dettagli: Record<string, unknown>): void {
    const voce = { quando: new Date().toISOString(), azione, ...dettagli };
    console.log('[AUDIT]', JSON.stringify(voce));
  }
}
