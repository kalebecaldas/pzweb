> Cópia de 23/12/2026, escrita para a versão Unreal. Pode citar arquivos que não estão aqui. Onde discordar do LEIA_PRIMEIRO.md, vale o LEIA_PRIMEIRO.

# Gestos novos da mochila (Blender, 22/12). Prontos em fbx/, em centímetros. Nada importado na Unreal ainda.
30 quadros/s, quadro 0 = tempo 0. Cada clipe tem o par `_Boneco` e `_Mochila`.

| Clipe | Fim | take_time | leave_time | stop_time | spot / altura (cm) |
|---|---|---|---|---|---|
| A_PZ_Mochila_Chao_Vestir | 112 | 26/30 | 103/30 | 108/30 | 54,8 x 35,3 / 0 (igual) |
| A_PZ_Mochila_Mesa_Vestir | 112 | 26/30 | 103/30 | 108/30 | 64,6 x 35,3 / 75 (igual) |
| A_PZ_Mochila_Chao_Tirar | 92 | 2/30 | 64/30 | -1 | 54,8 x 35,3 / 0 |
| A_PZ_Mochila_Mesa_Tirar | 92 | 2/30 | 64/30 | -1 | 64,6 x 35,3 / 75 |
| A_PZ_Mochila_Abrir | 52 (1,73 s) | 1/30 | não volta às costas | - | - |
| A_PZ_Mochila_Mexer (ciclo) | 90 (3 s) | - | - | - | último quadro igual ao primeiro |
| A_PZ_Mochila_Fechar | 52 (1,73 s) | - | 48/30 | - | volta à pose parada |

- **FOLGA_CM = 0** com estes clipes: os 4 cm já estão na animação. O tempo do encaixe continua 103/30.
- Malha: usar `SK_PZ_Mochila_Sobrevivente.fbx` (e LOD1, LOD2), com os morphs `Ombro D`, `Ombro E`, `Aba 1`, `Aba 2`, `Aba 3`. Os FBX de Sobrevivente_Teste/unreal são antigos, sem a tampa. Texturas continuam lá.
- `worn_morphs` segue só com `Ombro D` e `Ombro E`. As formas da tampa vêm da animação da mochila.
- Mudar em pz_importar_mochila.py: PASTA para esta pasta fbx, a malha para o arquivo acima, e somar Abrir, Mexer e Fechar.
- Abrir, Mexer e Fechar ainda precisam de código: tocar corpo e mochila juntos, repetir Mexer enquanto a janela estiver aberta.
- O FBX antigo do corpo tinha o osso raiz deslocado 25,8 cm para trás e inclinado; o novo tem a raiz na origem, com os pés no mesmo lugar. Conferir em jogo que o boneco não pula ao entrar no gesto.
- Mãos v3 (22/12, 01h47): os 7 clipes refeitos com a palma acompanhando o punho; tempos iguais. Anteriores em v2/ e v1/.
- Refazer: vestir_v3.py <saida> <Chao|Mesa>, mexer_v3.py <saida> Chao, tirar_v3.py <saida> <Chao|Mesa>; exportar.py.

## Situação (22/12, 01h30)
- Scripts `pz_importar_mochila.py` e `pz_mochila_dados.py` já apontam para tudo novo, em pastas `Sobrevivente` separadas. Código: `PZBagUse.cpp` (Tab abre e fecha). Falta compilar, importar e testar (`test_mochila.py`).
- Voltar à mochila antiga: rodar `antes_unreal/pz_mochila_dados.py`. A pasta `antes_unreal/` guarda também o código e os assets de antes.
- Todos os FBX do corpo foram reexportados com o eixo certo (os primeiros saíam com Z para cima e viriam girados).

## 22/12 13h: ajustes pedidos (centralizar, alcas justas, vestir 2,5x)
- Medido (scripts/mede_costas.py): bolsa 7,7 cm para a esquerda e girada 18 graus vs ombros; folga das alcas ate 7,6 cm no alto (z .45-.5), -2 cm no peito.
- Nao gravar em Source/Content ate o coordenador avisar (tarefa da queda usa a Unreal).
- v4 pronta no Blender (pasta v4/): encaixe.py centraliza (0,3 cm e 1 grau no repouso; no parado 2 cm e 6 graus vs ombros, porque os ombros giram) e deita as alcas (folga mediana 1,8 cm, 0 furos). 7 gestos refeitos e exportados, erro 0,000. Vestir em 2,5x = so play_rate no dado (tomar/largar estao em tempo do clipe, acompanham).
- Falta (vez da Unreal): copiar v4/unreal/*.py para Scripts, guardar os uassets atuais, importar, dados, medir parado/correndo/agachado/rifle no peito e costas. Voltar atras: fbx/ (v3) + scripts atuais.
- 22/12 13:23Z: Kalebe APROVOU a v4 (centralizada, justa, 2,5x) e mandou inserir no jogo. Esperando o coordenador liberar a Unreal.
- 22/12 15:30Z: v4+v5 NO JOGO. v5 = alças com ossos segue_* (UPZBodyFollowMeshComponent); encaixe usa spine_04 do BP. Aguardando aprovação do Kalebe do vídeo Mochila_justa_no_jogo.mp4. Rollback: antes_v5, antes_v4. Detalhes no HANDOFF_CLAUDE.md.
