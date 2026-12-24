# Telas do jogo: estado e como ligar

Escrito para quem nunca viu o projeto. Atualizado em 23/12/2026, 19:50. O resumo geral do jogo fica em CONTINUAR.md, que é de outra frente.

O jogo é um three.js puro, sem Node e sem compilação. O dono não programa: fale com ele em português simples e curto. As telas aprovadas estão no pacote 2_VERSAO_WEB, em `imagens/telas`. Essas imagens são só para olhar; não podem entrar no jogo (LICENCAS_E_CREDITOS.md).

## Arquivos
- `src/interface.js`: todas as telas. O fim do arquivo lista o que ela usa do jogo (objeto `J`).
- `src/telas.css`: toda a aparência (cores, letras, tamanhos). É carregado pela própria interface.js; não precisa mexer no index.html.
- `src/mapa_papel.js`: desenha o mapa de papel a partir de `recursos/mapa.json`, o mesmo arquivo que monta a cidade.
- `src/retrato.js`: filma o boneco que aparece no meio da mochila. Precisa de `J.r` (renderizador) e `J.mul` (Multidao).
- `testes/telas.html` e `testes/telas.js`: página de teste, com cidade e jogador de verdade e sem zumbis.
- Cópia do que havia antes: `E:\Backup Project Zombie WEB\frente_telas_2026-12-23_1931`.

## Pronto
- Avisos no jogo (ícones, ritmo do Shift, tecla E, barra de ação), mochila aberta e fechada, encher carregador, habilidades, menu do botão direito e painel F10: seguem as imagens aprovadas.
- Saúde, menu inicial, pausa, opções, créditos, morte e carregando: no pacote não há imagem aprovada dessas. Foram feitas no mesmo estilo e o dono ainda precisa aprovar. A tela de comandos usa os comandos atuais, porque a imagem do pacote está marcada como antiga.
- Mapa de papel, com zoom, arrastar e marcas de lápis. As marcas ficam no próprio item Mapa (`item.marcas`). Por decisão do projeto, ele não mostra onde o jogador está.
- Botões Continuar, Novo jogo (avisa antes de apagar o salvo), Salvar, e Salvar e sair.

## Como testar
1. Na pasta do jogo: `python ferramentas/servidor.py 5190`
2. Abra `http://localhost:5190/testes/telas.html?tela=mochila`. Outros valores: inicio, novo, pausa, opcoes, comandos, creditos, morte, carrega, fechada, encher, geladeira, habilidades, saude, menu, mapa, hud, dev.
3. No console da página, `ERROS` deve ser uma lista vazia, e `ABRIR('mapa')` troca de tela.

Já conferido no Chrome: 92 prédios do mapa contra os 92 da cidade (nenhum faltando; maior diferença entre centros 0,9 m), ruas idênticas, arrastar, duplo clique, menu, enfaixar, salvar e continuar com um jogo de mentira, marcar o mapa. No jogo real (`index.html`, sem zumbis) funcionaram, sem erro no console, o menu inicial, a mochila, o menu do botão direito, a pausa, Salvar e, depois de recarregar a página, Continuar.
Não conferido: mapa e saúde abertos no jogo real, luta com zumbi, e se tudo que estava na mão e nas bolsas volta igual ao continuar.
Imagens em `docs/telas`.

## Ligação com o jogo
`src/jogo.js` já chama a interface com os nomes certos. Faltam estas mudanças, em arquivos de outras frentes:
1. `src/jogo.js`, para o botão Continuar mostrar o dia e a hora (opcional), na classe Jogo:
   `infoSalvo() { const k = ler(SALVO); if (!k) return null; const h = k.ceu[0]; return { dia: k.ceu[1], relogio: String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.floor(h % 1 * 60)).padStart(2, '0') }; }`
2. `src/jogador.js`, função `pegarJa`, no trecho `if (L.id === 'mochila') return this.puxarBolsa(...)`: a mochila volta às costas mesmo quando já estava aberta. Guarde `const aberta = this.ladoAlvo;` antes de puxar e só chame `this.devolverBolsa()` no fim se `!aberta`.
3. `ferramentas/servidor.py`: com muitos arquivos pedidos de uma vez, ele recusa conexões e a página pode não abrir. Antes de criar o servidor: `http.server.ThreadingHTTPServer.request_queue_size = 128`.

## Falta
- Aprovação do dono, principalmente das telas sem imagem de referência.
- As três mudanças acima.
- Habilidades além do tiro, traços, fome e sede: a tela já tem o lugar, mas as regras não existem no jogo.
