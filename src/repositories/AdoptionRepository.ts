// src/repositories/AdoptionRepository.ts
import prisma from '../config/database.js';
import Adoption from '../models/Adoption.js';

export default class AdoptionRepository {
  async findAll(): Promise<Adoption[]> {
    const adoptions = await prisma.adoption.findMany();
    return adoptions.map((a) => Adoption.fromPrisma(a)!);
  }

  async findById(id: number): Promise<Adoption | null> {
    const adoption = await prisma.adoption.findUnique({
      where: { id },
    });
    return adoption ? Adoption.fromPrisma(adoption) : null;
  }

  async create(adoption: Adoption): Promise<Adoption> {
    const created = await prisma.adoption.create({
      data: {
        sponsorName: adoption.sponsorName,
        type: adoption.type,
        animalId: adoption.animalId,
      },
    });
    return Adoption.fromPrisma(created)!;
  }
}
