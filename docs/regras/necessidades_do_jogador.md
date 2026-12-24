> Cópia de 23/12/2026, escrita para a versão Unreal. Pode citar arquivos que não estão aqui. Onde discordar do LEIA_PRIMEIRO.md, vale o LEIA_PRIMEIRO.

# Project Zombie · 01 · Necessidades do jogador

## Objetivo

Fazer o jogador decidir **o que levar, quando parar e por onde voltar**. Uma pessoa de 1,75 m e 75 kg com 20% de gordura consegue passar uma cerca de 1 m com uma mão livre. Com 15 kg de equipamento, precisa das duas. Se estiver segurando uma garrafa, pode guardá-la, largá-la ou procurar outro caminho.

O dia de referência deve comportar três refeições, duas ou três pausas de banheiro e uma noite de sono. O corpo muda ao longo dos dias. A ficha de criação mostra a velocidade de arrancada, sua duração e as travessias possíveis com e sem uma carga de 15 kg antes de o jogador confirmar a escolha.

**Ritmo recomendado para o primeiro teste.** A fome começa a atrapalhar no primeiro dia. Com água, o sobrevivente de referência suporta cerca de 12 dias de jogo sem comida. Duas pausas de banheiro bastam para quem aceita alguma urgência. Três dão mais margem. O jogador pode encadear os gestos de cada parada numa única escolha.

## Regras

As taxas deste tema são a referência sem características pessoais. Na criação, os [hábitos e características opcionais](../07_Habilidades/Caracteristicas_pessoais.md) podem ajustar a porção de cada bocado, o sono, a percepção e a recuperação do fôlego. Usar apenas a regra específica escolhida para cada etapa. O valor nutricional total, a massa carregada e a exigência de mãos continuam valendo.

### Relógio e leitura do corpo

- **1 dia de jogo = 24 h de jogo = 60 min reais** no padrão ajustável. Cada hora de jogo dura 150 s reais. Para um dia de D minutos reais, cada hora dura D ÷ 24 minutos reais. A pausa total congela o corpo e o mundo.
- Fome, sede, digestão, higiene, sono e mudança corporal seguem o relógio do mundo. Passos, ações manuais e fôlego seguem os segundos reais de ação. Em um dia de 120 min reais, uma hora dura 300 s reais e um gole continua levando o mesmo tempo de animação.
- Ao cruzar um aviso, o personagem dá um sinal físico e a ficha mostra a causa, o efeito e o tempo até o próximo limite no ritmo atual. Recalcular ao mudar de ritmo, carga ou estado. O aviso desaparece ao voltar à faixa anterior. Mostrar expressamente a mão que falta, o fôlego necessário ou a altura que impede uma travessia.

### O corpo que sai de casa

O jogador escolhe **altura, peso corporal e percentual de gordura**. A altura do adulto permanece fixa. O corpo de referência mede 175 cm, pesa 75 kg e tem 20% de gordura. São 15 kg de gordura e 60 kg de massa livre de gordura, aqui chamada massa magra. Ela inclui também ossos, órgãos e água, como descreve a [definição de composição corporal em dois compartimentos](https://pmc.ncbi.nlm.nih.gov/articles/PMC10661987/).

- **Gordura em kg** = peso em kg × percentual de gordura ÷ 100. **Massa magra em kg** = peso em kg − gordura em kg. Após cada mudança, peso = soma das massas e gordura em % = 100 × gordura em kg ÷ peso em kg.
- **Na criação**, altura de 155 a 210 cm em passos de 1 cm, peso em passos de 0,1 kg e gordura de 8% a 45% em passos de 1 ponto percentual. Para evitar combinações extremas, a massa magra dividida pela altura em metros ao quadrado deve ficar entre 14 e 25 kg/m². São limites de criação do jogo. Mostrar o intervalo de peso permitido e manter a escolha pendente se sair dele. Com 1,75 m e 20%, cabem de 53,6 a 95,7 kg.
- **Carga externa** é tudo que está vestido, preso ao corpo ou nas mãos, com o conteúdo de cada recipiente contado uma vez. Alterar a carga assim que o objeto muda de apoio.
- **Massa em movimento** = peso corporal + carga externa + variação passageira de peso. Para correr, saltar e cair, contar também a diferença entre o saldo hídrico atual e o máximo, a água a caminho da bexiga, a urina e os sólidos ainda no corpo. Cada 1.000 mL de água ou urina e cada 1.000 g de sólidos valem 1 kg. Os sólidos digeríveis saem dessa conta à medida que o estômago esvazia. O resíduo permanece até a eliminação. A água da porção já entra no saldo ao engolir.
- **Exemplo.** Beber 250 mL tira 0,25 kg da garrafa e acrescenta 0,25 kg ao corpo naquele momento. A massa em movimento permanece igual. O peso passageiro não altera musculatura, gordura ou aparência permanente.

### Mãos, tempo e consumo

1. Escolher uma fonte real e liberar as mãos exigidas. Cada mão só faz uma coisa. A arma vai para um suporte disponível ou fica no chão por escolha do jogador. Um item sem destino continua na mão. Sem espaço ou alcance, recusar a ação antes de gastar recursos.
2. Somar acesso, preparo, uso e retorno ao lugar escolhido. A mochila precisa estar no corpo ou ao alcance. Peso e volume acompanham cada porção retirada. O recipiente vazio e a embalagem continuam onde ficaram.
3. Comer transfere as kcal, proteína em g, massa de alimento em g, volume em mL e água aproveitável em mL da porção. Beber transfere os mL ingeridos. Uma porção parcial transfere a mesma fração de cada valor. Se faltar espaço no estômago, reduzir a última porção e deixar o restante na fonte.
4. A cada interrupção, conservar o que já foi engolido, despejado ou eliminado. A porção ainda na mão permanece nela. Correr, ser agarrado ou cair interrompe ações corporais. Caminhar permite apenas comer com uma mão ou beber de recipiente já aberto.
5. Para reduzir repetições, oferecer **beber a quantidade escolhida e guardar** e **usar o banheiro e lavar as mãos**. Mostrar tempo, origem e água total antes de começar. Executar um gesto por vez e permitir cancelar a qualquer momento. Se faltar um recurso, parar no último gesto concluído, sem buscar outro item por conta própria.

### Do almoço à manhã seguinte

- **Fome.** O gasto reduz a saciedade até 0 kcal. Comer aumenta a saciedade até o teto. Todas as kcal ingeridas entram uma única vez no balanço diário, inclusive as que ultrapassarem o teto. A saciedade mede a fome sentida e não acrescenta uma segunda reserva de energia ao corpo.
- **Sede.** A água ingerida repõe o saldo hídrico. Urina e perdas por respiração e suor saem desse saldo. Só a parcela urinária entra na bexiga. Ao esgotar o saldo, o corpo continua perdendo água e acumula uma dívida. O próximo gole paga a dívida primeiro.
- **Banheiro.** A bexiga recebe líquido e o intestino recebe resíduos de refeições anteriores. O jogador pode aliviar qualquer quantidade positiva, resolver os dois na mesma parada ou adiar. Um vaso, um recipiente aberto com espaço ou um lugar no chão recebem a descarga. Falta de água encanada permite o uso a seco. O resíduo fica no destino até ser removido.
- **Higiene.** Tempo, esforço e acidentes sujam o corpo. Mãos e roupa são fontes separadas de sujeira. O jogador escolhe entre gastar água, trocar a peça ou aceitar um descanso pior. Água usada na limpeza sai da fonte e termina como água servida no destino.
- **Sono.** A vigília aumenta enquanto o personagem está acordado. Dormir reduz a vigília, consome água e energia e mantém a digestão ativa. O jogador escolhe quando levantar e pode acordar antes. Um cochilo abate apenas o tempo efetivamente recuperado.

## Números

Todas as taxas, faixas de criação, punições e tempos de sobrevivência são propostas para teste de jogo. Nos arquivos e nas tabelas, o ponto representa decimal, `game_h` significa hora de jogo, `real_s` significa segundo real, `pt` significa ponto e `pct` significa porcentagem. Arredondar apenas na leitura.

### 1. Faixas de necessidade

[NeedThresholds.csv](NeedThresholds.csv) · Saciedade e água pioram ao descer. As outras quatro colunas pioram ao subir. A igualdade já ativa a nova faixa. Os valores de água são para o corpo de referência.

|Name|Satiety_kcal|WaterBalance_mL|Awake_game_h|Dirt_pt|Bladder_mL|Bowel_g|
|---|---:|---:|---:|---:|---:|---:|
|FreshStart|1800|1200|0|0|0|0|
|Warning|900|600|14|40|350|100|
|Critical|300|200|20|70|450|150|
|Limit|0|0|24|100|550|200|

O sobrevivente novo começa às 07h de jogo na primeira linha, com 100 pt de fôlego, sem dívida, roupa limpa, estômago e trânsito intestinal vazios. A primeira linha também define os limites de recuperação. A água pode ficar negativa. O primeiro aviso produz estômago roncando, boca seca, bocejo, desconforto com a sujeira ou indicação de banheiro, conforme a causa.

[NeedEffects.csv](NeedEffects.csv) · Reduções de desempenho nas faixas crítica e limite. A sujeira afeta a recuperação do sono. A urgência termina ao esvaziar o órgão. Se ambos forem urgentes, aplicar a linha de banheiro uma só vez.

|Name|CriticalPerformanceLoss_pct|LimitPerformanceLoss_pct|CriticalSleepLoss_pct|LimitSleepLoss_pct|
|---|---:|---:|---:|---:|
|Hunger|10|20|0|0|
|Thirst|15|25|0|0|
|SleepPressure|15|15|0|0|
|Hygiene|0|0|20|40|
|ToiletUrgency|10|10|0|0|

Usar apenas a pior faixa de cada causa. Somar as perdas de desempenho até 45%. A **condição** é a fração que sobra, de 0,55 a 1. No limite de sono ocorre um apagão. No de banheiro ocorre um acidente. As regras de morte estão nas seções 3 e 4.

### 2. Gasto por atividade

[ActivityRates.csv](ActivityRates.csv) · Uma linha por vez. Em tarefa manual parada, usar repouso acordado. Em salto ou escalada, usar arrancada durante a ação. O fôlego tem sua própria escala de segundos reais.

|Name|Energy_kcal_per_game_h|Water_mL_per_game_h|Urine_mL_per_game_h|BodyDirt_pt_per_game_h|Breath_pt_per_real_s|
|---|---:|---:|---:|---:|---:|
|Sleep|60|50|25|1|5|
|Rest|90|80|50|1|5|
|Walk|120|110|50|2|2|
|Jog|240|200|50|5|-0.5|
|Sprint|360|360|50|9|-5|

Para transformar a linha no gasto do personagem, calcular três fatores sem unidade.

- **Metabolismo** = (370 + 21,6 × massa magra em kg) ÷ 1.666. A relação vem da [equação de Cunningham para gasto em repouso](https://doi.org/10.1093/ajcn/54.6.963). O divisor é o resultado em kcal/dia para 60 kg de massa magra. Usar apenas a proporção para ajustar as taxas do jogo.
- **Porte** = raiz quadrada de [(altura em cm × peso corporal em kg) ÷ (175 × 75)]. Multiplicar por esse fator os quatro valores de saldo hídrico da seção 1 e o limite de dívida hídrica. A capacidade da bexiga permanece fixa.
- **Carga relativa** para o gasto por hora = (peso corporal + carga externa) em kg ÷ 75 kg. A taxa horária despreza as oscilações passageiras. Uma mochila de 15 kg sobre o corpo de referência eleva o fator de 1 para 1,20.

No sono e no repouso, multiplicar a energia da linha pelo metabolismo e a água pelo porte. Em movimento, o gasto por hora de jogo é **90 × metabolismo + (energia da linha − 90) × carga relativa** em kcal e **80 × porte + (água da linha − 80) × carga relativa** em mL. A urina já está incluída no gasto de água. As colunas de sujeira e urina usam as taxas da tabela, com os ajustes da seção 4.

Uma hora de caminhada do corpo de referência custa 120 kcal e 110 mL. Com a mochila de 15 kg, custa 126 kcal e 116 mL. No trote, a mesma mudança leva o gasto de 240 para 270 kcal e de 200 para 224 mL por hora de jogo.

### 3. Comida, composição corporal e inanição

O estômago comporta 1.200 mL entre sólidos e líquidos e libera 600 mL por hora de jogo enquanto houver conteúdo. O volume é o da porção inteira, incluindo a água do alimento. O estômago limita o ritmo de ingestão. Os efeitos nutricionais contam ao engolir.

**Às 07h de cada dia de jogo**, fechar as últimas 24 h. Saldo em kcal = ingestão − gasto. Para o ganho de massa magra, contar três condições no mesmo período.

- **Esforço** de pelo menos 60 min de jogo somados em trote, arrancada, escalada ou caminhada com carga externa de pelo menos 20% da massa magra. Cada minuto conta uma vez.
- **Alimentação** de pelo menos 1,2 g de proteína por kg de massa magra no dia. Para o corpo de referência, são 72 g.
- **Recuperação** de pelo menos 14 h de vigília retiradas pelo sono no dia. Em cama limpa, são 7 h de jogo dormindo.

[BodyChange.csv](BodyChange.csv) · Escolher uma linha. Os exemplos de gordura consideram espaço para armazenar ou gastar tecido e nenhuma dívida anterior.

|Name|MinBalance_kcal_per_game_day|MaxBalance_kcal_per_game_day|MinConditions_count|MaxConditions_count|LeanChange_g_per_game_day|ExampleBalance_kcal_per_game_day|ExampleFatChange_g_per_game_day|
|---|---:|---:|---:|---:|---:|---:|---:|
|Build|300||3|3|20|500|49.36|
|Store|300||0|2|0|500|53.19|
|Maintain|-299|299|0|3|0|0|0|
|Cut||-300|3|3|-10|-500|-51.28|
|Deplete||-300|0|2|-20|-500|-49.36|

Classificar o saldo arredondado à kcal mais próxima, com meio ponto afastado de zero. As células vazias indicam faixa sem limite nesse lado. Calcular o tecido com o saldo exato.

1. Aplicar a variação magra entre 80% e 120% da massa magra inicial. Usar a variação efetiva, em kg, no restante da conta.
2. **Saldo para gordura em kcal** = saldo diário − (1.800 kcal/kg × variação magra em kg). Cada 9.400 kcal restantes correspondem a 1 kg de gordura. São aproximações arredondadas das densidades energéticas de [Hall e colaboradores](https://pmc.ncbi.nlm.nih.gov/articles/PMC3880593/). A divisão diária em gramas é uma regra de jogo.
3. O piso de gordura em kg é 5% da massa magra inicial. O teto é 150% da massa magra atual, equivalente a 60% de gordura corporal. Parar a variação de gordura nessas bordas. O gasto e a privação continuam contando.

**Morte por privação prolongada.** Para dar peso às decisões das primeiras semanas, usar o saldo diário também como medida de risco. Trata-se de um prazo de jogo deliberadamente encurtado. Nenhuma kcal é retirada do corpo uma segunda vez.

- No início do primeiro dia deficitário, fixar a referência diária em 2.400 kcal × metabolismo e a tolerância em 8 + 0,2 × percentual de gordura, entre 9 e 15 dias de referência. Usar a composição anterior à perda do dia. O limite de privação em kcal é a referência diária multiplicada pela tolerância. Manter os dois valores até zerar a privação.
- No fechamento, somar à privação as kcal que faltaram no dia. Se a ingestão cobriu o gasto, retirar uma referência diária de privação mais o excedente, até 0 kcal. Uma mordida isolada não reinicia o prazo.
- Em 50% do limite, avisar que a privação se acumulou. Em 75%, somar 10 pontos percentuais às perdas de desempenho, respeitando o teto de 45%. Mostrar a projeção para as próximas 07h e quanto falta comer. Atingir ou ultrapassar 100% no fechamento causa morte.
- **Exemplo.** Com 20% de gordura e 60 kg de massa magra, o limite é 28.800 kcal. Sem comida, com água e gasto fixo de 2.400 kcal por dia de jogo, o primeiro aviso vem no 6º dia, o agravamento no 9º e a morte no 12º. São 12 h reais no relógio normal. Se o gasto mudar, o prazo muda. O teste de privação contínua com 35% de gordura usa 15 dias de referência.

### 4. Hidratação, banheiro e higiene

- **Saldo hídrico positivo.** Produzir a urina da linha de atividade, limitada a essa mesma taxa multiplicada pelo porte se o porte for menor que 1. O restante da água gasta sai por suor e respiração. Ao beber água pura, parar no teto. Se uma refeição ultrapassar o teto, o excesso de água segue para a bexiga em partes iguais durante a próxima hora de jogo.
- **Saldo hídrico esgotado.** Suspender a produção basal de urina e passar a descontar só as outras perdas. Avisar da dívida a partir de 0 mL e dar o alerta final em −900 mL × porte. A **morte por sede ocorre em −1.350 mL × porte**. Em repouso constante de referência, são 15 h até zerar e mais 45 h a 30 mL/h de jogo, total de 60 h de jogo ou 150 min reais. Um gole de 50 mL com saldo de −300 mL deixa −250 mL.
- **Intestino.** A cada 6 g de alimento sólido ingerido, reservar 1 g de resíduo. Para alimento úmido, limitar o resíduo à massa que sobra depois de descontar a água já contabilizada, a 1 g/mL. Distribuir o resíduo entre a 6ª e a 10ª hora de jogo após a ingestão, em fluxo uniforme. Bebidas sem sólidos geram 0 g. A fila continua durante o sono.
- **Acidente.** Aos 550 mL ou 200 g, esvaziar o órgão que atingiu o limite. Somar 25 pt de sujeira ao corpo por episódio, sujar a peça inferior em contato com a pele e transferir o conteúdo para ela. Sem roupa, o conteúdo vai para o chão. Se ambos estourarem juntos, somar os 25 pt uma vez. Não paralisar o personagem durante uma fuga.
- **Sujeira efetiva** = sujeira do corpo entre 0 e 100 pt + 15 pt se as mãos estiverem sujas + 30 pt se vestir uma peça suja por acidente, limitada a 100 pt no total. Usar o banheiro, sofrer acidente ou manusear resíduos suja as mãos. Somar cada fonte uma vez. Lavar o corpo limpa também as mãos. Trocar a peça requer outra peça real. Tirar a peça remove apenas o efeito de vesti-la.

### 5. Ações físicas

[BodyActions.csv](BodyActions.csv) · Tempos por ação ou por porção. Água de lavagem é adicional à água bebida. Cada movimento de acesso ou retorno é cobrado separadamente. Os tempos de uso incluem o gesto de levar a porção à boca.

|Name|Hands_count|Duration_real_s|Drink_mL|Eat_g|WashWater_mL|BodyDirtRemoved_pt|
|---|---:|---:|---:|---:|---:|
|PocketTransfer|1|0.8|0|0|0|0|
|PackTransfer|2|2.5|0|0|0|0|
|GroundTransfer|1|1.2|0|0|0|0|
|DropItem|1|0.3|0|0|0|0|
|TurnCap|2|0.8|0|0|0|0|
|DrinkSip|1|0.6|50|0|0|0|
|EatByHand|1|1.2|0|50|0|0|
|EatWithUtensil|2|1.5|0|50|0|0|
|Urinate|1|5|0|0|0|0|
|Defecate|2|10|0|0|0|0|
|UseToiletTogether|2|12|0|0|0|0|
|WashHands|2|3|0|0|150|0|
|WashBody|2|12|0|0|1500|60|
|ChangeGarment|2|6|0|0|0|0|
|WashGarment|2|10|0|0|1000|0|
|LieDown|2|2|0|0|0|0|
|StandFromBed|0|1.5|0|0|0|0|

- Uma garrafa fechada na mochila exige 2,5 s para pegar, 0,8 s para abrir, 3 s para beber 250 mL, 0,8 s para fechar e 2,5 s para guardar. Total de **9,6 s reais**. Uma garrafa de 500 mL fica com 250 mL e perde 0,25 kg de conteúdo. A tampa sai para a mão ou uma superfície e precisa estar disponível para fechar.
- Um gole ou bocado menor usa o mesmo tempo de gesto. Débito e benefício ocorrem ao engolir. Largar um item de duas mãos libera ambas no mesmo gesto. Para retirar a mochila das costas e apoiá-la no chão, usar 2 mãos e 2,5 s reais. Recolocá-la custa o mesmo.
- No banheiro, o primeiro e o último segundo real cuidam da roupa. No intervalo central, eliminar em fluxo uniforme o volume ou massa presente após o preparo. Na ação conjunta, os dois fluxos são simultâneos. Se interromper, fica pendente só o que sobrou e o ajuste da roupa, de 1 s real. Se o destino encher, o restante cai no chão. Fazer os dois e lavar as mãos com água já ao alcance custa 15 s reais e 150 mL.
- Para iniciar uma lavagem, exigir a água da linha. Gastá-la em fluxo uniforme. A limpeza do corpo é proporcional ao tempo cumprido. Mãos e peça só perdem a marca de sujeira ao completar a lavagem correspondente. A água servida recebe a sujeira e os resíduos removidos. Uma roupa molhada por acidente carrega o peso do resíduo até a limpeza.

### 6. Sono e apagão

[SleepSurfaces.csv](SleepSurfaces.csv) · A cada hora acordado, somar 60 min de vigília. Durante o sono, somente descontar os minutos da linha, multiplicados pela fração de recuperação restante após a penalidade de higiene.

|Name|WakeRelief_game_min_per_game_h|CleanRestFor16GameHours_game_h|CleanRestAt60x_real_s|
|---|---:|---:|---:|
|Bed|120|8|20|
|Sofa|96|10|25|
|Floor|80|12|30|

- Só deitar com as mãos vazias e espaço para o corpo. Sem cama ou sofá, usar o chão. Se a sujeira efetiva subir de 69 para 70 pt durante a noite, a cama passa a retirar 96 min de vigília por hora de jogo a partir desse instante.
- **Solo** acelera o mundo em 60 vezes ao adormecer. **Grupo** acelera apenas enquanto todos os sobreviventes conectados e vivos estiverem dormindo voluntariamente. Quem dormir sozinho no grupo recupera no relógio normal. Ao primeiro despertar, todos voltam à velocidade normal. Os outros podem continuar dormindo.
- Interromper a aceleração no instante do primeiro evento. Acordar a pessoa afetada ao cumprir o horário escolhido, zerar vigília, receber dano, ouvir um alerta de perigo, ter um hostil a até 6 m, atingir urgência crítica de banheiro ou entrar na faixa crítica de sede. Acordar também 1 h de jogo antes de um fechamento previsto como fatal. Bloquear o início enquanto houver perigo, sede ou banheiro em faixa crítica, vigília zerada ou previsão de morte na próxima hora de jogo.
- **Apagão em 24 h de vigília.** Avisar novamente às 23 h. Perder o controle por 4 s reais em velocidade normal e soltar os objetos sem fixação. Se estiver em pé ou em travessia, aplicar a queda. Ao recobrar o controle, fixar a vigília em 23 h e 30 min. O próximo apagão pode vir após mais 30 min de jogo, equivalentes a 75 s reais. O apagão não ativa aceleração.

### 7. Corrida, salto e travessia

**Impulso relativo** = 1,25 × massa magra em kg ÷ massa em movimento em kg × condição. É uma aproximação de jogo para a capacidade de mover o próprio corpo. A influência de carga e cansaço segue a direção observada em [testes de salto com carga](https://pubmed.ncbi.nlm.nih.gov/24050682/). Os coeficientes de travessia abaixo são escolhas de balanceamento.

- **Velocidade** = velocidade base × raiz quadrada de [(altura em cm ÷ 175) × impulso relativo]. Bases de 1,5 m/s real na caminhada, 3,2 m/s real no trote e 6 m/s real na arrancada. Agachado, usar metade da caminhada e o mesmo gasto por hora.
- **Fôlego** entre 0 e 100 pt. Multiplicar a recuperação da seção 2 pelo impulso relativo e dividir os gastos pelo impulso relativo. Com 0 pt, voltar à caminhada. Para iniciar trote ou arrancada, exigir 25 pt. Uma arrancada com impulso 1 e fôlego cheio dura 20 s reais. Dormindo sob aceleração, contar o tempo equivalente em velocidade normal.
- **Sobrecarga** acima de 80% da massa magra em carga externa impede trote, arrancada, salto e escalada. Permite andar, pousar os objetos ou redistribuir a carga. Uma mochila de 15 kg continua pesando 15 kg mesmo que as mãos estejam livres.
- **Salto livre** eleva os pés em até 35 cm × impulso relativo. Para as [peças de travessia da cidade](../../CIDADE_BOAS_PRATICAS.md), medir do apoio dos pés até o topo. Só há salto com apoio na cerca de 100 cm e na mureta de 120 cm. O muro de 220 cm exige escalada. Parede lisa e janela ficam bloqueadas.

[Traversal.csv](Traversal.csv) · Dividir o custo em pontos pelo impulso relativo e o tempo pela raiz quadrada do impulso relativo. Exigir as mãos indicadas durante todo o apoio. O custo sai no impulso inicial. Escolher a alternativa válida mais rápida com as mãos disponíveis.

|Name|Hands_count|BaseBreathCost_pt|BaseDuration_real_s|MinRelativeImpulse_ratio|
|---|---:|---:|---:|---:|
|FreeJump|0|12|0.7|0.50|
|OneHandVault|1|15|0.9|0.60|
|TwoHandVault|2|22|1.3|0.50|
|LowClimb|2|32|2.4|0.45|
|HighClimb|2|55|4|0.80|

- **Com uma mão**, o topo precisa ficar até 0,60 × altura em cm × raiz quadrada do impulso relativo. **Com duas mãos**, substituir 0,60 por 0,80. Se o salto ficar curto, a subida lenta permite transpor uma das duas peças baixas com apoio para os pés.
- **No muro alto**, o alcance das mãos precisa atingir o topo. Alcance em cm = 1,26 × altura em cm + 30 cm × impulso relativo. Verificar também o impulso mínimo da tabela. Uma pessoa pode alcançar a borda e ainda precisar tirar a mochila para erguer o corpo.
- Com fôlego abaixo do custo, bloquear antes do impulso. Com sobra de 0 a menos de 10 pt, avisar que forçar a travessia resulta em queda na chegada. Exigir a escolha de forçar. Com sobra de pelo menos 10 pt, a aterrissagem é estável se não houver interrupção. Suspender a variação contínua de fôlego durante o gesto já cobrado.

### 8. Quando a queda acontece

Uma queda por apagão em pé usa uma descida de metade da altura corporal. Na travessia interrompida, usar a descida vertical efetiva até o piso de chegada. Para uma travessia forçada que completa o arco, usar a altura do topo sobre o piso de chegada. Cair antes da metade do gesto deixa a pessoa no lado de origem. A partir da metade, deixa no outro lado. Itens soltos caem onde perderam o apoio.

**Impacto de jogo em joules** = massa em movimento em kg no início da queda × 9,81 m/s² × descida em m. Descontar 15% por mão já livre no início da queda, até 30%. Os objetos fixados permanecem no corpo. O restante escapa das mãos. Aplicar a maior faixa atingida e zerar o fôlego.

[FallEffects.csv](FallEffects.csv) · O atraso para levantar começa quando o personagem está consciente. Enquanto mancar, incluir a penalidade na soma das perdas da seção 1 e bloquear novas arrancadas. Em quedas sucessivas, cada efeito conserva seu horário de término e vale apenas o mais forte ainda ativo.

|Name|MinImpact_J|GetUp_real_s|Limp_game_min|PerformanceLoss_pct|
|---|---:|---:|---:|---:|
|Stumble|0|1.5|0|0|
|Bruise|450|2.5|30|10|
|Sprain|900|4|120|20|
|HardFall|1500|6|480|30|

Um corpo de 75 kg caindo 1 m com as duas mãos livres recebe 515 J após o desconto. Com 20 kg extras e as duas mãos ocupadas, recebe 932 J, perde os itens soltos e manca durante 2 h de jogo.

### 9. Estados físicos e mudança visível do corpo

**O jogador enxerga o próprio histórico de sobrevivência.** Visto de cima, o contorno dos ombros, a espessura dos braços, a cintura e as coxas mudam conforme o balanço da seção 3. Na criação, o corpo já aparece na forma escolhida. Durante a partida, cada fechamento às 07h estabelece o novo alvo visual. Distribuir a mudança de forma contínua pelas próximas 24 h de jogo, inclusive durante o sono acelerado.

O estado tem dois componentes independentes. Usar as medidas corporais permanentes ao fim do dia para nomeá-los. Cada faixa inclui o limite inferior.

- **Estrutura e musculatura aparente.** Dividir massa magra em kg pela altura em metros ao quadrado. Abaixo de 17 kg/m², estrutura leve. De 17 até menos de 21 kg/m², estrutura média. De 21 até menos de 24 kg/m², forte. A partir de 24 kg/m², muito forte. O índice é uma aproximação visual de jogo. A massa magra inclui outros tecidos além de músculo.
- **Camada de gordura.** Abaixo de 15%, magro. De 15% até menos de 25%, intermediário. De 25% até menos de 32%, encorpado. A partir de 32%, gordo. Os nomes descrevem a silhueta do jogo. Um sobrevivente pode estar **forte e magro** ou **forte e gordo**.
- **Efeito físico.** Para as mesmas mãos e equipamento, ganhar massa magra aumenta a carga que o personagem suporta. Ganhar gordura amplia a reserva para períodos de privação e aumenta o peso a erguer. As contas das seções 2, 3, 7 e 8 já aplicam esses efeitos. Cruzar o nome de uma faixa acrescenta zero bônus e zero penalidades.

[LeanShape.csv](LeanShape.csv) · Variação da largura de cada região em relação ao corpo de referência da mesma altura. Usar os dois pontos mais próximos que cercam o índice atual e interpolar proporcionalmente entre eles.

|Name|LeanIndex_kg_per_m2|ShoulderDelta_pct|UpperArmDelta_pct|WaistDelta_pct|ThighDelta_pct|
|---|---:|---:|---:|---:|---:|
|LightestBuild|11|-15|-28|-7|-20|
|LightBuild|16|-7|-14|-2|-10|
|ReferenceBuild|19.6|0|0|0|0|
|StrongBuild|23|8|20|3|12|
|LargestBuild|30|16|36|8|25|

[FatShape.csv](FatShape.csv) · Interpolar pelo percentual de gordura. A coluna de definição indica quanto do relevo muscular existente fica visível na pele descoberta. Perder gordura pode revelar músculos sem ganhar massa magra.

|Name|BodyFat_pct|ShoulderDelta_pct|UpperArmDelta_pct|WaistDelta_pct|ThighDelta_pct|VisibleDefinition_pct|
|---|---:|---:|---:|---:|---:|
|LowestFatShape|4|-2|-6|-17|-5|100|
|LeanShape|12|-1|-3|-10|-3|90|
|ReferenceShape|20|0|0|0|0|65|
|FullShape|35|4|14|24|13|20|
|HeavyShape|50|8|28|48|25|5|
|LargestShape|60|12|40|70|40|0|

Para cada região, somar as duas variações a 100% e multiplicar a largura de referência da mesma altura por essa fração. Fora das tabelas, manter a linha da extremidade mais próxima. Preservar altura, comprimento dos membros, tamanho das mãos e dos pés. Roupas flexíveis acompanham o contorno. Mochila, arma e peças rígidas conservam suas medidas e mudam de posição com o apoio no corpo.

**Leitura do progresso.** Na ficha, comparar a silhueta atual com a de 7 dias de jogo atrás, na mesma pose e escala. Antes de completar a primeira semana, comparar com a criação. Mostrar variações de peso corporal, gordura em kg e massa magra em kg. A ficha distingue o peso de hoje da carga externa e do peso passageiro. Fome, sede e sono acrescentam seus sinais imediatos enquanto durarem, sem alterar as medidas permanentes.

## Casos especiais

### Mesma rua, corpos diferentes

[BodyExamples.csv](BodyExamples.csv) · Condição de 100%, fôlego cheio, variação passageira de 0 kg e piso nivelado. Os alcances calculados continuam sujeitos ao tipo de obstáculo. A duração de arrancada parte de 100 pt com impulso constante.

|Name|Height_cm|BodyMass_kg|BodyFat_pct|FatMass_kg|LeanMass_kg|Load_kg|Sprint_m_per_real_s|Sprint_real_s|OneHandMax_cm|TwoHandMax_cm|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|ShortAdult|155|55|20|11|44|0|5.65|20|93|124|
|ReferenceAdult|175|75|20|15|60|0|6|20|105|140|
|LoadedAdult|175|75|20|15|60|15|5.48|16.67|95.9|127.8|
|HigherFatAdult|175|75|35|26.25|48.75|0|5.41|16.25|94.6|126.2|
|LoadedHigherFatAdult|175|75|35|26.25|48.75|15|4.94|13.54|86.4|115.2|
|TallAdult|210|110|20|22|88|0|6.57|20|126|168|

**Na mureta de 120 cm**, o adulto de 155 cm precisa das duas mãos. O de 210 cm consegue passar com uma. Com 75 kg, 35% de gordura e mochila de 15 kg, a saída é subir devagar ou retirar a mochila. Ao retirar a mochila, ela fica no lado de origem.

**Na cerca de 100 cm**, o adulto de referência com a mochila de 15 kg chega após 12 s reais de arrancada com 28 pt. O salto com duas mãos custa 26,4 pt e deixa 1,6 pt para pousar. Descansar parado por 2,1 s reais antes do salto eleva a sobra para mais de 10 pt. O tempo necessário aumenta se a sede atingir a faixa crítica.

### O mesmo sobrevivente ao longo das semanas

- **Emagrecimento.** Partindo de 75 kg, 175 cm e 20% de gordura, passar 14 dias de jogo com saldo de −976 kcal/dia e até duas condições de recuperação cumpridas. A cada dia saem 20 g de massa magra e 100 g de gordura. O corpo termina com 59,72 kg de massa magra, 13,60 kg de gordura e **73,32 kg no total**. A gordura cai para 18,55%. O alvo da cintura fica cerca de 1,9% mais estreito, ainda na mesma faixa visual.
- **Ganho de força.** Partindo de 80 kg, 175 cm e 20% de gordura, cumprir os três requisitos e manter saldo de +300 kcal/dia por 16 dias de jogo. A massa magra sobe de 64 para 64,32 kg. O índice passa de 20,898 para 21,002 kg/m², entrando na faixa forte. O limite de carga externa para correr sobe de 51,20 para 51,46 kg. A silhueta já vinha mudando antes da troca de faixa.
- **Forte e gordo.** Aos 175 cm, 100 kg e 35% de gordura, há 65 kg de massa magra e índice de 21,22 kg/m². Os ombros são cerca de 7,8% mais largos e a cintura 25,4% mais larga que a referência. A musculatura tem 20% do relevo visível. Sem equipamento, o impulso relativo é 0,8125 em condição plena.

### Um dia completo no abrigo e na rua

[DailyRoutine.csv](DailyRoutine.csv) · Corpo de referência, carga externa desprezível, rotina já estabelecida, sem acidentes. O tempo de cada ação parada integra o repouso. Distribuir o trote em trechos intercalados com caminhada. A duração real abaixo usa o relógio normal.

|Name|Duration_game_h|Duration_real_min|EnergyUsed_kcal|WaterUsed_mL|UrineProduced_mL|BodyDirtAdded_pt|
|---|---:|---:|---:|---:|---:|---:|
|DailyRest|8|20|720|640|400|8|
|DailyWalk|6|15|720|660|300|12|
|DailyJog|2|5|480|400|100|10|
|DailySleep|8|20|480|400|200|8|
|DailyTotal|24|60|2400|2100|1000|38|

- **Refeições.** Das 07h às 13h e das 13h às 19h, cada período soma 2 h de repouso, 3 h de caminhada e 1 h de trote. Repor 840 kcal e 720 mL pela manhã, 780 kcal e 690 mL no almoço e o mesmo no jantar. A água inclui a que veio nos alimentos. Após 4 h de repouso e 8 h de sono, sobram 960 kcal e 480 mL na manhã seguinte, antes da reposição.
- **Duas pausas.** Com 200 mL ao acordar, a bexiga chega a cerca de 500 mL às 13h e volta a 500 mL às 23h se esvaziada no almoço. Três porções com 300 g de sólidos cada e resíduo de 50 g cada rendem 150 g por dia. Resolver os dois juntos às 23h permite dormir até as 07h com cerca de 200 mL e 50 g ao acordar.
- **Três pausas.** Antecipar para 11h, 18h e 23h divide a urina em cerca de 400, 350 e 250 mL e evita urgência na rua. Lavar as mãos em cada parada gasta 450 mL adicionais. Separar **2,55 L** para ingestão e mãos nesse dia ou **4,05 L** se incluir uma lavagem corporal.
- **Sono interrompido.** Deitar com 400 mL na bexiga acorda o personagem após 2 h de jogo, aos 450 mL. Em aceleração de 60 vezes, são 5 s reais. Numa cama limpa, ele recuperou 4 h de vigília. A retomada do sono exige resolver a urgência.

### Conferência dos prazos

[ReserveChecks.csv](ReserveChecks.csv) · Partir do máximo, sem reposição e com taxas fixas do corpo de referência. As linhas de arrancada isolam o gasto por atividade para comparação. O fôlego impede manter esse ritmo continuamente. Saldo hídrico zero marca o começo da dívida.

|Name|Warning_game_min|Warning_real_min|Empty_game_min|Empty_real_min|
|---|---:|---:|---:|---:|
|RestHunger|600|25|1200|50|
|RestThirst|450|18.75|900|37.5|
|SprintHunger|150|6.25|300|12.5|
|SprintThirst|100|4.17|200|8.33|

- **Queda durante um gole.** Se o personagem engoliu 100 mL de uma garrafa de 500 mL e caiu antes do terceiro gole, recebeu 100 mL. A garrafa cai com 400 mL antes de eventual derramamento. Uma garrafa aberta deitada perde 100 mL/s real até ser erguida ou esvaziar. O líquido fica no piso.
- **Troca de duração do dia.** Preservar horas já vividas, porções, resíduos em trânsito, fôlego e dívidas. Recalcular apenas a duração real do tempo de mundo que falta. Retomar uma partida preserva os mesmos valores e o lugar de cada objeto.

## Perguntas em aberto

As escolhas de criação, evolução corporal, banheiro, apagão, sono em grupo e travessia forçada estão definidas. Restam perguntas para a primeira sessão de teste.

- A perda de desempenho no primeiro dia e o prazo nominal de 12 dias mantêm a busca por comida urgente depois que o jogador garante água?
- Pela câmera de cima, dá para perceber o afinamento da cintura e o crescimento dos ombros na comparação semanal, inclusive com roupa?
- Em uma saída de 6 h de jogo, o jogador encontra tempo para guardar a garrafa e passar a cerca antes de perder o fôlego?
- Depois de três dias, o jogador ainda consegue manter duas ou três pausas diárias e completar o sono quando economiza água de lavagem?
