# Project Zombie na web: leia primeiro

Esta pasta tem tudo que a outra IA precisa para fazer a versão web do jogo. Ela não depende de nenhuma outra pasta nem de internet, fora o three.js.

## Kalebe: como usar
1. Copie a pasta inteira `2_VERSAO_WEB` para o outro computador.
2. Abra a outra IA **com acesso a essa pasta**.
3. Cole o texto abaixo.

### Prompt para colar

```text
Você vai criar a versão web do meu jogo, o Project Zombie, usando a pasta 2_VERSAO_WEB que está aberta aqui.

Eu não sou programador. Fale comigo em português simples e curto, decida os detalhes técnicos e me mostre o jogo rodando a cada etapa.

Antes de escrever código:
1. Leia LEIA_PRIMEIRO.md inteiro, depois mapa_irvington/GUIA_DO_MAPA.md e animacoes/LEIA_ANIMACOES.md.
2. Rode mapa_irvington/exemplo_threejs e animacoes/visor.html para ver o que já funciona.
3. Me diga em poucas linhas o que entendeu e como vai fazer a etapa 1.

Regras:
- Crie o jogo numa pasta nova chamada jogo_web. Não altere nem apague nada da 2_VERSAO_WEB.
- Use TypeScript, Vite e three.js, a não ser que tenha um motivo forte. Se tiver, me explique antes.
- O mapa é o de Irvington que está na pasta, na mesma escala e nas mesmas posições. Não invente outro.
- Use os modelos, animações e números da pasta. O que não existir, faça simples e me avise.
- Siga as etapas na ordem. Faça só a etapa 1 agora: um quarteirão jogável, o quarteirão 4.
- Cada etapa termina com o jogo rodando no navegador, a 60 quadros por segundo, e com você dizendo o que testou e o que não testou. Só siga depois que eu aprovar.
- "Decidido" não muda sem me perguntar. "Sugestão" você pode ajustar. "Depois" não entra agora.
- Separe regras, dados e desenho na tela. Pense desde o início em mais de um jogador, mas não faça a parte online agora.
- Não use recurso pago nem arquivo sem licença clara. Coloque os créditos de LICENCAS_E_CREDITOS.md no jogo.

Comece.
```

---

# Para a IA que vai fazer o jogo

## O jogo
Sobrevivência zumbi hardcore, visto de cima, em mundo aberto, inspirado em Project Zomboid e com visual realista. Fica numa cidade real, Irvington, Kentucky, em escala 1:1. A versão principal é feita na Unreal; esta é uma experiência em paralelo.

Ideias que guiam tudo:
- **Imersão primeiro.** Todo item sai de um lugar real, com gesto e tempo. Nada aparece do nada.
- **"Você não luta contra a horda, você sobrevive ao peso dela."**
- **O mundo não para.** Inventário, menu e curativo acontecem com o tempo correndo.
- **As mãos são um recurso.** O que está na mão ocupa a mão.

## O que há na pasta

| Pasta | Conteúdo |
|---|---|
| `mapa_irvington/` | Cidade, casas em 3D, guia e exemplo que funciona |
| `animacoes/` | 225 animações em GLB, lista e visor |
| `modelos/` | 3 personagens e 9 objetos em GLB |
| `dados/` | Itens, zumbis, jogador, comandos, atributos e todos os ajustes do jogo, em JSON e CSV |
| `regras/` | Regras por assunto, em texto, e o simulador dos menus dos itens |
| `planos/` | Cópia dos planos. Foram escritos para a Unreal |
| `texturas/` | Asfalto, terra, grama e reboco |
| `imagens/`, `videos/` | Como o jogo é hoje e as animações aprovadas |
| `ferramentas/regras_em_codigo/` | Contas do jogo em C++, para ler e refazer em TypeScript |
| `FICOU_DE_FORA.md` | O que não está aqui, por quê, e o que usar no lugar |
| `LICENCAS_E_CREDITOS.md` | O que pode, o que não pode e os créditos |

**Se dois arquivos discordarem:** vale este, depois `dados/`, depois `regras/`, e por último `planos/`.

## Etapas
Cada etapa roda no navegador e é aprovada pelo Kalebe antes da próxima.

1. **Um quarteirão jogável.** Quarteirão 4 com ruas, calçadas, 8 casas e 2 lojas em caixa. Boneco andando, trotando e correndo para onde o cursor aponta. Câmera de cima que gira e aproxima. Paredes e cercas bloqueiam. *Pronto quando:* dá para andar por todo o quarteirão sem atravessar nada e a vista de cima bate com `vista_de_cima_quarteirao_4.png`.
2. **Entrar em casa.** Portas que abrem de verdade, telhado que some, paredes da frente rebaixadas, escada do sobrado. *Pronto quando:* dá para entrar em todos os cômodos.
3. **Mãos e itens.** Pegar pela altura do item, largar, bolsos, mochila, inventário.
4. **Armas.** Pistola, rifle, mira, tiro, carregador trocado e enchido bala por bala.
5. **Um zumbi.** Ouve, vê, dá a volta na parede, agarra, morde, cai, levanta e morre só com tiro na cabeça. Depois, os 5 tipos.
6. **Vida.** Dano, sangramento, curativo, mancar, desmaio, morte e recomeço. Agarrão na perna.
7. **Horda.** 30, depois 100 zumbis, abrir caminho e trombada. População do mapa.
8. **Portas em perigo.** Zumbi quebrando porta e os jeitos de arrombar.
9. **Cidade.** Os 31 quarteirões da primeira parte, depois o resto, carregando por perto.
10. **Salvar** no navegador.

Fome, sede, sono, móveis usáveis e mais jogadores vêm depois disso.

---

# Regras

**[D]** decidido pelo Kalebe. **[S]** sugestão, pode ajustar. **[Depois]** não faça agora. Os números sem marca são os que o jogo usa hoje; siga-os e deixe todos num arquivo de ajustes.

## Movimento
- [D] Três ritmos, trocados no Shift: andar 2,0 m/s, trote 5,0, corrida 7,0. Agachado 2,25, ou 3,0 com Shift.
- [D] A corrida cresce aos poucos (1,2 s). O fôlego é 100: gasta 8 por segundo e volta 10 por segundo depois de 1 s. Zerou, só corre de novo com 30.
- [D] Correr é raro e perigoso: faz barulho, tropeça e não deixa atirar.
- [D] Sem arma, para olhar o cursor: até 25° vira a cabeça, até 70° o tronco, depois o corpo. Mirando, o corpo inteiro vira, no tempo dele.
- [D] Tropeço só na corrida rápida, e segurando Espaço ele não cai. Andando ou no trote, só encosta a mão na parede; em sofá e objeto baixo, sem mão.
- Peso: até 8 kg não muda nada. Com 30 kg, anda a 70%, gasta 2,5 vezes mais fôlego e tropeça 3 vezes mais.

## Mãos e corpo
- [D] Ao cair ou ser agarrado, solta o que está na mão. O que está preso ao corpo fica.
- [D] Pistola no coldre da coxa direita; sem coldre, fica na mão. Rifle na bandoleira, no peito. Pode ter um segundo rifle nas costas; a tecla 3 troca.
- [D] A animação de pegar depende da altura: chão até 45 cm, mesa de 45 a 105, alto acima disso. Andando, usa o gesto de quem está andando. Mão direita ocupada, pega com a esquerda.

## Inventário
- [D] O item precisa caber por **comprimento, peso e volume**, nessa ordem. Arma longa não cabe em mochila.
- 4 bolsos. Bolsas de 5, 15 e 30 kg (10, 25 e 55 litros). Itens em `dados/itens.json`.
- [D] Q guarda o que está na mão. Tab abre o inventário, com arrastar.
- [D] **Segurar E:** puxa a mochila para o lado (cerca de 1 s). Cada E joga um item dentro (cerca de 0,5 s) e ele anda a 1,5 m/s. Segurar E de novo devolve às costas. Correr, sacar arma, cair ou ser agarrado também devolve.
- [D] Uma bolsa em cada mão, além da das costas. Com bolsa na esquerda, a direita pega e guarda nela. Para usar a das costas, larga a da mão. [S] Com as duas mãos ocupadas, não saca arma nem abre porta.

## Menu dos itens (aprovado em 23/12)
- [D] Clique direito num item, mesmo longe e sem arma na mão: abre o menu, o boneco anda até lá e faz. Imagem em `imagens/telas/Menu_botao_direito.jpg`.
- [S] Tecla de movimento cancela. O que não dá para fazer aparece apagado, com o motivo.
- [D] O menu depende do estado do item. Ordem dos passos no simulador: `regras/menus_dos_itens/index.html`.
- [D] A bolsa largada para fazer algo volta sozinha para a mão no fim.

## Munição e tiro
- [D] Cada bala conta. Recarregar é **trocar de carregador**, e o que sai leva as balas que tinha. Encher é bala por bala, 0,9 s cada.
- [D] Sobra da caixa: uma chave no menu escolhe guardar ou deixar no chão, e o jogo lembra a última escolha.
- [D] Sem número de balas na tela. O número exato só aparece se ele contou ou encheu aquele carregador.
- Pistola 15 balas, rifle 30. Trocar leva perto de 0,6 e 0,7 s.
- [D] O tiro sai na direção do cano. A habilidade define o círculo de erro; mirar na cabeça com habilidade baixa não pode ser vantagem.

## Zumbis
- [D] 5 tipos, que mudam só o movimento. **Nenhum corre.** Velocidades e animações em `dados/zumbis.json`.
- [D] Só morre com tiro na cabeça, na hora, com o corpo mole. Em outro lugar ele reage ou cai e levanta.
- Vê até 15 m num cone de 65° para cada lado, e sente a 1,8 m. Ouve o andar a 3,5 m, trote a 9, corrida a 15 e tiro a 40. Parede corta o som pela metade. Perde de vista depois de 6 s.
- [D] Dá a volta em paredes. Ao chegar, ergue os braços e segura 1 s antes de agarrar.
- [D] Apertar E várias vezes solta. A cena da mordida tem dois lados que precisam encaixar: veja `animacoes/LEIA_ANIMACOES.md`.

## Horda
- [D] O grupo segue um líder, com andares variados.
- [D] Andando, o player abre caminho com as mãos: passa a 75% da velocidade por 1 zumbi, 55% por 2 e 10% por 3 ou mais.
- [D] Correndo rápido vira trombada: 1 zumbi cambaleia ou cai (40%), 2 ou mais param o player, que pode cair (25%). O Kalebe quer que **os dois corpos girem com a batida, e mais quanto maior a velocidade**. Isso ainda não está pronto na Unreal; o vídeo em `6_ainda_sem_aprovacao` é a versão antiga.
- [D] População no estilo do Project Zomboid: não renasce, o barulho junta gente, grupos de 4 a 20 migram, 3 hordas andam por trilhos e rodovia. Longe, o zumbi é só um número; perto, vira boneco.

## Ferimentos
- [D] Vida 100. Mordida tira 20 e sangra 0,5 por segundo por 20 s. Abaixo de 45 anda ferido. Abaixo de 15 desmaia por 12 s e acorda com 28. O segundo desmaio mata, e um zumbi em cima do desmaiado também.
- [D] Curativo em 4 lugares: 2 braços e 2 pernas. Leva 3,8 s.
- [D] **Agarrão na perna:** zumbi caído segura o pé. Ele tenta andar a 35 cm/s, morde em 2 s e de novo a cada 3 s; E chuta. Perna mordida manca, a 60% da velocidade, até tratar.

## Portas e arrombamento
- [D] Porta abre para um lado só e ninguém atravessa. Dá para tocar de longe (2 m) e abrir sem parar de andar. Entreaberta, ele empurra a folha com o corpo.
- Abre 95°, 200° por segundo. Porta interna tem 60 de vida; cada golpe de zumbi tira 10, a cada 1,4 s.
- [D] **Quatro animações aprovadas:** entrar correndo, correr e não ceder (ele cai), chute e marreta. Dependendo da porta, correr não funciona.
- [S] Quantos golpes cada porta aguenta: `regras/arrombar_porta_numeros_sugeridos.md`.

## Câmera e casa
- [D] Vista de cima inclinada, que gira em volta do boneco: arrastar com o botão do meio, setas, ou Z para 90°. Rodinha aproxima.
- [D] Dentro de casa, as paredes da frente viram mureta de 35 cm, as portas ficam inteiras e os cômodos que ele não vê escurecem. Referência: `imagens/camera_dentro_de_casa/`.
- Atrás da casa, por fora, o que cobre o boneco fica quase transparente.

## Cidade
- [D] Irvington igual ao mapa, com 5 plantas de casa e um modelo de cada prédio especial. Sem modelo, caixa do tamanho certo com o nome.
- [D] Primeira parte: centro e bairro oeste, 31 quarteirões. O resto só por fora no começo.
- [Depois] Cidade que se deteriora com os dias; barricadas; vidro que quebra.

## Atributos
- [D] 5 do corpo (força, condicionamento, equilíbrio, destreza, sangue-frio) e 15 perícias. Entram depois das etapas 1 a 9. Página com simulador: `regras/mapa_de_habilidades.html`.
- As fichas em `regras/atributos.md` e nos CSV são uma versão anterior, com 4 aptidões. Onde discordarem, vale o mapa de habilidades.

## Tela
- [D] A do jogo é limpa: sem barra de vida, sem munição, sem minimapa. Avisos discretos só quando importam. Outra tela, só para desenvolvimento, mostra os números (F10).
- [D] Tudo de aparência (cores, letras, tamanhos) num arquivo só, porque ele vai querer mudar.

## Depois
Fome, sede, sono e higiene; móveis usáveis e fila de ações no estilo The Sims; infecção; corpo a corpo; carregar madeira e peso com equilíbrio; roupas; horta; corpos que apodrecem; canhoto; mais jogadores.

---

# O que muda na web
- **Peso.** Baixe só o necessário: carregue animações por grupo e o mapa por quarteirão. Meta de até 30 MB para começar a jogar. Comprima os GLB (meshopt) e as texturas (KTX2).
- **Muitos zumbis.** Cada boneco animado custa caro no navegador. Comece com 30 perto. Mais longe, anime com menos quadros por segundo; bem longe, só ponto no mapa. Para chegar a 100 ou mais, use animação gravada em textura com malhas instanciadas.
- **Animação.** O jogo da Unreal escolhe a pose por busca (motion matching). Na web, use mistura simples: parado, andar, trote e corrida pela velocidade, e gestos por cima só da cintura para cima.
- **Física.** Use Rapier ou contas próprias de cápsula contra caixas. As paredes já vêm como caixas em `casas_montadas.json`.
- **Caminho dos zumbis.** Grade de 50 cm por quarteirão, ou recast-navigation. As plantas usam a mesma grade de 50 cm.
- **Luz.** Uma luz de sol com sombra só perto do jogador. Sombra e luz pré-calculadas no resto.
- **Teclas.** Use Ctrl para agachar com cuidado: **Ctrl+W fecha a aba** e o navegador não deixa impedir. Ofereça também C para agachar. Tab, Espaço e clique direito precisam de `preventDefault`.
- **Mais jogadores.** Só com servidor próprio, que decide tudo. Deixe as regras separadas do desenho para isso ser possível.
- **Som.** Não há sons nossos. Veja `FICOU_DE_FORA.md`.

# O que foi testado
- O mapa e as 10 casas abrem no three.js e batem com a vista de cima. Conferido no quarteirão 4 e na cidade inteira.
- As 225 animações abrem no visor. Todas passaram por uma folha de poses, mas parte das de arma e das do lado direito do agarrão na perna não foi olhada de perto.
- **Não testado:** nenhum pedaço do jogo foi feito na web, e a velocidade em navegador não foi medida.
