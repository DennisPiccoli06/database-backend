# Riflessione finale — SOLID nello zoo

Scrivo qui, come richiesto alla fine del `030-PIANO-SOLID.md`, quali principi ho applicato e dove.

## S — Single Responsibility
`AuditLogger` (`src/services/AuditLogger.ts`) ha un solo compito: scrivere le voci di registro. `AnimalService` si occupa solo delle regole sugli animali e delega il log; `AnimalController` traduce HTTP, `AnimalRepository` parla con Prisma. Cambiare il formato del log non richiede di toccare il service. Esercizio 1.6: il prefisso è passato da `[AUDIT]` a `[ZOO]` modificando solo `AuditLogger.ts`.

## O — Open/Closed
`src/diets/Diet.ts` e `src/adoptions/AdoptionType.ts` usano una classe base più una mappa: per aggiungere una specie o un tipo di adozione aggiungo una classe e una riga nella mappa, senza modificare le classi esistenti. Esercizio 2.7: `Pescivoro` per il Pinguino. Capstone: `AdozioneVip` per il tipo `vip`, senza toccare `AdozioneBase` e `AdozionePremium`.

## L — Liskov Substitution
In `src/lab/liskov.ts`, `Leone`, `Lupo`, `Pappagallo` e `Serpente` (esercizio 3.4) rispettano il contratto di `verso()`, quindi `appelloMattutino` li accetta tutti senza conoscerne il tipo. `PesceMuto` lancia un errore e interrompe l'appello: è il controesempio che mostra la violazione.

## I — Interface Segregation
In `src/lab/capacita.ts`, `Nuotatore`, `Volatore` e `Scalatore` (esercizio 4.4) sono mixin separati: `Gorilla` ha solo `arrampica()`, il leone nessuna delle tre capacità. Nessun metodo "finto" nella classe base.

## D — Dependency Inversion
`AnimalService` e `AdoptionService` ricevono nel costruttore le dipendenze (`Notifier`, repository, `AuditLogger`), create in `src/app.ts` (composition root). In TypeScript il contratto è una vera `interface` (`src/notifiers/Notifier.ts`) e `ConsoleNotifier`/`FakeNotifier` la implementano. Esercizio 5.6: impostando `NOTIFIER=fake` in `.env`, `app.ts` collega `FakeNotifier`; i messaggi finiscono in `inviati` e vengono stampati con `[FAKE NOTIFIER]`, senza toccare i service.

## Capstone — adozioni a distanza
`Adoption` (model) valida i dati, `AdoptionRepository` fa le query, `AdoptionService` applica le regole (animale esistente, tipo valido) e invia il ringraziamento tramite `Notifier`, `AdoptionController` gestisce HTTP, `adoptionRoutes` espone gli URL registrati in `app.ts`. Nessuna regola nel controller, nessuna query fuori dal repository.

## Come verificare
```bash
npm run typecheck
npx tsx src/lab/liskov.ts
npx tsx src/lab/capacita.ts
npx prisma migrate status
npm run dev
```
Con il server acceso: `GET /api/animals/1/razione`, `POST /api/adoptions` con `base`, `premium` o `vip` (201), con `type: "oro"` (400) e con `animalId: 9999` (404).
