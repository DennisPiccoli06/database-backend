// src/notifiers/Notifier.ts
// Contratto vero TypeScript (Parte 6): chi implementa Notifier DEVE avere invia().

export interface Notifier {
  invia(messaggio: string): void;
}

export class ConsoleNotifier implements Notifier {
  invia(messaggio: string): void {
    console.log('[NOTIFICA]', messaggio);
  }
}

export class FakeNotifier implements Notifier {
  inviati: string[];

  constructor() {
    this.inviati = [];
  }

  invia(messaggio: string): void {
    this.inviati.push(messaggio);
    console.log('[FAKE NOTIFIER]', JSON.stringify(this.inviati));
  }
}
