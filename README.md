# Zoo Backend

Backend didattico di uno zoo (animali, recinti, guardiani e adozioni) realizzato con **Node.js, Express, SQLite, Prisma e TypeScript**, organizzato con classi e principi **SOLID**.

## Documentazione

- [Inizia da qui](00-INIZIA-DA-QUI.md) — indice del percorso
- [Guida](README/010-GUIDA.md) — installazione, comandi e migrazioni Prisma
- [Architettura](README/020-ARCHITETTURA.md) — route, controller, service, repository, model
- [Piano SOLID](README/030-PIANO-SOLID.md) — i cinque step + progetto finale sulle adozioni
- [Migrazione a TypeScript](README/040-MIGRAZIONE-TYPESCRIPT.md) — tipi e interfacce
- [Riflessione SOLID](RIFLESSIONE-SOLID.md) — principi applicati e verifica finale

## Avvio

```bash
cp .env.example .env
npm install
npx prisma migrate dev --name init
npm run seed
npm run dev
```

Il seed è configurato anche in `package.json`, quindi viene eseguito automaticamente quando il database viene creato o azzerato con `npm run reset`.

Verifica: `npm run typecheck` e `curl http://localhost:3000/health`.

## API

| Metodo | URL | Descrizione |
|---|---|---|
| `GET` | `/api/animals` | Lista animali |
| `GET` | `/api/animals/:id/razione` | Razione giornaliera per specie |
| `POST` | `/api/animals` | Crea animale |
| `GET` | `/api/enclosures` | Recinti con posti liberi |
| `GET` | `/api/keepers` | Guardiani |
| `GET` / `POST` | `/api/adoptions` | Adozioni (`base`, `premium`, `vip`) |
| `GET` | `/health`, `/metrics` | Healthcheck e metriche |

Per provare `FakeNotifier` invece di `ConsoleNotifier`, imposta `NOTIFIER=fake` nel file `.env`: i messaggi vengono salvati in un array e stampati in console con il prefisso `[FAKE NOTIFIER]`.
