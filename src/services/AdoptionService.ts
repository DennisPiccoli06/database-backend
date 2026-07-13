import Adoption, { type AdoptionInput } from '../models/Adoption.js';
import type AdoptionRepository from '../repositories/AdoptionRepository.js';
import type AnimalRepository from '../repositories/AnimalRepository.js';
import type { Notifier } from '../notifiers/Notifier.js';
import { NotFoundError, ValidationError } from '../errors/AppError.js';
import { adoptionTypePerTipo } from '../adoptions/AdoptionType.js';

export default class AdoptionService {
  constructor(
    private adoptionRepository: AdoptionRepository,
    private animalRepository: AnimalRepository,
    private notifier: Notifier,
  ) {}

  async getAll(): Promise<Adoption[]> {
    return this.adoptionRepository.findAll();
  }

  async getById(id: number): Promise<Adoption> {
    const adoption = await this.adoptionRepository.findById(id);
    if (!adoption) {
      throw new NotFoundError(`Adozione con id ${id} non trovata.`);
    }
    return adoption;
  }

  async create(payload: AdoptionInput): Promise<Adoption> {
    const adoption = new Adoption(payload);
    const errors = adoption.validate();
    if (errors.length > 0) {
      throw new ValidationError(errors.join(' '));
    }

    const animal = await this.animalRepository.findById(adoption.animalId);
    if (!animal) {
      throw new NotFoundError(`Animale con id ${adoption.animalId} non trovato.`);
    }

    const created = await this.adoptionRepository.create(adoption);

    const adoptionType = adoptionTypePerTipo(adoption.type);
    const messaggio = adoptionType.messaggioPerSponsor(animal);
    this.notifier.invia(`Sponsor ${adoption.sponsorName}: ${messaggio}`);

    return created;
  }
}
