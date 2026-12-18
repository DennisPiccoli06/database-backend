// src/models/Adoption.ts
import type { Adoption as PrismaAdoption } from '@prisma/client';

export interface AdoptionInput {
  id?: number | null;
  sponsorName: string;
  type: 'base' | 'premium' | 'vip';
  animalId: number;
  createdAt?: Date | null;
}

export default class Adoption {
  id: number | null;
  sponsorName: string;
  type: 'base' | 'premium' | 'vip';
  animalId: number;
  createdAt: Date | null;

  constructor({ id = null, sponsorName, type, animalId, createdAt = null }: AdoptionInput) {
    this.id = id;
    this.sponsorName = sponsorName;
    this.type = type;
    this.animalId = animalId;
    this.createdAt = createdAt;
  }

  validate(): string[] {
    const errors: string[] = [];
    if (!this.sponsorName || typeof this.sponsorName !== 'string') {
      errors.push('sponsorName è obbligatorio e deve essere una stringa');
    }
    if (!['base', 'premium', 'vip'].includes(this.type)) {
      errors.push('type deve essere "base", "premium" o "vip"');
    }
    if (!this.animalId || typeof this.animalId !== 'number') {
      errors.push('animalId è obbligatorio e deve essere un numero');
    }
    return errors;
  }

  toJSON() {
    return {
      id: this.id,
      sponsorName: this.sponsorName,
      type: this.type,
      animalId: this.animalId,
      createdAt: this.createdAt,
    };
  }

  static fromPrisma(record: PrismaAdoption | null): Adoption | null {
    if (!record) return null;
    return new Adoption({
      id: record.id,
      sponsorName: record.sponsorName,
      type: record.type as 'base' | 'premium' | 'vip',
      animalId: record.animalId,
      createdAt: record.createdAt,
    });
  }
}
