> Cópia de 23/12/2026, escrita para a versão Unreal. Pode citar arquivos que não estão aqui. Onde discordar do LEIA_PRIMEIRO.md, vale o LEIA_PRIMEIRO.

# Prédios especiais de Irvington: o que já temos e o que fica como caixa

Conferido nas pastas do projeto em 23/12, sem abrir a Unreal. Medidas do mapa aprovado (DT_Irvington_Modelos), ainda provisórias.

## Já tem modelo nos pacotes (entra o modelo)

| Prédio | Modelo no projeto | Observação |
|---|---|---|
| Banco | /Game/PZ/City/Meshes/SM_P03 (low poly, placa "Bank") | o modelo tem uns 15 x 15 m; o lote pede 22 x 22 |
| Delegacia | SM_P04 (placa "Police") | 15 x 15 m; o lote pede 34 x 26 |
| Mercado Colina | SM_P05 ("Food Market") | 15 x 15 m; o lote pede 58 x 40 |
| Hospital do Condado | SM_P06 (5 andares) | 15 x 15 m; o lote pede 84 x 46 |
| Motel 60 | SM_P02 (hotel) + placa SM_motel_sign (Assetsville) | 15 x 15 m; o lote pede 76 x 18 |
| Lojas genéricas (12) | SM_P01 (barbearia) e SM_P08 (sobrado com loja), alternados | tamanho quase igual: 15 x 15 contra 14 x 18 |
| Posto Rota 60 | AssetsvilleTown SM_GasStationOld + SM_gasStationCarPort_01 | conferir o giro da frente no editor |
| Portão da garagem | AssetsvilleTown SM_wallGarageDoor_01 e _double | serve de capa para o vão de 2,60 x 2,25 do kit |

Os prédios low poly são menores que o lote. Ficam no centro do lote, com o resto livre (estacionamento). Se ficar estranho, viram caixa também, trocando uma linha em `montar_cidade.py`.

Peças que ajudam depois, mas não são um prédio inteiro: telhado de igreja, bancos, altar e púlpito (Assetsville); fachadas de loja, porta de cofre e parede de cofre (Assetsville); 10 prédios de reboco do Buildings04 (servem para centro comercial).

## Ficam como caixa (tamanho certo, nome em cima, porta marcada em vermelho)

| Prédio | Cópias | Medida (m) | Andares |
|---|---|---|---|
| Igreja (Santa Clara e Batista) | 2 | 30 x 18 | 1 |
| Farmácia | 1 | 22 x 20 | 1 |
| Restaurante (Lanchonete, Cantina El Sol, Restaurante do Vale) | 3 | 28 x 20 | 1 |
| Prefeitura | 1 | 32 x 26 | 2 |
| Ferragens | 1 | 28 x 22 | 1 |
| Correio | 1 | 20 x 18 | 1 |
| Bombeiros | 1 | 34 x 26 | 2 |
| Estação de trem | 1 | 42 x 15 | 1 |
| Biblioteca | 1 | 32 x 24 | 1 |
| Armas e Pesca | 1 | 30 x 20 | 1 |
| Oficina | 1 | 36 x 24 | 1 |
| Clube de Caça | 1 | 32 x 22 | 1 |
| Escola | 1 | 89,7 x 59,6 | 2 |
| Tratamento de água | 1 | 40 x 26 | 1 |
| Silos | 1 | 80 x 40 | 1 |
| Armazém | 1 | 74 x 46 | 1 |
| Serraria | 1 | 76 x 44 | 1 |
| Fábrica | 1 | 92 x 56 | 1 |
| Transportadora | 1 | 80 x 34 | 1 |

Na parte 1 do mapa (a primeira a montar) só entram: igreja (2), farmácia, restaurante (2), prefeitura, ferragens, correio, bombeiros e estação. O resto é da parte 2.

## Como trocar a caixa pelo modelo, depois

Pôr o modelo em `ARTE_PACOTE` no `montar_cidade.py` (malha, escala e giro) e rodar de novo o quarteirão. Ou, melhor, montar o prédio como Level Instance `/Game/PZ/City/Predios/LI_<Nome>` com o pivô no centro da fachada: aí a troca vale para todas as cópias sem mexer no mapa.
