> Cópia de 23/12/2026, escrita para a versão Unreal. Pode citar arquivos que não estão aqui. Onde discordar do LEIA_PRIMEIRO.md, vale o LEIA_PRIMEIRO.

# Project Zombie · Profissões e hobbies

## Objetivo

Responder a duas perguntas na criação do sobrevivente. **Como você ganhava a vida? O que fazia no tempo livre?** Cada resposta deve mudar uma decisão no primeiro dia, seja onde procurar recursos, qual tarefa assumir no grupo ou quanto tempo se expor a uma horda.

O ferroviário que gostava de cozinhar reconhece o sentido de uma passagem recente pelos trilhos e sabe porcionar uma refeição. O mecânico que consertava eletrodomésticos consegue avaliar um veículo e um gerador. Ambos podem aprender os ofícios um do outro.

## Regras

### O que o passado oferece

1. Escolher **uma profissão ou um histórico de bicos**. A profissão dá 8 pontos de prática na perícia principal e 4 na secundária. Quem fazia bicos escolhe três perícias diferentes e recebe 4 pontos em cada.
2. Escolher **um hobby livre**. Ele soma 4 pontos à perícia correspondente. O jogador pode aprofundar algo que já conhece. Todos começam com 16 pontos ao todo. Perícias sem experiência começam no nível 0. Os pontos do histórico não consomem o limite de prática do primeiro dia.
3. Cada profissional lembra de um lugar do [mapa de Irvington](../Irvington_Pocket/mapa.json). Mostrar sua posição, a rua da frente e a utilidade que tinha antes do surto. Quem fazia bicos escolhe entre os dois parques de trailers e a mercearia do bairro. A lembrança permanece disponível até depois de uma visita. Estoque, portas, energia, zumbis e bloqueios só se revelam no local.
4. A cena inicial continua na casa da Rua Sul, coluna 9 e linha 25. Profissão e hobby não acrescentam itens, chaves, roupas, munição ou privilégios de acesso. Um policial precisa encontrar uma arma. Um carpinteiro precisa encontrar ferramenta e madeira.
5. A profissão determina apenas a experiência inicial e a lembrança. Depois da criação, o mesmo nível produz a mesma técnica e a mesma velocidade de aprendizado para qualquer personagem. A altura, a musculatura e as [aptidões físicas e mentais](Atributos.md) são independentes do trabalho anterior.

### Como escolher na criação

Mostrar primeiro uma situação concreta da perícia principal, a secundária e o local conhecido. Ao escolher o hobby, mostrar o resultado acumulado e a próxima técnica alcançável. Trocar de profissão antes de confirmar recalcula os 16 pontos do zero. Depois de confirmar, o histórico fica registrado e o jogador aprende outras perícias pela prática.

Na sequência, escolher as [aptidões](Atributos.md) e até 4 [características pessoais](Caracteristicas_pessoais.md) antes da revisão. A troca de profissão ou hobby preserva essas escolhas. Por exemplo, o vigia pode ter miopia e boa audição. Sua técnica de furtividade permanece a mesma enquanto a percepção depende dos óculos e do som disponível.

## Números

**1 dia de jogo = 24 h de jogo = 60 min reais** no padrão ajustável. Cada hora de jogo leva 150 s reais. Tempos de gesto em segundos reais acompanham a ação. Duração de treino, registros de passagem e limites diários acompanham o relógio do mundo. Os efeitos abaixo são propostas para o primeiro teste.

### Profissões de Irvington

[Professions.csv](Professions.csv) · Cada linha representa um histórico completo antes de escolher o hobby. A coluna de local usa os identificadores da planta revisada. Na última linha, escolher três perícias e um dos três locais.

|Name|Profissao|Principal|Secundaria|Escolhas_livres_qtd|Local_ID|Rua_da_frente|
|---|---|---|---|---:|---|---|
|Mechanic|Mecânico|Mechanics|Electrical|0|P20|Main Street|
|Electrician|Eletricista|Electrical|Mechanics|0|P25|Cedar St|
|Firefighter|Bombeiro|Rescue|FirstAid|0|P14|Main Street|
|Paramedic|Socorrista|FirstAid|Rescue|0|P01|Maple St|
|PoliceOfficer|Policial|WeaponHandling|Observation|0|P04|Main Street|
|RailWorker|Ferroviário|Observation|Mechanics|0|P15|Railroad St|
|Carpenter|Carpinteiro|Carpentry|Rescue|0|P21|Rua Industrial|
|Farmer|Agricultor|Growing|Carpentry|0|P16|Railroad St|
|Cook|Cozinheiro|Cooking|Packing|0|P07|Main Street|
|Tailor|Alfaiate|Sewing|Packing|0|P12|Main Street|
|WarehouseClerk|Almoxarife|Packing|Observation|0|P22|Rua Industrial|
|NightWatch|Vigia noturno|Stealth|Observation|0|P17|Maple St|
|OddJobs|Sem profissão fixa|Livre|Livre|3|P27 / P28 / P30|Rua da Ferrovia Sul / Cedar St / Main Street|

### O que muda nas ações

[SkillActions.csv](SkillActions.csv) · O identificador da perícia também identifica o hobby. A ação básica é possível desde o nível 0. A técnica entra no nível 2 e permanece nos níveis seguintes. As mãos indicadas precisam estar disponíveis para os objetos da tarefa. O tempo base cobre só o trabalho, com os materiais já à mão.

|Name|Pericia|Hobby|Entrada|Maos_qtd|Tempo_base_s_reais|Resultado_basico|Tecnica_nivel_2|
|---|---|---|---|---:|---:|---|---|
|Mechanics|Mecânica|Restaurar carros|Veículo parado e ferramentas|2|10|Localiza o conjunto com defeito|Identifica a peça avariada e sua compatibilidade antes de desmontar|
|Electrical|Elétrica|Consertar aparelhos|Gerador desligado e multímetro|2|10|Confirma se há falha elétrica|Distingue falha interna de falha no cabo antes de gastar uma peça|
|Rescue|Resgate|Salvamento voluntário|Pessoa caída e consciente com uma mão livre|2|5|Ajuda a pessoa a ficar de pé após o atraso da queda|Consegue ajudar usando uma mão se a outra pessoa puder se apoiar|
|FirstAid|Primeiros socorros|Voluntariado de saúde|Ferimento aberto e uma faixa limpa|2|8|Aplica a faixa e deixa a ferida coberta|Pode interromper após a metade e retomar do ponto de fixação|
|WeaponHandling|Manejo de armas|Tiro esportivo|Arma descarregada e dois carregadores visíveis|2|6|Verifica um carregador por vez|Verifica a compatibilidade dos dois no mesmo gesto|
|Observation|Observação|Rastrear pegadas|Trecho visível com rastros recentes|0|6|Reconhece que um grupo passou|Identifica o sentido do último grupo se os rastros forem legíveis|
|Carpentry|Carpintaria|Marcenaria|Tábua pregada e martelo|2|8|Retira a tábua danificando as fixações|Recupera também um prego se houver um intacto na peça|
|Growing|Cultivo|Horta doméstica|Canteiro plantado visível|1|5|Reconhece se já pode colher|Estima a próxima colheita em uma janela de 12 h de jogo se as condições se mantiverem|
|Cooking|Cozinha|Cozinhar em casa|Refeição pronta e dois recipientes com espaço|2|6|Divide o conteúdo em duas partes iguais|Escolhe a proporção entre 10% e 90% em passos de 10 pontos percentuais|
|Sewing|Costura|Remendar roupas|Bolso rasgado vazio e linha com agulha|2|10|Consome uma medida de linha e recupera metade do volume original|Com a mesma medida recupera o volume original|
|Packing|Organização|Acampamento|Mochila aberta e objetos conhecidos visíveis|2|5|Confere o peso e o espaço restantes|Mostra quais objetos selecionados cabem juntos antes de movê-los|
|Stealth|Furtividade|Observar animais|Porta destrancada e mão no puxador|1|2|Abre a porta com o ruído normal|Pode escolher uma abertura controlada de duração dupla e metade do raio de ruído da porta|

**Limites das técnicas**

- A técnica de resgate exige uma mão de cada pessoa para a pegada e apoio firme para os pés. Se a vítima estiver inconsciente ou incapaz de se apoiar, essa ação fica indisponível. Ninguém se levanta antes do tempo da queda.
- A faixa de primeiros socorros fica presa e comprometida na metade da ação. O ponto de retomada dura enquanto ela continuar presa à mesma ferida. Se a faixa cair antes da fixação, permanece no lugar onde caiu. Cobrir a ferida não anula dano, infecção ou mordida.
- A observação usa os dois últimos pontos distintos de passagem, separados por pelo menos 3 m, de um grupo de pelo menos 5 zumbis que cruzou o trecho em até 1 min de jogo. Os sinais duram 6 h de jogo. Com menos de dois pontos visíveis, sentidos conflitantes no mesmo minuto ou sinais vencidos, omitir a seta. Nunca mostrar a posição atual da horda por esse meio.
- A tábua retirada e o prego recuperado saem da estrutura. Com as mãos ocupadas, ficam no chão. Os recipientes precisam comportar as porções. O bolso reparado continua limitado pelo tecido original. A organização preserva massa, volume e o tempo de transferir cada objeto.
- Cada inspeção exige acesso ao alvo. Sem evidência suficiente, a resposta é inconclusiva. Abertura controlada afeta somente o ruído da porta. Um vidro quebrado ou um alarme conserva seu efeito.

### Aprendizado rápido no começo

[SkillProgression.csv](SkillProgression.csv) · Cada perícia evolui separadamente. Uma prática válida vale 1 ponto. O limite é de 4 pontos por perícia em qualquer intervalo móvel de 24 h de jogo. Os dias indicam sessões diárias com 4 pontos, partindo de zero. Os segundos de execução resultam do tempo base da ação multiplicado pela porcentagem da linha.

|Name|Nivel|Total_pt|Proximo_nivel_pt|Dias_de_pratica_qtd|Tempo_de_execucao_pct|
|---|---:|---:|---:|---:|---:|
|Untrained|0|0|4|0|100|
|Familiar|1|4|4|1|95|
|Working|2|8|12|2|90|
|Skilled|3|20|20|5|85|
|Experienced|4|40|32|10|80|
|Master|5|72|0|18|75|

1. **Trabalho em campo.** Concluir uma ação da tabela com resultado útil dá 1 ponto na respectiva perícia. Repetir a mesma inspeção sem mudança, abrir e fechar a mesma porta ou dividir outra vez a mesma refeição não gera pontos adicionais. Cada alvo rende no máximo 1 ponto por perícia em 24 h de jogo. Cancelamento, ausência de insumos e resultado inconclusivo rendem zero.
2. **Treino em abrigo.** Até atingir o nível 2, o jogador pode completar exercícios de 15 min de jogo cada, equivalentes a 37,5 s reais no padrão. Cada exercício exige o objeto de treino e as mãos da ação básica. Uma sessão de 60 min de jogo pode render 4 pontos. Treino e campo compartilham o limite. É possível selecionar a sessão inteira de uma vez. Perigo, perda do objeto ou falta de mãos interrompe a sessão. Só os exercícios completos contam.
3. **Do nível 2 em diante**, só vale experiência de campo. No limite diário a tarefa continua disponível e o jogador vê quando o próximo ponto poderá ser ganho. Aos 72 pontos encerrar a progressão dessa perícia. Não há perda diária nem aumento automático ao dormir.

[PracticeProps.csv](PracticeProps.csv) · O treino simula gestos com objetos físicos reutilizáveis, sem criar, consumir ou reparar itens. Usar o mesmo objeto em exercícios separados é permitido. As mãos seguem a exigência da atividade de campo e o tempo de treino gera gasto corporal de repouso acordado. Ferramentas e portas continuam produzindo ruído durante a prática.

|Name|Pericia_ID|Material_de_treino|
|---|---|---|
|WorkshopPractice|Mechanics|Peça avariada e ferramentas|
|MeterPractice|Electrical|Aparelho desligado e multímetro|
|CarryPractice|Rescue|Saco com pelo menos 10 kg de carga real apoiado no chão|
|BandagePractice|FirstAid|Faixa de treino e travesseiro|
|HandlingPractice|WeaponHandling|Arma descarregada e dois carregadores vazios|
|TrailPractice|Observation|Duas marcas no solo deixadas pelo próprio personagem a pelo menos 3 m uma da outra|
|JoineryPractice|Carpentry|Retalho de madeira e martelo|
|GardenPractice|Growing|Canteiro com uma planta|
|PortionPractice|Cooking|Dois recipientes e uma porção de alimento|
|StitchPractice|Sewing|Retalho e estojo de costura|
|BagPractice|Packing|Mochila e três objetos diferentes|
|QuietPractice|Stealth|Porta destrancada que possa abrir e fechar|

## Casos especiais

- **Mecânico com hobby de elétrica.** Começa com 8 pontos em mecânica e 8 em elétrica. Antes de levar uma peça da oficina, pode verificar se serve. Precisa do multímetro para testar o gerador.
- **Mecânico que restaura carros.** Começa com 12 pontos em mecânica e 4 em elétrica. Mantém o nível 2 de mecânica e já percorreu 4 dos 12 pontos até o nível 3. A ficha mostra esse resultado antes da confirmação.
- **Histórico sem profissão fixa.** Escolher cozinha, organização e cultivo, mais o hobby de costura, produz quatro perícias de nível 1. Se o hobby também for horta, cultivo começa em nível 2 e as outras duas em nível 1.
- **Dois jogadores.** Só o personagem que executou a tarefa ganha o ponto. Quem emprestou uma ferramenta precisa recebê-la de volta fisicamente. O grupo pode operar sem um especialista, usando o resultado básico enquanto aprende.
- **Relógio ajustado.** Em dias de 120 min reais, uma sessão de treino de 1 h de jogo dura 5 min reais. A conferência mecânica de nível 2 continua levando 9 s reais, além do acesso às ferramentas.

## Perguntas em aberto

- Depois de dois dias de prática, a vantagem inicial do profissional ainda aparece nas decisões do grupo?
- O jogador encontra materiais de treino cedo o bastante para aprender sem depender de se machucar ou de encontrar uma horda?
- Concentrar o hobby na perícia secundária é mais atraente que escolher uma habilidade nova em quase todas as partidas?
