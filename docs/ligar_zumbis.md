# Como ligar os zumbis ao jogo

Exemplo completo e funcionando: `src/teste_zumbis.js` (página `teste_zumbis.html`). O `src/main.js` atual ainda é só um visor da cidade.

## Ordem para criar
1. `J.M = criarCidade(...)`, `J.vis.montar(J.M.seg, J.M.portas.length)`
2. `J.portas = new Portas(J)` antes de qualquer zumbi: é ela que cria `M.portasPerto`, usada pela visão.
3. `J.fluxo = new Fluxo(J)`, `J.efeitos`, `J.soltos`, `J.luzes`, `await carregarGestos(...)`, `await mul.montar(...)`
4. `J.jog = new Jogador(J, x, z, yaw)`, `J.zumbis = new Zumbis(J)`
5. Jogo novo: `J.zumbis.povoar(Q.zumbis, J.jog.x, J.jog.z)`. Jogo salvo: `J.zumbis.carregar(salvo.zumbis)`.

## A cada quadro, nesta ordem
`J.zumbis.empurrar(J.jog, dt)` > `J.jog.atualizar(dt, J.entrada)` > `J.portas.atualizar(dt)` > `J.zumbis.atualizar(dt)`

Desenho, entre `mul.comecar()` e `mul.terminar()`: o jogador (`mul.pedir(0, 0, J.jog.par)` e copiar `J.jog.buf`), depois `J.zumbis.desenhar(mul, cam.x, cam.y, cam.z)`.

A cena da mordida (`J.cena`) é atualizada por `jogador.js`. Não chamar de novo.

## O que J precisa ter
`cena: null`, `semente`, `minDia: N.dia`, `ceu`, `sons`, `efeitos`, `ui`, `entrada {mx, mz, alvo {x, y, z}, firme}`, `resolver(q, R, y)`, `iluminado(x, z)`, `naGrama(x, z)`, `sacudir(f)`, `morreu(causa)` e:
- `barulho(x, z, R)` chama `J.zumbis.ouvir(x, z, R)`
- `tiro(p, dir, d)`: `max = raio(M, ...p, ...dir, 60).t`, `a = J.zumbis.acertar(p, dir, max)`; se acertou, `J.zumbis.impacto(a, dir, d, ponto)`
- Tecla E: `J.cena ? J.cena.apertar() : ...`

## Salvar
`J.zumbis.salvar()` devolve um objeto simples, pronto para JSON.

## Ajuste pendente em src/cenas.js
Depois da primeira mordida em pé, a seguinte vem a cada 4,3 s. A regra é 3 s (`N.zumbi.morde`). O ciclo soma 2,1 s de luta, 0,9 s até o dente e 1,3 s de sobra do gesto. Para dar 3 s, depois da primeira mordida a luta deve durar cerca de 0,8 s em vez de `N.zumbi.morde - 0.9`.
