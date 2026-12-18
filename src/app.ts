// ============================================================================
//  app.js  —  Il "COMPOSITION ROOT": qui montiamo tutti i pezzi insieme
// ============================================================================
//  Flusso dall'interno verso l'esterno:
//    Repository (DB) -> Service (regole) -> Controller (HTTP) -> Routes (URL) -> App
//
//  Costruire qui tutte le dipendenze (Composition Root) rende l'app testabile:
//  per i test basta ricreare questa catena con dei mock. E' separato da
//  server.js apposta, cosi' i test importano l'app senza aprire una porta.
// ============================================================================
import createKeeperRouter from './routes/keeperRoutes.js';
import express from 'express';
import { register, httpRequests } from './metrics.js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pinoHttp = require('pino-http');

import AnimalRepository from './repositories/AnimalRepository.js';
import EnclosureRepository from './repositories/EnclosureRepository.js';
import KeeperRepository from './repositories/KeeperRepository.js';
import AdoptionRepository from './repositories/AdoptionRepository.js';

import AnimalService from './services/AnimalService.js';
import EnclosureService from './services/EnclosureService.js';
import KeeperService from './services/KeeperService.js';
import AdoptionService from './services/AdoptionService.js';

import AnimalController from './controllers/AnimalController.js';
import EnclosureController from './controllers/EnclosureController.js';
import KeeperController from './controllers/KeeperController.js';
import AdoptionController from './controllers/AdoptionController.js';

import createAnimalRouter from './routes/animalRoutes.js';
import createEnclosureRouter from './routes/enclosureRoutes.js';
import createAdoptionRouter from './routes/adoptionRoutes.js';

import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import AuditLogger from './services/AuditLogger.js';
import { ConsoleNotifier, FakeNotifier, type Notifier } from './notifiers/Notifier.js';

export default function createApp() {
  const app = express();

  app.use(pinoHttp());

  app.use(express.json());

  app.use((req, res, next) => {
    res.on('finish', () => {
      httpRequests.inc({ method: req.method, route: req.path, status: res.statusCode });
    });
    next();
  });

  // --- COSTRUZIONE DELLE DIPENDENZE (dall'interno verso l'esterno) ---
  const animalRepository = new AnimalRepository();
  const enclosureRepository = new EnclosureRepository();
  const adoptionRepository = new AdoptionRepository();

  const auditLogger = new AuditLogger();
  const notifier: Notifier = process.env.NOTIFIER === 'fake' ? new FakeNotifier() : new ConsoleNotifier();
  const animalService = new AnimalService(animalRepository, enclosureRepository, auditLogger, notifier);
  const enclosureService = new EnclosureService(enclosureRepository);
  const adoptionService = new AdoptionService(adoptionRepository, animalRepository, notifier);

  const animalController = new AnimalController(animalService);
  const enclosureController = new EnclosureController(enclosureService);
  const adoptionController = new AdoptionController(adoptionService);

  const keeperRepository = new KeeperRepository();
  const keeperService = new KeeperService(keeperRepository);
  const keeperController = new KeeperController(keeperService);

  app.use('/api/keepers', createKeeperRouter(keeperController));

  app.get('/metrics', async (req, res) => {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  });

  app.get('/health', (req, res) => {
    res.status(200).json({
      status: 'ok',
      env: process.env.APP_ENV ?? 'local',
      timestamp: new Date().toISOString(),
    });
  });

  // --- MONTAGGIO DELLE ROTTE ---
  app.use('/api/animals', createAnimalRouter(animalController));
  app.use('/api/enclosures', createEnclosureRouter(enclosureController));
  app.use('/api/adoptions', createAdoptionRouter(adoptionController));

  // --- GESTIONE ERRORI (sempre per ULTIMI) ---
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

