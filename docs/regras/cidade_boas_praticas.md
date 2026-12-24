> Cópia de 23/12/2026, escrita para a versão Unreal. Pode citar arquivos que não estão aqui. Onde discordar do LEIA_PRIMEIRO.md, vale o LEIA_PRIMEIRO.

# Como construir a cidade (padrão de estúdio)

Este arquivo é regra do projeto. Toda sessão que mexer em mapa, prédio, cerca ou cidade lê isto antes.
Kit e ferramenta: `Scripts/pz_kit/pz_kit.py`. Skill relacionada: `pz-map`, `pz-iso-camera`.

## A ideia central: duas camadas

Estúdio não monta cidade de jogo direto com a arte bonita. Monta em duas camadas que ficam no mesmo lugar:

1. **Camada de jogo (blockout / greybox).** Peças simples do kit, em medidas fixas numa grade. Elas têm a colisão, a travessia (pular, escalar), as tags de zumbi e a oclusão da câmera. O jogo é testado e balanceado só com elas.
2. **Camada de arte (capa / skin).** Malhas bonitas colocadas por cima, com a mesma pegada da peça. Só visual: sem colisão própria complexa, sem lógica. Quando a capa entra, a peça de jogo fica invisível no jogo (`HiddenInGame`), mas continua lá dando colisão e travessia.

Por isso o jogador e o zumbi se comportam igual na casa cinza e na casa decorada. Trocar a arte nunca quebra o gameplay.

## A grade

| Regra | Valor |
|---|---|
| Unidade | 1 uu = 1 cm |
| Grade de encaixe (snap) | 50 cm. Módulo base 100 cm |
| Altura do andar | 300 cm (piso a piso) |
| Espessura da parede | 20 cm, centrada na linha da grade |
| Pivô | peças lineares: no começo da peça, no chão, na linha da grade. Piso/telhado: canto |
| Rotação | só 0/90/180/270 no yaw |
| Vão de porta | 100 x 220 cm |
| Janela | peitoril 90 cm, vão 100 x 120 cm |
| Rua | 800–1200 cm. Calçada 200 cm. Lote residencial 1200–1600 cm de frente |

Nunca escale uma peça de arte de forma não uniforme para "caber". Se a medida não bate, falta uma peça no kit.

## As peças e o que cada uma faz

| Peça | Medida (C x E x A) | Jogador | Zumbi | Tags |
|---|---|---|---|---|
| Cerca baixa | 200 x 10 x 100 | pula (vault) | escala e tomba | `PZFence`, `PZKit` |
| Mureta | 200 x 20 x 120 | pula (vault) | escala e tomba | `PZFence`, `PZKit` |
| Muro alto | 200 x 20 x 220 | escala (mantle) | bloqueia | `PZKit` |
| Parede | 100/200/400 x 20 x 300 | bloqueia | bloqueia | `PZKit`, `PZWall` |
| Parede com porta | 200 x 20 x 300, vão 100x220 | passa pelo vão | passa | `PZKit`, `PZWall` |
| Parede com janela | 200 x 20 x 300, peitoril 90 | bloqueia por enquanto | bloqueia | `PZKit`, `PZWall`, `PZWindow` |
| Piso | 400 x 400 x 20 | anda | anda | `PZKit` |
| Telhado | laje sobre o prédio | – | – | `PZKit`, `PZRoof` |

Limites que o código já usa (não mude sem mudar o código):
- Zumbi só escala peça com tag `PZFence` e altura entre 35 e 150 cm (`APZZombie::TryClimbFence`).
- O jogador (travessia do Game Animation Sample) só pula/escala atores `LevelBlock_Traversable`. Por isso cerca, mureta e muro alto do kit **são** `LevelBlock_Traversable`.
- Janela: pular janela precisa de animação própria (fase futura). Até lá ela bloqueia.

## Prédio

Cada prédio entrável é um `APZBuilding` com:
- `Interior`: caixa do tamanho do interior (oclusão sabe quando o jogador está dentro);
- `Walls`: todas as paredes do prédio;
- `Roofs`: telhado.

Sem isso o telhado não some quando o jogador entra. O kit monta isso sozinho (`build_house`, `build_two_story_house`).

Andares: piso a piso 320 cm (parede 300 + laje 20). Um `APZBuilding` cobre a casa toda; cada peça pertence ao andar onde começa.
Com o jogador dentro, tudo acima do andar dele some (continua fazendo sombra). Nome de cômodo e móveis vão em `FloorProps`
(nunca ficam transparentes, só somem quando estão num andar acima). Escada: degraus de 20 x 28 cm, 1 m livre no pé, guarda-corpo na abertura.

## Desempenho (o que estúdio faz para cidade vista de cima)

- **World Partition** no mapa grande da cidade. Células de 128–256 m para cidade densa (a câmera de cima vê pouco). Loading range curto. Nada "Always Loaded" além de game mode, luz e céu.
- **Data Layers** para variações (cidade intacta, destruída, neve).
- **Level Instance por quarteirão/prédio** (prefab). Edita uma vez, repete pela cidade.
- **Packed Level Actor** só para a camada de arte (vira instâncias, menos draw calls). A camada de jogo continua como atores normais, porque tem lógica.
- **Instancing**: peças repetidas (cerca, poste, lixo, grama) como ISM/HISM ou Foliage. Nunca mil StaticMeshActors iguais.
- **HLOD** ligado: quarteirões distantes viram uma malha só. Com câmera de cima, um nível de HLOD costuma bastar.
- **Nanite** em malhas opacas de arte (paredes, carros, prédios). Não em translúcido nem folhagem com máscara pesada.
- **Cull distance** (Cull Distance Volume) em props pequenos: lixo, garrafa, vaso some cedo.
- **Materiais**: um material mestre por família (parede, chão, metal, vidro, vegetação) e só Material Instances. Trim sheets e atlas para fachadas. Sujeira por Decal ou camada de vértice, não textura única por casa.
- **Texturas**: 1K para props, 2K para peças grandes e fachadas, 4K só exceção justificada. Virtual Texture / streaming ligado.
- **Colisão**: simples (caixas) na camada de jogo. Malha de arte sem colisão complexa.
- **Luz**: Lumen com cuidado; interiores fechados precisam de luz local barata. Teste sempre com a câmera do jogo.
- **Medir antes de otimizar**: `stat unit`, `stat gpu`, `stat scenerendering` (draw calls) e Unreal Insights no laboratório e na cidade.

## Fluxo de trabalho

1. Desenhe o quarteirão como layout (planta). Teste a rota, fuga, loot e zumbi.
2. Monte com o kit (`pz_kit.py`). Jogue no laboratório.
3. Ajuste até o gameplay estar bom. Só então arte.
4. Capa: modele a arte (Blender ou pack) **na mesma grade e pivô**. Coloque por cima, marque a peça de jogo `HiddenInGame`.
5. Empacote a arte em Packed Level Actor, transforme o quarteirão em Level Instance e distribua pela cidade em World Partition.
6. Gere HLOD, meça, corrija.

## Proibido

- Colocar colisão e lógica dentro da malha de arte.
- Peça fora da grade ou girada em ângulo quebrado.
- Escala não uniforme em arte.
- Textura 4K em prop pequeno, material único por objeto.
- Testar só no editor parado: sempre jogar no laboratório com a câmera do jogo.
