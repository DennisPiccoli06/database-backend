// ============================================================================
//  Keeper.ts  —  Il MODELLO DI DOMINIO "Guardiano"
// ============================================================================

import type { Keeper as PrismaKeeper, Animal as PrismaAnimal } from '@prisma/client';

export interface KeeperInput {
  id?: number | null;
  name: string;
  shift: string;
  animals?: unknown[] | null;
}

export default class Keeper {
  id: number | null;
  name: string;
  shift: string;
  animals: unknown[];

  constructor({ id = null, name, shift, animals = [] }: KeeperInput) {
    this.id = id;
    this.name = name;
    this.shift = shift;
    this.animals = animals ?? [];
  }

  // --- VALIDAZIONE ---
  validate(): string[] {
    const errors: string[] = [];

    if (!this.name || typeof this.name !== 'string') {
      errors.push("Il campo 'name' è obbligatorio e deve essere una stringa.");
    }
    if (!this.shift || typeof this.shift !== 'string') {
      errors.push("Il campo 'shift' è obbligatorio e deve essere una stringa.");
    }

    return errors;
  }

  // --- LOGICA DI DOMINIO ---
  getAnimalCount(): number {
    return this.animals ? this.animals.length : 0;
  }

  // --- RAPPRESENTAZIONE PUBBLICA ---
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      shift: this.shift,
      animalCount: this.getAnimalCount(),
      animals: this.animals?.map((a: any) => ({
        id: a.id,
        name: a.name,
        species: a.species,
      })),
    };
  }

  // --- FACTORY da Prisma ---
  static fromPrisma(record: (PrismaKeeper & { animals?: PrismaAnimal[] }) | null): Keeper | null {
    if (!record) return null;
    return new Keeper({
      id: record.id,
      name: record.name,
      shift: record.shift,
      animals: record.animals ?? [],
    });
  }
}
