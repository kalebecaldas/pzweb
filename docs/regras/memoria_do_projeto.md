> Cópia de 23/12/2026, escrita para a versão Unreal. Pode citar arquivos que não estão aqui. Onde discordar do LEIA_PRIMEIRO.md, vale o LEIA_PRIMEIRO.

# Memória do projeto (até 2026-12-23, 15:35 Manaus)
Decisões e fatos reunidos por assunto, já com as versões antigas substituídas. **[K]** = decidido ou aprovado pelo Kalebe. **[S]** = sugestão do Claude, sem confirmação clara. Sobre o código, confira sempre no projeto.

## Visão
- [K] Imersividade acima de tudo: preferir o que aproxima do mundo e do corpo. "Você não luta contra a horda, você sobrevive ao peso dela."
- [K] Nada aparece do nada: todo item sai de um lugar real, com gesto e tempo.
- [K] Multiplayer mundo aberto. Mac e Windows; PS5 não.
- [K] Continuar na Unreal. Não pode comprar nada: só recursos grátis.
- [K] Tudo pode mudar no futuro (armas, casas, visual das telas), então manter editável por dados.

## Fases
0 a 5 aprovadas (player, giro, pegar, coldre/rifle/mochila, movimento e tiro, queda). **6 zumbis: falta o Kalebe jogar e aprovar.** 7 cidade. 8 fome e móveis. [S] 9 salvamento, memória de vida e horta.
- [K] Motion matching no player. Marcas locais: `player-v1`, `fase-3-pronta`, `fase-4-pronta`, `fase-5-pronta`.

## Corpo, mãos e itens
- [K] As mãos são um recurso. Ao cair ou ser agarrado, o que está na mão cai; o que está preso ao corpo fica.
- [K] Pistola no coldre da coxa direita; sem coldre, fica na mão. Rifle em bandoleira no peito. Duas armas longas permitidas, a segunda nas costas (tecla 3 troca, com um lado para cada).
- [K] Arma longa não cabe em mochila. Peso, volume e comprimento contam.
- [K] A animação de pegar sai da altura do item (chão até 45 cm, mesa 45 a 105, alto acima). Em movimento, usa sempre o gesto em movimento. Mão direita ocupada: pega com a esquerda.
- [K] Mãos: padrão do vídeo `Maos_v3.mp4`. Medir da linha do antebraço até a base do dedo médio, e conferir por imagem de perto.
- [K] Destro é o padrão; canhoto fica para depois, então o código não fixa "sempre direita".
- [K] Mochila nova (Survival Character) no lugar da antiga.

## Teclas e ações
- [K] E: ação rápida mostrada na tela, com um alvo só. Porta: tocar de longe (~2 m) e abrir sem parar de andar; a animação da porta fica como está.
- [K] Segurar E: bolsa de lado. Puxa uma vez (~1 s), cada E joga um item dentro (~0,5 s), anda devagar; correr, sacar arma ou agarrão devolve às costas.
- [K] Q guarda o que está na mão. Tab organiza. V veste o coldre. G larga. 1 pistola, 2 rifle, 3 troca a longa. Shift muda o ritmo, Control agacha. E várias vezes solta do agarrão. T confere o carregador, F9 mapa de calor, F10 HUD de desenvolvimento.
- [K] Clique direito, sem arma na mão, mesmo de longe: menu de ações; o boneco anda até lá e faz. Visual do menu aprovado (`menu_botao_direito.jpg`), e ele vai querer mudar depois. [S] Tecla de movimento cancela; opção impossível aparece apagada com o motivo.
- [K] Uma bolsa em cada mão, mais a das costas. Bolsa na mão esquerda: a direita pega e guarda nela. Para guardar na das costas, larga a da mão e usa a bolsa de lado. [S] Com as duas mãos ocupadas não saca arma nem abre porta.

## Movimento e tiro
- [K] Andar, trote e corrida; a corrida cresce aos poucos e o fôlego dura 13 s. Correr é raro e perigoso. Não atira correndo rápido.
- [K] Mirando, o corpo inteiro vira com o cursor, no tempo dele. O tiro sai na direção do cano. Sem arma: até 25° cabeça, até 70° tronco, depois o corpo.
- [K] Habilidade de tiro define a dispersão; mirar na cabeça com habilidade baixa não pode ser vantagem.
- [K] Tropeço só na corrida rápida: segurando espaço não cai. Andando e no trote, só encosta (mão na parede; no sofá, sem mão). Ele quer ajustar o tropeço depois.
- [K] Parada brusca e giro do rifle aprovados.

## Munição
- [K] Cada bala conta. Recarregar é trocar de carregador, e o que sai leva as balas que tinha. Encher é bala por bala. Sem número na HUD.
- [K] Sobra da caixa: o jogador escolhe guardar ou deixar no chão. A forma dessa escolha aguarda a resposta dele.

## Zumbis
- [K] 5 tipos (Arrastado, Clássico, Curvado, Agitado, Quebrado); nenhum corre. Só morre com tiro na cabeça, e a morte é súbita. Animações de morte ficam para PvP.
- [K] Ao chegar, ergue os braços e segura ~1 s antes de morder. Andando, o player abre caminho; correndo rápido, trombada (1 zumbi cambaleia ou cai; 2 ou mais param o player), com reação física.
- [K] Agarrão na perna: o player luta e tenta andar; ~2 s até morder; E chuta. Mordido na perna só manca, até tratar.
- [K] Horda segue um líder, com andares variados. População no estilo do Zomboid: mapa de calor, sem renascer, barulho junta. Hordas andando por trilhos e rodovia.
- Longe, o zumbi é só registro; perto, vira completo.

## Vida e ferimentos
- [K] Vida baixa anda ferido, desmaia, acorda ou morre. Curativo em 4 partes: 2 braços e 2 pernas.
- Mordida em pé (pescoço) conta hoje como braço do lado do zumbi.

## Tela
- [K] Duas HUDs: a do jogo, hardcore, sem barra de vida, munição ou minimapa; e a de desenvolvimento. Inventário, HUD e tela de habilidades aprovados.
- Cores, letras e tamanhos ainda estão no código. Planejado: um arquivo de estilo único para menu, inventário e HUD.

## Casa, porta e câmera
- [K] A câmera gira em volta do boneco. Dentro de casa, as paredes da frente viram mureta baixa, portas ficam inteiras e o que ele não vê escurece (imagem aprovada).
- [K] Porta abre para um lado só e ninguém atravessa; entreaberta, ele empurra a folha.

## Cidade
- [K] Irvington, Kentucky, em escala 1:1; tudo parte do boneco (1,80 m). 5 casas padrão (pequena, média, garagem, sobrado, varanda), prédios especiais um de cada, prédio sem modelo = caixa do tamanho com nome.
- [K] Ordem: fechar a Fase 6, depois centro e bairro oeste (31 quarteirões), resto só por fora, acabamento.
- Hoje: 102 prédios, visual novo nas casas e ruas. Só o sobrado tem móveis. Portas de verdade só existem no teste "6 Jogar na cidade".
- Kit: porta 1,00 x 2,20 (rua 1,10), parede 0,20 x 3,00, andar a andar 3,20. Cada peça continua identificável, para o sandbox futuro.
- Falta `Irvington` em MapsToCook e `/Game/PZ/Populacao` em DirectoriesToAlwaysCook antes de empacotar.
- Ruas vêm do OpenStreetMap: manter o crédito ODbL.

## Atributos
- [K] 5 do corpo (força, condicionamento, equilíbrio, destreza, sangue-frio) e 15 perícias. Entram depois das fases atuais.

## Desempenho e memória
- Horda no laboratório: 200 zumbis em 7,4/13,4 ms (jogo/GPU). Com o agarrão e a HUD, uma medida posterior deu 52 FPS com 200; causa não definida.
- Versão leve usa ~11 GB de RAM no Mac. No fim da Fase 6, medir RAM e vídeo na versão empacotada para Windows.
- O Mac Air não tem ventoinha: dar pausas ao medir FPS.

## Computadores
- Mac M5 (principal, 16 GB). PC Windows com RTX 3050 6 GB, sendo preparado. [S] Divisão: Mac = boneco, zumbis e código; PC = cidade, casas e móveis; nunca os dois no mesmo arquivo de mapa ou animação.

## Créditos e licenças
- Obrigatório no jogo: "Survival Props", PolyPixel, CC BY 4.0. Texturas da Poly Haven são CC0.
- Tripo: ele não gostou das animações; plano grátis não serve para uso comercial.

## DEPOIS (lembrar ao fechar cada fase)
- Polir a naturalidade do player e dos zumbis (respiração, dor, física misturada, mais capturas); ajustar o tropeço.
- Equilíbrio estilo Death Stranding, com madeira e carga pesada; 3 tamanhos de bolsa e carga mudando andar, fôlego e mira; cansado não firma o rifle.
- Infecção com prazo e antídoto raro; perna curada ainda fraca; perícia de medicina; quem morre vira zumbi com a mochila; curativo no pescoço.
- Corpos que ficam e apodrecem; tirar roupa e itens de zumbis (exige zumbis modulares: decidir ANTES do visual final deles); roupas do player.
- Fase 8: fila de ações estilo The Sims (um clique em "cozinhar" monta tudo), sem parar o tempo; perigo interrompe.
- Horda com peso, rastro, som e cheiro; cidade que deteriora com os dias.
- Sandbox: demolir, construir, cavar bunkers. Corpo a corpo e armas brancas, escopeta, desmembramento, rastejar, acordar amigo, barricadas, canhoto, MetaHuman, console.
- [K] Mundo que não para: ao sair, o boneco vive sozinho com o que aprendeu com o jogador, em três camadas (instinto, personalidade e uma LLM opcional só para diário e plano). Colheita. Servidores próprios. Anti-trapaça com servidor no comando e ID único por item.
- Refino: braço sobe ao pegar com a esquerda; ponta da alça da mochila na corrida; punho esquerdo da pistola ao atirar andando; pé ~3 cm e mindinho ~1 cm na folha ao puxar a porta; rifle na coxa agachado; travadinha ao pegar o rifle pela primeira vez.
- Limpeza do `.git` (~36 GB): só com ok do Kalebe e cópia em outro disco.
