> Cópia de 23/12/2026, escrita para a versão Unreal. Pode citar arquivos que não estão aqui. Onde discordar do LEIA_PRIMEIRO.md, vale o LEIA_PRIMEIRO.

# Menus de ação dos itens: parte técnica

23/12/2026. Só planejamento: nada foi alterado, compilado nem aberto. Para a tarefa "Criar inventário físico do jogo".
Regras de jogo e menus: `pagina/index.html` (o simulador do topo é a referência da ordem dos passos da munição).
Três escolhas esperam o Kalebe: chave da sobra no menu, número exato de balas, bolsa da mão voltar sozinha. O plano usa a recomendação de cada uma.

## O que o código faz hoje (lido em 23/12)

| Assunto | Hoje | Consequência para o menu |
|---|---|---|
| Menu do Tab | `UPZInventoryWidget::OpenMenu` monta as linhas com `if` dentro da tela | As regras precisam sair da UI |
| Item do chão | `RequestMove` recusa chão para bolso ou bolsa ("pegue na mão primeiro") | Falta encadear passos |
| Encher | `RequestLoad` / `StepLoad`: carregador na mão ou bolso; caixa na mão ou bolso. 0,9 s por bala | Bolsa, chão e arma não valem como origem |
| Qual caixa | `FindStored` pega a primeira caixa do tipo; `HeldAs` procura por tipo, não pelo item | Com duas caixas pode usar a errada. Passar o item escolhido |
| Fim do encher | Carregador e caixa ficam nas mãos | É aqui que entra a chave da sobra |
| Recarregar (R) | `FindMagazine` só olha bolsos | Carregador cheio vai para o bolso; incluir o da mão |
| Arma | Sempre tem carregador (`AmmoInMag` + `MagazineMark`), sem bala na câmara | "Tirar o carregador" exige o estado "sem carregador" |
| Capacidade | Pistola 9 mm: caixa 50. 5,56: caixa 30, carregador 30. O script de dados iguala o carregador ao `MagazineSize` da arma (15 é o padrão do código) | O exemplo 10/10 do Kalebe é só exemplo |
| Estado guardado | `FPZStoredItem` leva `Data`, `Rounds` e as marcas. `Wear` e `bPoorlyClosed` só existem no ator | Meia laranja, pilha e sujeira se perderiam ao guardar |
| Identidade | `FPZStoredItem::Id` muda cada vez que guarda; `FPZItemMark` é estável, só no servidor | A fila do servidor deve seguir a marca |
| Andar até o item | Zumbi tem `UPZZombiePathComponent` (navmesh); o player não tem | Criar o equivalente do player |

## Arquitetura

Princípio: **a ação é dado, o passo é código**. Poucos passos em C++, muitas ações em Data Asset.

1. **`UPZActionData`** (PrimaryDataAsset), um por ação: `Action.Load`, `Action.Eat`, `Action.Store`...
   - texto, ordem no menu, tag da ação, mãos necessárias, pode andar ou não, aviso;
   - `Requirements`: lista de condições prontas (ver 3);
   - `Steps`: lista de passos prontos (ver 4);
   - `bHasLeftover`: mostra a chave Guardar/Deixar.
2. **Capacidades do item** em `UPZItemData`: `TArray<FInstancedStruct>` de fragmentos só com números. Exemplos: `FPZFrag_Container` (tipo de conteúdo, capacidade), `FPZFrag_Food`, `FPZFrag_Tool`, `FPZFrag_Bandage`, `FPZFrag_Bag`, `FPZFrag_Wearable`.
   Um item ganha a ação quando tem o fragmento que ela pede. Item novo = marcar fragmentos no Data Asset, sem código. `FPZItemStorage` migra aos poucos: primeiro uma função que lê o campo antigo como fragmento.
3. **Condições** (`FPZActionCondition` em `FInstancedStruct`): tem o fragmento, está em tal lugar, há alvo compatível, cabe no destino, mãos possíveis, perto de fonte (pia, fogo), estado do item. Cada uma devolve `Ok`, `Esconder` ou `Apagar + motivo (FText)`. É a regra 2 da página.
   Função pura, a mesma na tela e no servidor, como `WhyNot` já faz.
4. **Passos** (C++, reaproveitam os gestos atuais): `WalkTo`, `FreeHands`, `Take`, `OpenBag`, `TransferUnits`, `Use`, `SwapMagazine`, `Stow`, `Drop`, `RestoreHands`.
   `TransferUnits` serve a balas, água, gasolina e pilha. Bala é inteira; líquido vai em mL inteiros.
5. **`UPZActionQueueComponent`** no player, com autoridade no servidor:
   - planeja (`BuildPlan`) e devolve os passos com tempo; a tela usa o mesmo plano para mostrar o total;
   - executa um passo por vez; cada passo termina com o mundo válido. Cancelar = não começar o próximo e cortar o atual;
   - antes de cada passo refaz as condições;
   - na primeira entrega a fila tem uma ação. A Fase 8 só aumenta o limite.
   `UPZInventoryComponent` continua dono de bolsos e bolsas e vira o executor de `Take` e `Stow`; `StepLoad` vira `TransferUnits`.
6. **Interface**: um widget só (`UPZActionMenuWidget`), usado no mundo e no Tab. Recebe linhas prontas (texto, nota, apagado, motivo) e não conhece item nenhum.
7. **Mundo**: `IPZInteractable` ganha `GatherActions(contexto)`. Porta, pia e corpo respondem com as próprias ações. O E continua com `GetFocusedActor()`/`IsDoorFocused()`; o clique usa raio do cursor, sem criar outra busca para o E.
   Móveis da Fase 8: Smart Objects (plugin já ligado) para o ponto de uso; o menu continua sendo este.

Não usar GAS: a fila é pequena e gesto, mãos e rede já têm sistema próprio.

## Estado por item

- Estado variável único, `FPZItemState`: `Rounds`/quantidade, tipo de conteúdo, condição (0 a 255), marcas (aberto, sujo, contaminado), hora em que nasceu ou foi aberto.
- O mesmo struct em `FPZStoredItem` e em `APZWorldItem`. Guardar e tirar copiam o struct inteiro; assim nenhum campo novo é esquecido.
- Estragar é **calculado** (hora do jogo menos hora de início, vezes o fator do lugar). Sem tick por item. Ao mudar para a geladeira, grava o acumulado.
- Dividir usa `Mark.Split()`. Juntar mantém a marca do destino; a origem some só quando chega a zero.
- Um nível de recipiente: conteúdo de bolsa nunca é bolsa com coisas.

## Rede

- O cliente manda: ação, item, alvo, destino, chave da sobra. Nunca manda quantidade nem resultado.
- O servidor refaz condições e plano. A referência do cliente (ator ou Id guardado) vira a marca no servidor antes do primeiro passo.
- Item do chão: validado de novo no quadro em que a mão fecha. Quem perde recebe a recusa e o passo é cortado.
- Conteúdo de gaveta e corpo só vai a quem está com ele aberto e perto, como `BagView` faz hoje.
- Andar até o item: o caminho é calculado no dono e vira entrada de movimento normal (`SetMovementRequest`), para o Mover prever e corrigir como sempre. Tecla de movimento cancela.
- `FInstancedStruct` tem `NetSerialize` na 5.9 (conferido no código da engine). Fragmentos ficam no Data Asset e nem precisam ir pela rede; só `FPZItemState` replica.

## Munição: regras exatas

- Compatível = `Carregador.FedBy == Caixa`. Outro calibre não vira linha; se só existe outro, a linha geral aparece apagada.
- Um carregador por linha, até 4; acima disso, "Encher todos" e uma lista. Ordem: mão, bolso, bolsa da mão, costas, chão, arma.
- `k = min(capacidade - balas, balas da caixa)`. Usa só a caixa clicada.
- Carregador da arma: tira, guarda a arma, enche, recoloca. A arma fica sem carregador no meio. Interrompido: o carregador fica na mão e o R o usa primeiro.
- Arma sem lugar no corpo fica na mão, então o menu não abre. Rifle pendurado libera as mãos.
- Destino do carregador: arma de onde saiu; senão bolso, bolsa. Reserva o lugar no bolso antes da caixa.
- Destino da caixa: ver a chave. Vazia: chão, some por distância e tempo (limpeza só no servidor).
- Arma de alimentação direta (shotgun, revólver): a arma tem `FPZFrag_Container` e vira alvo da caixa sem carregador.
- Balas sem caixa: item "punhado", do mesmo tipo de conteúdo.
- O que o jogador sabe: guardar `KnownRounds` por dono só se o Kalebe aprovar o texto aproximado.

## Ordem de implementação

1. `FPZItemState` nos dois lugares, com teste de ida e volta (chão, mão, bolso, bolsa, chão).
2. Condições e plano como funções puras, com o menu do Tab lendo delas. O jogo não muda ainda.
3. Fila de uma ação com Take, Stow, Drop e TransferUnits; trocar `RequestLoad` por ela e apontar a caixa exata.
4. Clique direito no mundo e andar até o item.
5. Tirar e colocar carregador, juntar caixas, bolsas da mão (depende do pacote das bolsas).

## Testes

- Soma das balas igual antes e depois, em toda combinação do simulador (1.080 casos passaram na página) e com corte em cada passo.
- Duas caixas do mesmo tipo: usa a clicada.
- Dois jogadores no mesmo item; item removido durante a caminhada; bolsa que enche enquanto ele anda.
- Cancelar em cada passo: nenhum item duplicado (marca única) nem perdido.
- FPS: o menu só é montado ao abrir e quando algo muda, nunca por quadro.

## Gestos que faltam

Tirar e colocar carregador na mão sem atirar, encher o carregador do rifle, juntar caixas, pousar com cuidado (hoje existe soltar). Mostrar prévia ao Kalebe antes.
