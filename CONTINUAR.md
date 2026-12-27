# Continuar o Project Zombie web
Atualizado em 23/12/2026, 20:42. Escrito para outra IA que nunca viu o projeto. Fale com o Kalebe em português simples e curto; ele não é programador e quer ver cada entrega na tela.

## Comece por aqui
- Regras do dono: [LEIA_PRIMEIRO](docs/regras/LEIA_PRIMEIRO.md) manda em tudo; depois `docs/regras/dados/`, depois os outros .md de `docs/regras/`.
- Telas: [ligar_telas](docs/ligar_telas.md). Zumbis: [ligar_zumbis](docs/ligar_zumbis.md).
- Para rodar basta Python: `python ferramentas/servidor.py 5173`. Não há Node nem compilação. Precisa de internet (three.js e letras vêm de CDN).
- **Não foi repetido depois do virar parado e das poças:** porta, zumbi e mochila. Teste isso primeiro.
- **Fora do Git:** os zips e FBX do Mixamo (Locomotion Pack, Rifle 8-Way, Pistol/Handgun, Slim Shooter e 3_MIXAMO_BRUTO) e o pacote 2_VERSAO_WEB. O jogo roda sem eles, porque o que usa já está convertido em `recursos/`. Para acrescentar animação: baixe no Mixamo em FBX Binary, sem pele, 30 quadros, e use `python ferramentas/acrescentar_fbx.py NOME=arquivo.fbx`.

## O jogo
Sobrevivência zumbi pesada em 3D no navegador, vista de cima, realista, inspirada em Project Zomboid. Cidade real: Irvington, Kentucky, escala 1:1. "Você não luta contra a horda, você sobrevive ao peso dela." Nada aparece do nada: todo item sai de um lugar real, com gesto e tempo. As mãos são um recurso. O mundo não para com a mochila aberta.

## Regras do dono (resumo)
Cópia das regras em [docs/regras](docs/regras/LEIA_PRIMEIRO.md), com os números em `docs/regras/dados/`. Originais no PC, **só leitura**: `C:\Users\Desktop\Downloads\CLAUDE PC IAAM\` (`1_LEIA_PRIMEIRO.md`, `2_MEMORIA_DO_PROJETO.md`, `2_VERSAO_WEB.zip`; dentro do zip, `LEIA_PRIMEIRO.md` manda em tudo, depois `dados/`, depois `regras/`). O que está marcado [D] ou [K] é decisão dele e não muda sem perguntar.
- Andar 2 m/s, trote 5, corrida 7; agachado 2,25 ou 3. Fôlego 100. Tropeço só na corrida; Espaço segura.
- Item cabe por comprimento, peso e volume. 4 bolsos. Arma longa não vai em bolsa.
- Zumbi nunca corre, só morre com tiro na cabeça, ergue os braços 1 s antes de agarrar, morde a cada 3 s. Na perna: 2 s, depois 3 s.
- Vida 100, mordida 20. Porta abre para um lado só e ninguém atravessa.
- Tela limpa, sem barra de vida nem número de balas.
- Animação aprovada não muda. Os andares `Z_Anda_provisorio` de zumbi foram reprovados; os `Z_Anda_candidato` ele ainda não viu.

## Abrir e testar
Na pasta do projeto: `python ferramentas/servidor.py 5173` e abra http://localhost:5173
- `?teste` põe armas, mochila e itens no chão em volta do jogador. `?semzumbis` tira os zumbis. `?semaviso` esconde o aviso do canto. Combine com `&`.
- Outras páginas: `teste_zumbis.html`, `teste_sons_efeitos.html`, `testes/telas.html`.
- No console, `D` é o jogo inteiro (`D.jog`, `D.zumbis`, `D.erros`).
- Teclas: WASD, Shift (ritmo), Ctrl ou C (agachar), Espaço (pular/firmar), E, segurar E (bolsa de lado), Q guarda, G larga, B tira a mochila, V coldre, 1/2/3 armas, R, T, X, F lanterna, M mapa, Tab, Z/setas/botão do meio (câmera), Esc, F9/F10.

## Jogar em outro aparelho da casa
Dois cliques em `Ligar jogo na rede de casa.bat`; fechar a janela desliga. Endereço em 23/12/2026: o que a janela preta mostrar ao ligar. Usa `ferramentas/servidor_rede.py`: só GET e HEAD, só a página, `src` e `recursos`, só para a sub-rede da casa. Não abra porta no roteador. O aparelho precisa de internet (three.js e letras vêm de um CDN) e de teclado e mouse: **não há controle por toque**. Falta testar de outro aparelho. O jogo salvo fica em cada navegador, não passa de um aparelho para outro.

## Arquivos de src
- `main.js` carrega tudo e roda os quadros. `jogo.js` é o objeto J, que liga todas as partes, câmera, tiro, salvar. `entrada.js` é teclado e mouse.
- `jogador.js`: ações, mãos, armas, bolsas, vida. `numeros.js`: todos os números das regras. `itens.js`: itens e onde aparecem.
- `pose.js`: corpo calculado, corpo solto e gestos por cima. `passada.js`: pernas do jogador com os clipes do pacote. `gestos.js`: lê `recursos/gestos.bin` (225 animações). `esqueleto.js`: ossos. `cenas.js`: mordida e agarrão na perna.
- `zumbis.js`, `multidao.js` (desenha pessoas), `bonecos.js`, `humano.js`.
- `cidade.js`, `casa.js`, `moveis.js`, `vegetacao.js`, `mundo.js` (portas, cortes de parede, luzes, itens soltos, caminhos).
- `grafico.js` (material do mundo), `texturas.js`, `ceu.js`, `pos.js` (acabamento), `efeitos.js`, `sons.js`.
- `interface.js`, `telas.css`, `mapa_papel.js`, `retrato.js`: telas, feitas por outra frente. Ver `docs/ligar_telas.md`. Zumbis: `docs/ligar_zumbis.md`.

## Pronto e testado no navegador, sem erro no console
- Jogador: ritmos, colisão, portas (abrir, fechar, chutar, marreta, correr contra), pular cerca, cair e levantar, andar novo para a frente, para trás e de lado.
- Mãos e itens: pegar, guardar, largar, coldre, bandoleira, mochila vestida e puxada para o lado, bolsa pequena, armários, menu dos itens, lanterna, curativo (3,8 s), encher, trocar e conferir carregador, tiro de pistola e rifle.
- Zumbis: ergue os braços 1 s, agarra, morde a cada 3,02 s, E solta; na perna 1,97 s e depois 3 s, E chuta; quebra porta interna em 6 golpes; pula cerca; trombada; tiro no corpo derruba, na cabeça mata.
- Vida: mancar a 1,2 m/s, desmaio, acordar, morte no segundo desmaio, tela de morte.
- Telas: mochila, saúde, mapa de papel. Salvar, recarregar e Continuar devolvem os mesmos itens, munição e lugares.
- Desempenho (RTX 3050, 1024x768, qualidade alta): 8 ms por quadro no meio, 11 a 12 ms nos piores, com 123 zumbis por perto. O painel de teste limitava a 30 quadros por segundo; falta medir FPS real em tela cheia.

- Partida inteira em velocidade normal, feita por um roteiro que aperta as teclas, com zumbis nascidos pelo jogo (504): pegar itens, revistar móveis, abrir a porta, ser agarrado e mordido, soltar, matar na cabeça, enfaixar, salvar, recarregar e Continuar sem nenhuma diferença.
- Duas bolsas nas mãos, dois rifles (tecla 3), tirar a mochila (B), pistola com uma mão (X), pilhas, botão direito em porta, móvel e item longe, vestir o coldre de longe, parar e virar, grama na chuva.

## Não testado
Som de ouvido, partida longa ou com horda jogada por uma pessoa, noite longa, outro aparelho na rede, FPS real em tela cheia.

## Observações em aberto
- Andar dos zumbis, visto de lado: pés debaixo do corpo e sem tropeço, mas os tipos Clássico e Arrastado ficam parecidos e limpos demais para um morto; o Curvado é o mais convincente. Não troque sem mostrar opções ao Kalebe.

## Locomotion Pack: parado, andar, trote e corrida LIGADOS (20:38), falta o Kalebe aprovar
Clipes `L_*` em `recursos/gestos.bin` (acrescentados por `ferramentas/acrescentar_fbx.py`, vindos de `E:\Locomotion Pack.zip`, extraído em `E:\Mixamo_locomotion_2026-12-23`). `src/passada.js` mistura; `src/pose.js` aplica tronco e braços só de mãos vazias. Para voltar: copie esses três da cópia `2026-12-23_2035_antes_locomotion`.
Também em `src/pose.js`: o tronco inclina para a frente ao acelerar e segura para trás ao parar (`this.acel`). Porta, agarrão, pistola e mochila refeitos sem erro.
De mãos vazias o corpo vira para onde anda, então andar de lado e para trás sem arma não aparece no jogo; `L_Lado_*` está convertido, mas não ligado.
Próximos passos: opinião do Kalebe; agachado com braços soltos; comparar os pacotes de rifle, pistola e Slim Shooter (zips em `E:\`) com o atual antes de trocar. Nada pela metade.

## Virar parado gravado e poças: LIGADOS, falta o Kalebe aprovar
De mãos vazias, virar mais de 70 graus parado usa `L_Vira90_*` ou `L_Vira180_*` (`girar` e `avancar` em `src/passada.js`; uso em `src/jogador.js` e `src/pose.js`). Andar no meio do giro interrompe. Com arma ou agachado segue o giro calculado.
Poças: em `src/grafico.js`, o corte do ruído era baixo e quase toda a rua virava poça, sem borda. Ficou `smoothstep(.79,.85,...)` e reflexo reforçado (`1.+3.5*poca`).

## Movimento mais realista (inventário feito, nada ligado ainda)
Pedido do Kalebe: "como vamos melhorar a movimentacao do boneco? quero deixar mais realista". Ele deixou `E:\3_MIXAMO_BRUTO.zip` (não alterar), extraído em `E:\Mixamo_bruto_extraido_2026-12-23`: 187 animações e 6 personagens em FBX.
- **Não há andar, trote nem corrida de mãos vazias.** Sem arma só há Standing Idle, Run To Stop e Jogging Stumble, que o jogo já tem (`Parado`, `Correr_e_Parar`, `Tropeco_Trotando`).
- Aproveitável só para as pernas, em `rifle_pacote_1` e `_2`: walking (1,00 m/s), start walking, stop walking, walking backwards (1,12 m/s), walk backwards stop, run backwards (2,81 m/s), turn left, turning right 45 degrees. As mãos seguram um rifle em todas.
- Zumbis: os andares do zip têm a mesma duração e velocidade dos que já estavam no pacote (4,03 s a 0,35 m/s e 1,53 s a 0,57 m/s). Nada novo.
- `ferramentas/ler_fbx.py` lê FBX 7.x sem Blender e devolve os giros no formato de `gestos.bin`; `medir_fbx.py` mede. Conferido com pistol walk, walk forward e sprint, que deram as velocidades da lista do pacote. Falta escrever a parte que acrescenta clipes ao `gestos.bin`. Zombie Woman e Zombie Police são FBX 6100 e não abrem nele.
- Falta baixar no Mixamo, sem arma: andar, trote, corrida, começar, parar, virar, de lado, para trás, agachado parado e andando. Depois ligar em `src/passada.js` com o corpo inteiro quando as mãos estão vazias.

## Corpo a corpo em dupla (branch `combate-sincronizado`, falta o Kalebe aprovar)
`src/golpes.js`: H empurra, pisa em zumbi caído ou abate agachado por trás; J chuta. Com arma na mão, H é coronhada (não testada na tela). Poses calculadas; o chute usa o clipe de arrombar. Para trocar por captura, crie o par `Golpe_<Empurrao|Chute|Pisao|Abate|Coronhada>_Player` e `_Zumbi` (`python ferramentas/acrescentar_fbx.py --local NOME=arquivo.fbx`, vai para `recursos/local/`, fora do Git; os clipes precisam estar no esqueleto do Mixamo).
Duas regras mudaram e precisam do ok dele: pisão e abate matam sem tiro (acertam a cabeça); agachado, o zumbi só sente a 0,8 m (em pé continua 1,8).
Antes de cada golpe o boneco anda até o ponto (não desliza). O rifle agora atira em rajada segurando o botão (cadência 0,1 s; antes 0,13 e um tiro por clique): falta o ok dele.
`?velreal` no endereço: andar 1,4, trote 3,2, corrida 6,0. Sem isso continuam 2, 5 e 7.

## Pela metade
Nenhum arquivo ficou pela metade.

## Pedidos recentes do Kalebe, nas palavras dele
- "o boneco ta andando muito bizonho" / "pes muito a frente, andar nao natural": corrigido em `passada.js` e `pose.js`. **Falta ele aprovar.**
- "essa grama fica com um brilho estranho": corrigido em `texturas.js`, `vegetacao.js` e `grafico.js`. **Falta ele aprovar.**
- "ao chegar perto da cota em 92% , voce precisa parar tudo e atualizar contexto pra eu continuar em outra IA".

## Próximos passos, em ordem
1. Ouvir o Kalebe sobre andar, grama e telas (saúde, menu, pausa e morte não têm imagem aprovada).
2. Testar a lista "Não testado".
3. Andar próprio do zumbi: mostrar opções antes de fixar. Andar sem arma: baixar do Mixamo *Walking* e *Running* (In Place); hoje as pernas vêm do andar com pistola.
4. Fome, sede, sono e atributos só depois, como nas regras.

## Cuidados
- Há Git desde 23/12/2026: https://github.com/kalebecaldas/pzweb (privado), ramo `main`. Mantenha privado: tem modelos e animações do Mixamo, que não podem ser republicados avulsos. Zips e FBX brutos ficam fora. Cópias em `E:\Backup Project Zombie WEB\`: `2026-12-23_1930` (antes de tudo), `2026-12-23_1946_andar_e_grama` e a mais nova, terminada em `_virar_e_pocas`. Faça outra antes de mudar muito.
- Não altere a pasta `CLAUDE PC IAAM` nem o projeto da Unreal. Só recursos grátis.
- Uma aba sem foco derruba os quadros e distorce medidas de velocidade: teste com a janela visível.
- `Portas` precisa ser criada antes dos zumbis; `vis.montar` antes de `Portas`.
- No ciclo do passo, 0 = pé esquerdo mais à frente; braços e bacia usam cosseno, não seno.
- `docs/ao_vivo.json`: subir `v` recarrega as páginas abertas.
