> Cópia de 23/12/2026, escrita para a versão Unreal. Pode citar arquivos que não estão aqui. Onde discordar do LEIA_PRIMEIRO.md, vale o LEIA_PRIMEIRO.

# Regras: mãos, corpo e queda

Regras de jogo confirmadas pelo Kalebe. Valem para o player novo e para tudo que vier depois.
Origem: conversa de 20/12/2026 (outra conta, coordenadora, 03:15–03:19 UTC, "PERFEITO! você entendeu a proposta do jogo")
e pedidos de 20/12 nesta conta.

## Mãos são um recurso

- Nada aparece do nada: tudo que o personagem usa ocupa um lugar real (mão, coldre, bandoleira, bolso, mochila)
  e leva tempo e animação para sair de lá. Peso e volume contam.
- Sem coldre, a pistola fica na mão até soltar (G) ou achar um coldre. Aquela mão fica ocupada: não abre porta,
  não pega outra coisa.
- O que está preso no corpo (coldre, bandoleira) fica com ele. O que está na mão pode cair.

## Coldre equipa na hora (mudado em 21/12)

- Pegou o coldre: depois de pegar, ele já fica preso na coxa direita, sem animação de vestir. É a exceção
  que o Kalebe escolheu à regra de que nada aparece do nada.
- A pistola pega com as animações novas **fica na mão**, mesmo com coldre. A tecla 1 guarda.
- O rifle pego vai direto para o peito, na bandoleira.

## Guardar a pistola com ela na mão esquerda

- A pistola na mão esquerda passa primeiro para a direita, com movimento visível (as mãos se encontram
  na frente do peito), e só então a direita guarda no coldre com a animação normal. Nunca pula direto da esquerda
  para o coldre.

## Arma na mão: abaixada ou mirando

- Pegou a arma do chão ou da mesa (sem coldre): ela fica na mão com o **braço abaixado**. Sem animação de saque,
  porque não saiu de lugar nenhum do corpo.
- Só levanta para a mira no clique esquerdo. Esse clique não atira; os seguintes atiram.
- Sacou do coldre ou da bandoleira (clique, 1 ou 2): aí sim entra a animação de saque e ela já sai mirando.
- Vestir o coldre: só os braços se mexem (as duas mãos levam o coldre até a coxa). O tronco não dobra e a mão não
  passa por trás das costas.

## Mira e ritmo

- Andando e no trote (correr médio): com a arma levantada, o corpo segue o cursor e ele anda de costas, de lado e na diagonal.
- Corrida rápida: **sem mira**. O corpo todo, tronco incluído, vai para onde ele está correndo. O rifle vai para a
  bandoleira; a pistola sem coldre continua na mão, abaixada (é o caso que pode cair no tropeço).

## Tropeço e queda (futuro)

Correr com a arma na mão (sem coldre) e a bolsa pesada é escolha arriscada; o coldre e uma bolsa organizada existem
para evitar isso. Se ele tropeçar e cair, cada consequência tem chance que depende da situação:

- **A arma escapa da mão** e cai no chão, a alguns metros, na direção da queda. Ele precisa ir até ela e pegar
  com animação. Com zumbi perto, é o momento mais tenso.
- **Disparo acidental** ao bater no chão: raro, só se ela estava destravada. O barulho atrai zumbis.
- **Bolsa cheia pesa contra ele:** mais chance de tropeçar (peso + corrida) e levantar demora mais.
- **A bolsa pode abrir ou rasgar** se estiver mal fechada ou gasta, espalhando itens; frágeis podem quebrar
  (garrafa, ovos, remédio de vidro).
- **Dano no corpo:** ralado ou torção, mais lento por um tempo. Cair de cara machuca mais.
- **Barulho da queda** atrai zumbis próximos.
- **Tempo no chão:** vulnerável até levantar; um zumbi pode alcançar e agarrar.

Correndo rápido com a pistola sem coldre ela vai abaixada na mão; é aí que o tropeço a derruba.

## Pegada de arma (regra para toda arma nova)

Toda arma segurada com as mãos tem a **própria pegada**, calculada fora do jogo e gravada. O jogo não calcula colisão de dedo em tempo real; só aplica a pose por cima de qualquer animação.

1. Exportar a malha da arma, a pele das mãos e a pose-molde (`dump.json`), com onde cada mão segura.
2. `Scripts/pz_pegada_resolver.py` (Blender): assenta a palma e dobra cada dedo, junta por junta, até encostar na malha sem atravessar. A mão do gatilho só translada (girá-la desviaria o cano). `teto_polegar` impede o polegar da mão de apoio de subir até a mira.
3. `Scripts/pz_pegada_gravar.py` (Unreal): grava os dedos em `Anim/Weapons/Grips/A_PZ_Grip_<Arma>`.
4. Nos dados do item (`UPZItemData`, categoria Pegada): `GripPose`, `GripRightHandInGun`, `GripLeftHandInGun`.
5. Aprovar só depois de conferir de perto dos dois lados. Meta: penetração abaixo de 1 cm, sem nada visível.

Rifle (21/12): mão do gatilho 0,1 cm, mão de apoio 0,6 cm (um ponto na dobra do indicador).
Pistola (21/12): mão do gatilho 0,1 cm, mão de apoio 0,1 cm. A mão do gatilho entra como obstáculo para a de apoio (`apoio_na_mao`), medindo mão contra mão nos dois sentidos (testar só um deixava dedos entrarem 1,8 cm).

## Duas armas longas (21/12, testado no laboratório; falta o teste do Kalebe)

- O personagem leva duas armas longas: uma no peito (bandoleira) e outra nas costas.
- Pegando a segunda: a da frente vai para as costas, com as mãos livres ele pega a nova, que fica no peito.
- Tecla **3** troca: a mão leva a da frente para as costas e volta com a outra. Sem arma nas costas, só manda para lá;
  sem arma na frente, saca a das costas. (Escolha do Claude a partir do pedido; o Kalebe pode mudar.)
- Terceira arma longa: fica nas mãos.
- Clipe: Mixamo "Grab Rifle And Put Back" (`Scripts/pz_duas_armas.py` monta e liga ao rifle).
- Encaixes: `Scripts/pz_encaixe_armas_longas.py`. Teste: `Scripts/test_duas_armas.py`. Alça das costas: `PZRifleSling.cpp` (`UpdateBackSling`). Jogo leve 1280x720 (`Scripts/test_duas_armas_game.py`): 117 FPS de média, p95 9,3 ms, um pico de 107 ms.
