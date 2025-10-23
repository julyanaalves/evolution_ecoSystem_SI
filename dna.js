// Evolution EcoSystem
// Daniel Shiffman <http://www.shiffman.net>

// Class to describe DNA
// Has more features for two parent mating (not used in this example)


// Constructor (makes a random DNA)
class DNA {
  constructor(newgenes) {
    if (newgenes) {
      this.genes = newgenes;
    } else {
      // A sequência genética adiciona mais um gene para a visão
      // DNA é uma série de valores de ponto flutuante aleatórios entre 0 e 1 (!!)
      // genes[0] -> tamanho/velocidade (como o original)
      // genes[1] -> alcance de visão
      this.genes = new Array(2);
      for (let i = 0; i < this.genes.length; i++) {
        this.genes[i] = random(0, 1);
      }
    }
  }

  copy() {
    // should switch to fancy JS array copy
    let newgenes = [];
    for (let i = 0; i < this.genes.length; i++) {
      newgenes[i] = this.genes[i];
    }

    return new DNA(newgenes);
  }

  // Based on a mutation probability, picks a new random character in array spots
  mutate(m) {
    for (let i = 0; i < this.genes.length; i++) {
      if (random(1) < m) {
        this.genes[i] = random(0, 1);
      }
    }
  }

  // Crossover entre dois sequências de DNA (crossover uniforme)
  // Retorna um novo DNA filho combinando genes de ambos os pais
  crossover(partner) {
    let childGenes = [];
    let maxLen = Math.max(this.genes.length, partner.genes.length);
    for (let i = 0; i < maxLen; i++) {
      const a = this.genes[i % this.genes.length];
      const b = partner.genes[i % partner.genes.length];
      // 50/50 escolha ou média com pequena probabilidade de mistura para variabilidade
      if (random(1) < 0.5) {
        childGenes[i] = a;
      } else {
        childGenes[i] = b;
      }
      // pequena chance de mistura para encorajar características intermediárias
      if (random(1) < 0.1) {
        childGenes[i] = (a + b) / 2.0;
      }
    }
    return new DNA(childGenes);
  }
}