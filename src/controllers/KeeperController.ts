import type { Request, Response } from 'express';
import type KeeperService from '../services/KeeperService.js';

export default class KeeperController {
  constructor(private keeperService: KeeperService) {}

  getAll = async (req: Request, res: Response): Promise<void> => {
    const keepers = await this.keeperService.getAll();
    res.status(200).json(keepers);
  };

  getById = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    const keeper = await this.keeperService.getById(id);
    res.status(200).json(keeper);
  };

  create = async (req: Request, res: Response): Promise<void> => {
    const created = await this.keeperService.create(req.body);
    res.status(201).json(created);
  };

  update = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    const updated = await this.keeperService.update(id, req.body);
    res.status(200).json(updated);
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    await this.keeperService.delete(id);
    res.status(204).send();
  };
}
