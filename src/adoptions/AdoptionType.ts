// src/adoptions/AdoptionType.ts
// Ogni tipo di adozione è una classe che estende una base comune.
// Applicando Open/Closed: aggiungere un nuovo tipo = aggiungere una classe, non modificare le altre.

import type Animal from '../models/Animal.js';

export class AdoptionType {
  messaggioPerSponsor(animal: Animal): string {
    throw new Error('Implementami in una sottoclasse');
  }
}

export class AdozioneBase extends AdoptionType {
  messaggioPerSponsor(animal: Animal): string {
    return `Grazie per aver adottato a distanza ${animal.name}! Riceverai aggiornamenti mensili.`;
  }
}

export class AdozionePremium extends AdoptionType {
  messaggioPerSponsor(animal: Animal): string {
    return `🌟 Grazie per l'adozione Premium di ${animal.name}! Riceverai video esclusivi settimanali e una videochiamata trimestrale.`;
  }
}

export class AdozioneVip extends AdoptionType {
  messaggioPerSponsor(animal: Animal): string {
    return `👑 Grazie per l'adozione VIP di ${animal.name}! Accesso prioritario e tour privato allo zoo.`;
  }
}

// Mappa: a ogni tipo di adozione, la sua classe.
const PER_TIPO: Record<string, AdoptionType> = {
  base: new AdozioneBase(),
  premium: new AdozionePremium(),
  vip: new AdozioneVip(),
};

export function adoptionTypePerTipo(type: string): AdoptionType {
  return PER_TIPO[type] ?? new AdozioneBase(); // default sensato
}
