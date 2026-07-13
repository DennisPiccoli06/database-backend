import { Router } from 'express';
import asyncHandler from '../middleware/asyncHandler.js';
import type AnimalController from '../controllers/AnimalController.js';

export default function createAnimalRouter(animalController: AnimalController): Router {
  const router = Router();

  router.get('/', asyncHandler(animalController.getAll));
  router.get('/:id/razione', asyncHandler(animalController.getRazione));
  router.get('/:id', asyncHandler(animalController.getById));
  router.post('/', asyncHandler(animalController.create));
  router.put('/:id', asyncHandler(animalController.update));
  router.delete('/:id', asyncHandler(animalController.delete));

  return router;
}
