// The Nature of Code
// Daniel Shiffman
// http://natureofcode.com

// Evolution EcoSystem

// The World we live in
// Has bloops and food

// Constructor
class World {
  constructor(num) {
    // Start with initial food and creatures
    this.food = new Food(num);
    this.bloops = []; // An array for all creatures
    for (let i = 0; i < num; i++) {
      let l = createVector(random(width), random(height));
      let dna = new DNA();
      this.bloops.push(new Bloop(l, dna));
    }
  }

  // Make a new creature
  born(x, y) {
    let l = createVector(x, y);
    let dna = new DNA();
    this.bloops.push(new Bloop(l, dna));
  }

  // Run the world
  run() {
    // Deal with food
    this.food.run();

    // Cycle through the ArrayList backwards b/c we are deleting
    for (let i = this.bloops.length - 1; i >= 0; i--) {
      // All bloops run and eat
      let b = this.bloops[i];
      b.run(this.food);
      b.eat(this.food);
      // If it's dead, kill it and make food
      if (b.dead()) {
        this.bloops.splice(i, 1);
        this.food.add(b.position);
      }
    }

  // Reprodução sexual via crossover: tentar parear bloops com visão mútua
  // Pequena probabilidade por frame para cada par elegível
    const offspring = [];
    for (let i = 0; i < this.bloops.length; i++) {
      for (let j = i + 1; j < this.bloops.length; j++) {
        const a = this.bloops[i];
        const b = this.bloops[j];
        const d = p5.Vector.dist(a.position, b.position);
        const withinMutualVision = d <= a.vision && d <= b.vision;
        if (withinMutualVision && random(1) < 0.00005) {
          // DNA do filho via crossover e mutação
          let childDNA = a.dna.crossover(b.dna);
          childDNA.mutate(0.01);
          // posiciona o filho próximo ao ponto médio dos pais
          let pos = p5.Vector.add(a.position, b.position).mult(0.5);
          // pequena variação aleatória para evitar sobreposição
          pos.add(createVector(random(-5, 5), random(-5, 5)));
          offspring.push(new Bloop(pos, childDNA));
          // opcional: custo de reprodução
          a.health -= 5;
          b.health -= 5;
        }
      }
    }
    // adiciona os filhos após a iteração para não interferir no pareamento
    for (const child of offspring) {
      this.bloops.push(child);
    }
  }
}