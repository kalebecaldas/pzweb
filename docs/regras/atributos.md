> Cópia de 23/12/2026, escrita para a versão Unreal. Pode citar arquivos que não estão aqui. Onde discordar do LEIA_PRIMEIRO.md, vale o LEIA_PRIMEIRO.

# Project Zombie · Atributos do sobrevivente

## Objetivo

Deixar o jogador prever o que conseguirá fazer com o corpo escolhido. A ficha deve responder a perguntas como **“consigo voltar do mercado com 15 kg e passar uma cerca segurando a lanterna?”**. Cada atributo precisa mudar uma decisão que o jogador reconheça durante a partida.

## Regras

### O que vem do corpo

A [ficha corporal](../01_Necessidades_do_jogador/Necessidades_do_jogador.md) continua responsável pela altura entre 155 e 210 cm, peso, gordura, massa magra, necessidades e variação de peso durante o dia. Calcular os resultados usando o estado atual.

- **Força para transportar carga** aparece na ficha como o limite em kg de carga externa para continuar correndo, equivalente a 80% da massa magra. Acima desse valor só é possível andar. A capacidade de cada recipiente e a disponibilidade das mãos continuam valendo.
- **Mobilidade** aparece em velocidade de arrancada, altura de apoio com uma e duas mãos e tempo de travessia. Usar altura, massa em movimento e condição conforme o tema 1.
- **Fôlego** começa em 100 pontos e se traduz em segundos possíveis de arrancada. Iniciar uma corrida exige pelo menos 25 pontos. Com 0 pontos, voltar à caminhada.
- **Condição atual** reúne as penalidades do corpo e das quedas, com perda máxima de 45%. Fome, sede, sono e ferimentos não apagam o aprendizado. A sujeira afeta o descanso e pode comprometer a recuperação da noite.

Esses quatro resultados são calculados. O jogador vê as consequências de mudar o corpo imediatamente. A profissão, o hobby e o nome do estado visual nunca acrescentam um segundo bônus de força, velocidade ou resistência.

### O que o jogador escolhe

As quatro aptidões treináveis são **condicionamento, equilíbrio, destreza e sangue-frio**. Cada uma começa em nível 2. Na criação é possível manter tudo equilibrado ou transferir 1 nível de uma aptidão para outra, uma única vez. A soma inicial é 8 e as únicas distribuições permitidas são 2/2/2/2 ou qualquer ordem de 3/2/2/1. É possível desfazer a escolha antes de confirmar.

Depois da criação cada uma evolui pela prática até o nível 4. Não há redistribuição, bônus por profissão, penalidade de idade ou multiplicador por aparência. As [perícias do ofício e do hobby](Profissoes_e_hobbies.md) medem o que o personagem sabe fazer.

Em seguida, abrir a etapa opcional de [características pessoais](Caracteristicas_pessoais.md). Ela tem saldo próprio. Ao revisar a ficha, mostrar o efeito junto do resultado, preservando os níveis das aptidões.

### Ordem de uma ação

1. Verificar se o personagem alcança o alvo, dispõe das mãos e dos objetos necessários e permanece abaixo do limite de carga quando a ação exigir. Uma técnica aprendida só muda a exigência de mãos quando a descrição daquela ação permitir.
2. Calcular o impulso e as limitações corporais do tema 1. Aplicar uma vez o modificador de aptidão à etapa correspondente.
3. Mostrar tempo, fôlego, mãos e consequência prevista antes da confirmação. Rever se a carga ou a condição variar antes de começar.
4. Executar acesso, trabalho e retorno do objeto em sequência. Ao interromper, preservar o que já ocorreu. Uma nova tentativa exige acesso ao mesmo objeto ou a um substituto real.

## Números

**1 dia de jogo = 24 h de jogo = 60 min reais** no padrão ajustável. Treino e fechamento diário seguem o tempo de jogo. Fôlego, gestos e sustos seguem segundos reais de ação. As linhas abaixo são valores iniciais para teste.

### Aptidões

[AptitudeEffects.csv](AptitudeEffects.csv) · Ler cada coluna pelo nível da aptidão correspondente. A linha 2 mantém os valores do tema 1 em condições normais.

|Name|Nivel|Recuperacao_de_folego_pct|Custo_de_travessia_pct|Tempo_de_acesso_pct|Duracao_do_susto_s_reais|
|---|---:|---:|---:|---:|---:|
|TrainingOne|1|92|105|105|6|
|TrainingTwo|2|100|100|100|4|
|TrainingThree|3|108|95|95|3|
|TrainingFour|4|116|90|90|2|

- **Condicionamento.** Multiplicar a recuperação de fôlego em repouso acordado ou caminhada pela fração da primeira coluna de efeito. No teto de 100 pontos, interromper a recuperação. Manter os custos de corrida e o sono do tema 1. O resultado muda a pausa necessária entre duas fugas.
- **Equilíbrio.** Multiplicar o custo de fôlego de salto livre, salto com apoio e escalada após dividir pelo impulso relativo. Manter o alcance, a altura, a duração, as mãos e os limites de impulso do tema 1. Se faltar fôlego para o gesto, bloquear. Se sobrarem de 0 a menos de 10 pontos, oferecer a opção de forçar com queda garantida. Com 10 pontos ou mais, a aterrissagem é estável na ausência de interrupção.
- **Destreza.** Multiplicar só o tempo de pegar ou guardar um objeto no bolso, mochila ou chão. O acesso é um gesto separado do trabalho técnico. Manter os tempos de beber, mastigar, dormir, usar o banheiro, largar um objeto, tirar a mochila das costas e levantar de uma queda.
- **Sangue-frio.** Quando o personagem se solta de um agarre ou recebe um golpe de zumbi, começar o susto. Enquanto durar, iniciar uma tarefa de precisão acrescenta 0,8 s reais de preparação. Contam costura, primeiros socorros, manejo de armas, mecânica e elétrica. Usar o nível de sangue-frio para a duração. Um novo evento reinicia o prazo, sem somar penalidades. Uma tarefa em curso conserva o tempo já calculado. Caminhar, correr, soltar itens e saltar continuam disponíveis pelas regras físicas normais.

**Exemplo de etapas.** Um mecânico de nível 2, destreza 3, retira a ferramenta da mochila em 2,375 s reais. A inspeção leva 9 s e guardar a ferramenta leva 2,375 s. Total de 13,75 s reais. Se ainda estiver assustado ao iniciar a inspeção, o total sobe para 14,55 s. A perícia só reduz a inspeção e a destreza só reduz os dois acessos.

Com características pessoais, aplicar a faixa de tabagismo à recuperação de fôlego depois do condicionamento. A característica Mãos firmes reduz a preparação por susto para 0,4 s real. Somar em seguida o atraso de medo do escuro, quando ativo, e limitar a preparação extra a 1,2 s reais. A duração do susto e o tempo de acesso ficam intactos.

### Evolução das aptidões

Cada aptidão pode ganhar 1 marca no fechamento das 07h de jogo. Contar as atividades das 24 h anteriores. Exigir pelo menos 6 h de sono efetivo nesse período para consolidar a prática física ou mental. Se o sono faltar, guardar no máximo 1 marca pendente por aptidão até a próxima noite suficiente. Marcas pendentes e novas juntas rendem no máximo 1 marca por fechamento. A vigília e a evolução de massa magra continuam com as regras próprias do tema 1. O jogador recebe as marcas durante a rotina, sem abrir um menu de treino.

[AptitudePractice.csv](AptitudePractice.csv) · Os zeros indicam requisitos ausentes. Uma mesma atividade pode contribuir para a perícia da tarefa e uma aptidão corporal.

|Name|Aptidao|Esforco_min_jogo|Eventos_distintos_qtd|Criterio|
|---|---|---:|---:|---|
|Conditioning|Condicionamento|30|0|Somar trote ou arrancada ou caminhada com carga de pelo menos 20% da massa magra|
|Balance|Equilíbrio|0|3|Transpor três obstáculos diferentes com pelo menos 10 pontos de fôlego na chegada|
|Dexterity|Destreza|0|3|Completar três tarefas de campo em alvos distintos usando objetos recuperados do bolso ou da mochila|
|Composure|Sangue-frio|0|1|Escapar de uma perseguição confirmada e permanecer 10 min de jogo fora de perseguição sem novo golpe ou agarre|

[AptitudeGrowth.csv](AptitudeGrowth.csv) · Ao subir de nível, gastar as marcas da linha e começar a nova faixa em zero. O ponto inicial não muda a exigência da faixa atual. No nível 4 encerrar a contagem. Não há redução por inatividade.

|Name|Nivel_atual|Marcas_para_subir_qtd|Dias_validos_ate_o_teto_qtd|
|---|---:|---:|---:|
|StartLow|1|3|21|
|StartStandard|2|6|18|
|StartHigh|3|12|12|
|FullyTrained|4|0|0|

### Uma cerca depois da corrida

[FenceComparison.csv](FenceComparison.csv) · Sobrevivente de 175 cm, 75 kg e 20% de gordura, condição plena, mochila de 15 kg, massa passageira de 0 kg e duas mãos livres. Ele gasta 72 dos 100 pontos em 12 s reais de arrancada. Chega com 28 pontos a uma cerca de 100 cm. Os tempos de espera em repouso foram arredondados **para cima** em décimos de segundo para garantir a margem de 10 pontos.

|Name|Condicionamento_nivel|Equilibrio_nivel|Destreza_nivel|Sangue_frio_nivel|Custo_pt|Sobra_sem_pausa_pt|Pausa_segura_s_reais|
|---|---:|---:|---:|---:|---:|---:|---:|
|EvenProfile|2|2|2|2|26.40|1.60|2.1|
|EnduranceProfile|3|2|1|2|26.40|1.60|1.9|
|BalanceProfile|2|3|2|1|25.08|2.92|1.7|
|QuickHandsProfile|2|1|3|2|27.72|0.28|2.4|

Nos quatro casos o alcance com uma mão é 95,9 cm. Com duas, 127,8 cm. Quem estiver segurando a lanterna precisa liberar a mão ou pousar a mochila. Forçar imediatamente provoca uma queda nos quatro casos. A pausa segura considera que o personagem ficou parado durante todo o intervalo. Se ele guardar a lanterna parado, a recuperação desse gesto já conta para a pausa.

## Casos especiais

- **Mesmo ofício, corpos diferentes.** Com 75 kg e 20% de gordura, são 60 kg de massa magra e limite de carga de 48 kg para correr. Com os mesmos 75 kg e 35% de gordura, são 48,75 kg de massa magra e limite de 39 kg. Ambos podem ser bombeiros e conhecer as mesmas técnicas.
- **Mãos ocupadas.** Um personagem com destreza 4 precisa das duas mãos para tirar a garrafa da mochila. O acesso leva 2,25 s reais. Sem as mãos, o gesto fica bloqueado e a garrafa permanece guardada.
- **Queda e susto simultâneos.** O tempo para recuperar a consciência e levantar permanece inteiro. O susto corre em paralelo. A preparação extra só ocorre se o susto ainda estiver ativo ao iniciar o trabalho de precisão.
- **Revisão da ficha.** Mostrar o mesmo personagem com 0 kg e 15 kg de equipamento, em condição plena, com mãos vazias. Exibir velocidade em m/s, duração da arrancada em s reais, mãos para a cerca de 1 m e pausa após 12 s de corrida. Se a corrida acabar antes, exibir a duração atingida e recalcular a pausa com 0 pontos. Se o apoio ou o impulso forem insuficientes, mostrar qual restrição precisa mudar.

## Perguntas em aberto

- Na criação, os jogadores entendem o efeito de transferir um nível ao comparar a pausa para a mesma cerca?
- O ganho de destreza aparece em buscas sob pressão sem tornar a troca de objetos rápida demais?
- Uma perseguição concluída por dia é suficiente para treinar sangue-frio sem incentivar encontros desnecessários?
