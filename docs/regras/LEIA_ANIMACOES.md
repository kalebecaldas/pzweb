# Animações

225 clipes em 11 GLB, todos para o mesmo esqueleto (Mixamo, ossos `mixamorig…`). Servem nos 3 personagens de `modelos/personagens/`. Os GLB daqui só têm movimento, sem malha.

**Para ver:** na pasta `2_VERSAO_WEB`, rode `python -m http.server 8000` e abra `http://localhost:8000/animacoes/visor.html`.

`LISTA_DE_ANIMACOES.csv` e `.json` dizem, para cada clipe: uso, duração, se repete, velocidade, origem, licença e se foi aprovado.

## Como usar no three.js
1. Carregue o personagem e o GLB do grupo. `mixer.clipAction(clipe)` funciona direto, porque os nomes dos ossos são iguais. O three.js tira os dois-pontos dos nomes sozinho.
2. **Andares ficam no lugar.** Mova o boneco pelo código e ajuste `timeScale = velocidade do boneco ÷ velocidade_m_s` da lista. Sem isso o pé escorrega.
3. **Só da cintura para cima.** Os clipes com "sim" nessa coluna não têm bacia nem pernas: toque por cima do andar.
4. **Clipe com deslocamento ou giro:** no fim, some esse valor à posição do boneco.
5. Misture 0,15 a 0,25 s entre clipes.

## Cenas de dois corpos
Mordida e agarrão na perna vêm em par, `_Player` e `_Zumbi`. Os dois começam no mesmo quadro, no mesmo ponto do chão e com o mesmo giro: a posição de cada um já está dentro do clipe. Mordida: cerca de 1,15 m entre eles neste esqueleto (1,03 m no original). Os corpos aqui são de outro tamanho, então **mão e boca podem ficar alguns centímetros fora**: corrija com IK nas mãos. Os quadros de contato estão em `dados_de_encaixe/`.

Agarrão na perna: `_E` e `_D` são o pé esquerdo e o direito; Frente e Longe é o lado para onde ele está virado.

## Arrombar porta
Distância do boneco ao plano da porta e quadro da batida (30 por segundo):

| Clipe | Distância | Batida |
|---|---|---|
| Arrombar_Chute | 1,75 m | 31 |
| Arrombar_ChuteDeNovo e ChuteAbre | 1,31 m | 24 |
| Arrombar_Marreta | 0,50 m | 50 |

## O que falta
- **Andar, trotar e correr sem arma.** Baixe no Mixamo, de graça, com a opção "In Place": *Walking*, *Slow Run*, *Running* e *Sprint*. Até lá, use os do rifle ou da pistola.
- **Andar de zumbi bom.** Os três `Z_Anda_provisorio` foram **reprovados** pelo Kalebe porque mancam e balançam demais. Os dois `Z_Anda_candidato` ele ainda não viu. Mostre opções a ele antes de fixar.
- **Correr contra a porta que não cede:** só no vídeo de prévia.
