// The Nature of Code
// Daniel Shiffman
// http://natureofcode.com

// Evolution EcoSystem

// Creature class

// Create a "bloop" creature
class Bloop {
  constructor(l, dna_) {
    this.position = l.copy(); // Location
    this.health = 200; // Life timer
    this.xoff = random(1000); // For perlin noise
    this.yoff = random(1000);
    this.dna = dna_; // DNA
    // DNA will determine size and maxspeed
    // The bigger the bloop, the slower it is
    this.maxspeed = map(this.dna.genes[0], 0, 1, 15, 0);
    this.r = map(this.dna.genes[0], 0, 1, 0, 50);
    // Fenótipo de visão baseado no gene de visão adicionado
    this.vision = map(this.dna.genes[1] || 0.5, 0, 1, 30, 200);
  }

  run(foodSystem) {
    this.update(foodSystem);
    this.borders();
    this.display();
  }

  // Um bloop pode encontrar comida e comê-la
  eat(f) {
    let food = f.getFood();
    // Se estivermos tocando em algum objeto de comida
    for (let i = food.length - 1; i >= 0; i--) {
      let foodLocation = food[i];
      let d = p5.Vector.dist(this.position, foodLocation);
      // Se estivermos, aumentamos nossa força!
      if (d < this.r / 2) {
        this.health += 100;
        food.splice(i, 1);
      }
    }
  }

  // Em qualquer momento havia uma chance minúscula de reprodução (modelo antigo)
  // A reprodução sexual agora é tratada em world.js, pareando e realizando crossover

  // Método para atualizar a posição
  update(foodSystem) {
    // Percepção: procura a comida mais próxima dentro do raio de visão
    let velocity;
    let target = null;
    if (foodSystem) {
      const food = foodSystem.getFood();
      let minD = Infinity;
      for (let i = 0; i < food.length; i++) {
        const d = p5.Vector.dist(this.position, food[i]);
        if (d < this.vision && d < minD) {
          minD = d;
          target = food[i];
        }
      }
    }

    if (target) {
      // Perseguir em direção ao alvo
      const desired = p5.Vector.sub(target, this.position);
      desired.normalize();
      desired.mult(this.maxspeed);
      velocity = desired;
    } else {
      // Vagar usando ruído Perlin
      let vx = map(noise(this.xoff), 0, 1, -this.maxspeed, this.maxspeed);
      let vy = map(noise(this.yoff), 0, 1, -this.maxspeed, this.maxspeed);
      velocity = createVector(vx, vy);
    }

    this.xoff += 0.01;
    this.yoff += 0.01;
    this.position.add(velocity);
    // Saúde decai com o tempo
    this.health -= 0.2;
  }

  // Wraparound
  borders() {
    if (this.position.x < -this.r/2) this.position.x = width+this.r/2;
    if (this.position.y < this.r/2) this.position.y = height+this.r/2;
    if (this.position.x > width+this.r/2) this.position.x = -this.r/2;
    if (this.position.y > height+this.r/2) this.position.y = -this.r/2;
  }

  // Método de exibição
  display() {
    ellipseMode(CENTER);
    stroke(0, this.health);
    fill(0, this.health);
    ellipse(this.position.x, this.position.y, this.r, this.r);
    // Círculo de visão (fenótipo)
    noFill();
    stroke(0, 50);
    ellipse(this.position.x, this.position.y, this.vision * 2, this.vision * 2);
  }

  // Death
  dead() {
    if (this.health < 0.0) {
      return true;
    } else {
      return false;
    }
  }
}
