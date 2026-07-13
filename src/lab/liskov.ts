// src/lab/liskov.ts — si esegue con:  tsx src/lab/liskov.ts

class Animale {
  nome: string;

  constructor(nome: string) {
    this.nome = nome;
  }

  verso(): string {
    return '...';
  }
}

class Leone extends Animale {
  verso(): string {
    return 'Ruggito!';
  }
}
class Lupo extends Animale {
  verso(): string {
    return 'Ululato!';
  }
}
class Pappagallo extends Animale {
  verso(): string {
    return 'Ciao ciao!';
  }
}
class Serpente extends Animale {
  verso(): string {
    return 'Sssss';
  }
}

function appelloMattutino(animali: Animale[]): void {
  for (const animale of animali) {
    console.log(`${animale.nome}: ${animale.verso()}`);
  }
}

console.log('--- Appello (sottotipi corretti) ---');
appelloMattutino([
  new Leone('Leo'),
  new Lupo('Lupin'),
  new Pappagallo('Rio'),
  new Serpente('Sly'),
]);

class PesceMuto extends Animale {
  verso(): string {
    throw new Error('I pesci non emettono versi!');
  }
}

console.log('--- Appello con un sottotipo che tradisce il contratto ---');
try {
  appelloMattutino([
    new Leone('Leo'),
    new PesceMuto('Nemo'),
    new Pappagallo('Rio'),
  ]);
} catch (e) {
  const err = e as Error;
  console.log('💥 Appello interrotto:', err.message);
}
