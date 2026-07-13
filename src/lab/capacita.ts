// src/lab/capacita.ts — si esegue con:  tsx src/lab/capacita.ts

class Animale {
  nome: string;

  constructor(nome: string) {
    this.nome = nome;
  }
}

type Constructor<T = object> = new (...args: any[]) => T;

const Nuotatore = <T extends Constructor>(Base: T) =>
  class extends Base {
    nuota(this: InstanceType<T> & { nome: string }): string {
      return `${this.nome} nuota`;
    }
  };

const Volatore = <T extends Constructor>(Base: T) =>
  class extends Base {
    vola(this: InstanceType<T> & { nome: string }): string {
      return `${this.nome} vola`;
    }
  };

const Scalatore = <T extends Constructor>(Base: T) =>
  class extends Base {
    arrampica(this: InstanceType<T> & { nome: string }): string {
      return `${this.nome} si arrampica`;
    }
  };

class Pinguino extends Nuotatore(Animale) {}
class Pappagallo extends Volatore(Animale) {}
class Anatra extends Volatore(Nuotatore(Animale)) {}
class Leone extends Animale {}
class Gorilla extends Scalatore(Animale) {}

console.log(new Pinguino('Pingu').nuota());
console.log(new Pappagallo('Rio').vola());
const anatra = new Anatra('Duck');
console.log(anatra.nuota(), '+', anatra.vola());

const leo = new Leone('Leo');
console.log('Il leone ha vola()?', typeof (leo as any).vola);
console.log('Il leone ha nuota()?', typeof (leo as any).nuota);
console.log('Il leone ha arrampica()?', typeof (leo as any).arrampica);

const gorilla = new Gorilla('Gerry');
console.log(gorilla.arrampica());
console.log('Il gorilla ha vola()?', typeof (gorilla as any).vola);
console.log('Il gorilla ha nuota()?', typeof (gorilla as any).nuota);
