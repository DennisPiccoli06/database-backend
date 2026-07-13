// ============================================================================
//  Animal.ts  —  Il MODELLO DI DOMINIO "Animale" (una classe pura)
// ============================================================================
//  Differenza chiave:
//   - Il "model" di Prisma (schema.prisma) descrive la TABELLA del database.
//   - Questa classe Animal descrive l'animale nella LOGICA dell'app: dati +
//     comportamenti (validazione, regole, come si presenta verso l'esterno).
// ============================================================================

import type { Animal as PrismaAnimal } from '@prisma/client';

export interface AnimalInput {
  id?: number | null;
  name: string;
  species: string;
  age: number;
  weightKg?: number | null;
  enclosureId?: number | null;
}

export default class Animal {
  id: number | null;
  name: string;
  species: string;
  age: number;
  weightKg: number | null;
  enclosureId: number | null;
  _enclosure?: unknown;

  constructor({ id = null, name, species, age, weightKg = null, enclosureId = null }: AnimalInput) {
    this.id = id;
    this.name = name;
    this.species = species;
    this.age = age;
    this.weightKg = weightKg;
    this.enclosureId = enclosureId;
  }

  // --- COMPORTAMENTO 1: validazione ---
  validate(): string[] {
    const errors: string[] = [];

    if (!this.name || typeof this.name !== 'string') {
      errors.push("Il campo 'name' e' obbligatorio e deve essere una stringa.");
    }
    if (!this.species || typeof this.species !== 'string') {
      errors.push("Il campo 'species' e' obbligatorio e deve essere una stringa.");
    }
    if (!Number.isInteger(this.age) || this.age < 0) {
      errors.push("Il campo 'age' deve essere un intero >= 0.");
    }
    if (this.weightKg != null && (typeof this.weightKg !== 'number' || this.weightKg <= 0)) {
      errors.push("Il campo 'weightKg', se presente, deve essere un numero > 0.");
    }

    return errors; // vuoto = tutto ok
  }

  // --- COMPORTAMENTO 2: logica di dominio ---
  isAdult(): boolean {
    return this.age >= 2;
  }

  // --- COMPORTAMENTO 3: rappresentazione pubblica (la chiama res.json) ---
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      species: this.species,
      age: this.age,
      weightKg: this.weightKg,
      enclosureId: this.enclosureId,
      isAdult: this.isAdult(),
    };
  }

  // --- FACTORY: da riga del DB a istanza Animal (metodo statico) ---
  static fromPrisma(record: PrismaAnimal | null): Animal | null {
    if (!record) return null;
    const animal = new Animal({
      id: record.id,
      name: record.name,
      species: record.species,
      age: record.age,
      weightKg: record.weightKg,
      enclosureId: record.enclosureId,
    });
    return animal;
  }
}
