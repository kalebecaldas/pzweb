> Cópia de 23/12/2026, escrita para a versão Unreal. Pode citar arquivos que não estão aqui. Onde discordar do LEIA_PRIMEIRO.md, vale o LEIA_PRIMEIRO.

# Project Zombie · Características pessoais

## Objetivo

Dar ao jogador motivos pessoais para tomar decisões diferentes na mesma rua. Um sobrevivente míope que perdeu os óculos precisa se aproximar da oficina para distinguir a ferramenta no chão. Outro, com boa audição, pode ouvir o arrastar de pés antes de contornar a esquina. Nenhum dos dois sabe quantos zumbis estão atrás da parede.

## Regras

### Escolha na criação

Inserir **Características pessoais** depois das [aptidões](Atributos.md) e antes da ficha final. A sequência fica **identidade → corpo → passado → aptidões → características → revisão**. A etapa é opcional. Quem seguir sem marcar nada mantém as regras do [corpo](../01_Necessidades_do_jogador/Necessidades_do_jogador.md).

1. Começar com 0 pontos de características. Cada limitação concede 1 ponto, cada vantagem custa 1 ponto e cada hábito misto custa 0. Permitir até 4 escolhas, com no máximo 2 vantagens e 2 limitações. Cada característica só pode entrar uma vez.
2. Deixar o jogador experimentar qualquer ordem. Para confirmar, o saldo precisa ser maior ou igual a zero, sem incompatibilidades. Em caso de conflito, mostrar as duas escolhas e permitir remover uma delas. Nunca substituir automaticamente.
3. Cada escolha mostra **quando atua, o que muda e como lidar com ela**. Atualizar os exemplos da ficha imediatamente. Mostrar os dois lados de cada hábito misto antes da confirmação.
4. Pontos restantes expiram ao começar. Nenhum ponto passa para as 8 unidades de aptidão ou os 16 pontos de [profissão e hobby](Profissoes_e_hobbies.md). Todas as profissões aceitam todas as características. Gordura, peso e aparência não escolhem hábitos pelo jogador.
5. Depois de começar, o histórico fica registrado. É possível compensar a miopia, passar pela abstinência ou controlar o medo com luz. Nenhuma dessas mudanças abre uma vaga para trocar características ou remove a vantagem escolhida.

### Como combinar os efeitos

- Primeiro verificar o objeto, as mãos, o espaço, a iluminação, os obstáculos e a condição corporal. Depois aplicar a aptidão, a técnica e a característica apenas à etapa afetada.
- Um som precisa existir e um objeto precisa estar visível. As características sensoriais preservam oclusão e escuridão. Nunca revelar inventário de contêiner fechado, localização exata de inimigo oculto ou direção de um som que não chegou ao personagem.
- Somar atrasos de preparação conforme a regra de precisão. Multiplicar os demais fatores, uma vez por causa. Manter o teto de 100 pontos de fôlego, o limite corporal de 45% de perda de desempenho e a margem de 10 pontos para pousar em segurança.
- Avisar quando um efeito começar ou terminar. Durante a partida, mostrar o motivo junto da ação afetada. Antes de saltar, a ficha pode indicar “Abstinência · descanse 2,3 s para pousar em segurança”. Arredondar a espera para cima em décimos de segundo.

## Números

**1 dia de jogo = 24 h de jogo = 60 min reais** no padrão ajustável. Uma hora de jogo dura 150 s reais. Sono e abstinência seguem o relógio do mundo, inclusive sob aceleração. Gestos e reações usam segundos reais de ação. Os valores são propostas de balanceamento do jogo.

### Catálogo inicial

[PersonalTraits.csv](PersonalTraits.csv) · Saldo positivo concede pontos e negativo consome pontos. Uma célula vazia na coluna de incompatibilidade indica escolha livre dentro do orçamento.

|Name|Caracteristica|Categoria|Saldo_pt|Incompativel_ID|Efeito_na_ficha|
|---|---|---|---|---|---|
|KeenHearing|Boa audição|Vantagem|-1|ReducedHearing|Ouve sons externos 20% mais longe enquanto está acordado|
|QuietSteps|Passos leves|Vantagem|-1|HeavySteps|Reduz em 15% o raio dos passos ao andar ou agachar|
|SteadyHands|Mãos firmes|Vantagem|-1||Reduz de 0.8 para 0.4 s reais o preparo extra por susto|
|CampSleeper|Acostumado a dormir fora|Vantagem|-1||Recupera mais vigília no sofá e no chão|
|ShortSight|Miopia|Limitação|1||Sem óculos distingue detalhes a até 8 m|
|SmokingHabit|Tabagismo|Limitação|1||A falta de cigarro reduz temporariamente a recuperação de fôlego|
|FearOfDark|Medo do escuro|Limitação|1||No escuro precisa de mais 0.6 s reais para iniciar tarefas de precisão|
|ReducedHearing|Audição reduzida|Limitação|1|KeenHearing|O alcance dos sons externos diminui 20% enquanto está acordado|
|HeavySteps|Passos pesados|Limitação|1|QuietSteps|Aumenta em 20% o raio dos passos ao andar ou agachar|
|LightSleeper|Sono leve|Mista|0||Percebe perigo dormindo a 9 m e precisa desse espaço para adormecer|
|SmallBites|Pequenas mordidas|Mista|0|LargeBites|Engole o primeiro bocado mais cedo e demora mais na refeição inteira|
|LargeBites|Grandes mordidas|Mista|0|SmallBites|Termina a refeição mais cedo e demora mais para engolir o primeiro bocado|

### Visão, som e objetos

- **Miopia.** Usar como referência 24 m para identificar detalhes visíveis, como o tipo de ferramenta no chão ou o que uma pessoa leva na mão. Sem correção, limitar a 8 m. Além disso, preservar silhueta, movimento e obstáculos dentro da visibilidade normal. Em qualquer estado, respeitar o menor alcance entre iluminação, visibilidade e reconhecimento. Texto dos menus, legenda e nitidez da tela permanecem iguais para todos.
- **Óculos pessoais.** O sobrevivente míope começa com um único par no rosto. Ele pesa 0,03 kg e ocupa 0,08 L ao ser guardado. Já entra na carga externa. Usar ou retirar exige 1 mão por 0,8 s real, além do acesso ao bolso, chão ou mochila. Um par compatível e íntegro restaura o alcance de referência. A 900 J ou mais de impacto de jogo após a proteção das mãos, o par no rosto cai no ponto de aterrissagem. Só volta ao rosto após ser recolhido e colocado. Sem uma mão livre, fica no chão. A ficha compara o alcance com e sem correção.
- **Audição.** Usar o raio que restou depois de portas, paredes e ruído ambiente. Para o ouvinte acordado, multiplicar por 1,20 com boa audição ou por 0,80 com audição reduzida. Um som bloqueado continua com alcance zero. Alterar também a indicação visual de som para quem joga sem áudio. O alcance de audição dos zumbis permanece independente.
- **Passos.** Multiplicar o raio emitido por 0,85 ou 1,20 antes de considerar o ambiente e o ouvinte. Usar o raio do ritmo e do piso atuais. Trote, arrancada, queda, vidro quebrado, alarme e objetos derrubados mantêm o próprio ruído. Andar com calma continua sendo uma escolha.

### Susto, luz e mãos

Usar as tarefas de precisão de [sangue-frio](Atributos.md). Contam costura, primeiros socorros, manejo de armas, mecânica e elétrica.

- **Medo do escuro.** Ativar após 10 s reais acordado com iluminação local abaixo de 20% de uma área plenamente iluminada. Desativar após 3 s reais contínuos com pelo menos 20%. Interromper uma contagem antes do prazo zera apenas essa contagem. Adormecer limpa o efeito e as contagens. O medo por si só não impede o sono.
- **Mãos firmes.** Durante o susto, trocar o acréscimo de 0,8 s real por 0,4 s real. A duração do susto continua determinada por sangue-frio. A vantagem não reduz o custo de procurar a ferramenta.
- **Acúmulo.** Somar o atraso de susto ao de escuridão e limitar o total a 1,2 s reais por tarefa. Avaliar ao começar o trabalho técnico, depois de pegar o material. Continuar o mesmo gesto não gera nova cobrança. Uma fonte de luz só ajuda quando de fato ilumina o local. Para trabalhar com duas mãos, apoiar a lanterna numa superfície ou contar com a luz de outra pessoa.

### Sono

**Sono leve** muda de 6 para 9 m a distância que impede adormecer ou interrompe o sono quando há um hostil. Usar a distância inclusive no limite. A vantagem é acordar mais cedo. O preço é perder noites de descanso em locais movimentados. Ao despertar em grupo, a aceleração para todos cessa no mesmo instante. Danos, alarmes, sede e urgência de banheiro continuam valendo. As duas características de audição atuam somente acordado.

[TraitSleep.csv](TraitSleep.csv) · Recuperação em minutos de vigília removidos por hora de sono. A última coluna mostra o tempo necessário para remover 16 h de vigília sem penalidade de higiene.

|Name|Superficie_ID|Base_min_jogo_por_h_jogo|Com_CampSleeper_min_jogo_por_h_jogo|Sono_com_CampSleeper_h_jogo|
|---|---|---:|---:|---:|
|TraitBed|Bed|120|120|8|
|TraitSofa|Sofa|96|108|8.889|
|TraitFloor|Floor|80|96|10|

Aplicar a perda de higiene depois de escolher a taxa. No chão, com a vantagem e 70 pontos de sujeira, a recuperação cai para 76,8 min de vigília por hora de jogo. Zerar 16 h de vigília levaria 12,5 h de jogo se a sujeira permanecesse nessa faixa. A evolução diária das aptidões conta as horas realmente dormidas.

### Tabagismo

O relógio começa em zero às 07h do primeiro dia e mede o tempo de jogo desde o último cigarro concluído. A proposta permite atravessar todo o período sem fumar. O efeito recai apenas sobre a recuperação de fôlego acordado, em repouso ou caminhada, depois de aplicar o condicionamento.

[SmokingStages.csv](SmokingStages.csv) · O início da faixa é inclusivo e o fim é exclusivo. Última faixa sem prazo final. O equivalente real considera o relógio normal.

|Name|Inicio_h_jogo|Fim_h_jogo|Inicio_min_reais|Recuperacao_folego_pct|
|---|---:|---:|---:|---:|
|SmokingStart|0|8|0|100|
|SmokingUrge|8|24|20|95|
|SmokingPeak|24|72|60|88|
|SmokingFade|72|120|180|95|
|SmokingResolved|120||300|100|

Após cinco dias de jogo sem fumar, a penalidade termina. A característica fica registrada como **hábito superado**. Consumir outro cigarro reabre a sequência. A recuperação nunca ultrapassa o valor que o mesmo personagem teria sem a característica.

O histórico não entrega cigarros nem isqueiro. A ação exige 1 cigarro de 0,001 kg e 0,003 L e um isqueiro de 0,02 kg e 0,025 L com pelo menos 1 carga. Com os dois itens já nas mãos, o gesto ocupa 2 mãos por 2 s reais e depois 1 mão por mais 10 s reais. No fim dos primeiros 2 s, gastar 1 carga e comprometer o cigarro. Antes desse ponto, cancelar preserva os itens. Depois, a interrupção deixa o cigarro inutilizado e o relógio continua. Só a conclusão reinicia o relógio. A bituca permanece no local de descarte. O isqueiro precisa voltar a um lugar físico.

### Hábitos alimentares

[TraitMeals.csv](TraitMeals.csv) · Cada bocado concluído transfere a porção real. Na última coluna, a refeição de 300 g já está na mão e cabe no estômago.

|Name|Perfil_ID|Bocado_g|Gesto_com_uma_mao_s_reais|Gesto_com_talher_s_reais|Refeicao_300g_uma_mao_s_reais|
|---|---|---:|---:|---:|---:|
|RegularMeal|Default|50|1.20|1.50|7.2|
|SmallMeal|SmallBites|25|0.75|0.90|9.0|
|LargeMeal|LargeBites|75|1.50|1.80|6.0|

Com utensílio, exigir as duas mãos do tema 1. Se restar menos comida ou espaço no estômago que um bocado, reduzir a porção mantendo o tempo do gesto. Se interromper antes de engolir, a fração permanece no alimento em mãos. A mesma porção completa fornece as mesmas kcal, proteína, água e resíduos nos três perfis. Os goles continuam em 50 mL por 0,6 s real.

## Casos especiais

- **Vigia com boa audição, miopia e sono leve.** Saldo zero. Acordado, percebe a até 12 m um som que chegaria a 10 m em condições normais. Dormindo, um hostil a 8 m já o acorda. Se perdeu os óculos, precisa se aproximar para reconhecer um objeto a 12 m.
- **Mecânico com mãos firmes e medo do escuro.** Saldo zero. No escuro e após um susto, a inspeção de nível 2 demora 9 s de trabalho mais 1 s de preparação. Com luz suficiente há pelo menos 3 s reais, o total cai para 9,4 s enquanto o susto durar. Somar o acesso às ferramentas separadamente.
- **Começo de uma perseguição.** Ao interromper uma refeição de uma mão depois de 1 s real, o sobrevivente de pequenas mordidas já engoliu 25 g. Os outros dois perfis ainda não engoliram nada.
- **Cerca durante a abstinência.** Para o corpo de referência com mochila de 15 kg e aptidões no nível 2, a pausa após 12 s de arrancada sobe de 2,1 para 2,3 s reais na faixa de 88%. A cerca de 1 m continua exigindo duas mãos. Forçar com menos de 10 pontos de sobra ainda provoca queda.
- **Mudança do relógio.** Com dias de 120 min reais, os cinco dias de jogo de abstinência duram 600 min reais em velocidade normal. Uma refeição de grandes mordidas com 300 g em uma mão continua levando 6 s reais.
- **Salvar e retomar.** Preservar escolhas, óculos e demais objetos em suas posições, contagens de luz, susto, estágio de abstinência e frações já consumidas. Tempo com o mundo pausado não avança as contagens.

## Perguntas em aberto

- O despertar a 9 m cria tempo para fugir sem interromper o descanso repetidamente na casa inicial da Rua Sul?
- O risco de perder os óculos a partir de 900 J compensa a vantagem comprada ou a miopia acaba sendo uma escolha quase gratuita?
- Depois de cinco dias, o tabagismo superado se torna a escolha dominante nas campanhas longas?
