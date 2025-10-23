# DNA Project SI – Ecosystem Evolution

Baseado no exemplo Evolution Ecosystem do The Nature of Code, com as seguintes extensões:

- Novo gene no DNA: alcance de visão (genes[1]).
- Fenótipo: círculo de visão desenhado ao redor de cada agente.
- Ambiente parcialmente observável: os bloops perseguem a comida quando ela entra no raio de visão; caso contrário, vagam com ruído Perlin.
- Reprodução por crossover: cruzamento entre pares que estejam dentro do alcance de visão um do outro. O DNA do filho é uma combinação dos genes dos pais, com pequena chance de mistura e mutação.

## Como executar

1. Abra o arquivo `index.html` diretamente no navegador (p5.js via CDN).
2. Observe os agentes caçando comida e reproduzindo por crossover.
3. Clique/arraste com o mouse para adicionar novos agentes.

## Parâmetros principais

- genes[0]: trade-off tamanho/velocidade (como no original). Tamanhos maiores são mais lentos.
- genes[1]: alcance de visão mapeado ~30 a 200 px.
- Probabilidade de crossover por par elegível por frame: ~0.00005 (calibrada para taxa semelhante ao original asexual).
- Mutação: 1% por gene após crossover.

## Arquivos alterados

- `dna.js`: adicionado gene de visão; método `crossover(partner)`.
- `bloop.js`: visão como fenótipo, perseguição da comida no raio de visão; desenho do círculo de visão; reprodução assexual removida.
- `world.js`: reprodução sexual por pares dentro da visão mútua; `run()` agora passa o sistema de comida para cada bloop.

## Licença

Este projeto é distribuído sob a licença MIT. Consulte o arquivo `LICENSE` para obter o texto completo da licença.

