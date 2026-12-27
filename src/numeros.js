// Todos os números do jogo num lugar só. Vieram de 2_VERSAO_WEB (LEIA_PRIMEIRO, dados/jogador, dados/zumbis, dados/itens, regras). Metros, segundos, kg, litros.
export const N = {
  ritmo: { andar: 2.0, trote: 5.0, corrida: 7.0, agachado: 2.25, agachadoRapido: 3.0, bolsaAoLado: 1.5, pernaPresa: 0.35, embalo: 1.2 },
  folego: { total: 100, gasta: 8, volta: 10, espera: 1, precisa: 30 },
  carga: { leve: 8, max: 30, vel: 0.7, giro: 0.5, folego: 2.5, tropeco: 3 },
  olhar: { cabeca: 25, tronco: 70 },
  tropeco: { chance: 0.006, acima: 5.6 },
  vida: { total: 100, mordida: 20, sangra: 0.5, sangraPor: 20, ferido: 45, desmaia: 15, desmaio: 12, acorda: 28, emCima: 1.5, emCimaDist: 1.3, volta: 0.04, manco: 0.6 },
  curativo: 3.8,
  alcance: 1.6, interrompe: 2.6, bolsos: 4,
  segurarE: 0.35, puxarBolsa: 1.0, jogarNaBolsa: 0.5,
  encherBala: 0.9, trocaPistola: 0.6, trocaRifle: 0.7, vestirRifle: 1.65,
  porta: { alcance: 2.0, graus: 95, vel: 200, interna: 60, rua: 120, metal: 300, zumbi: 10, zumbiCada: 1.4 },
  arrombar: { corrida: 60, chute: 30, marreta: 60, marretaMetal: 30, folego: { corrida: 20, chute: 12, marreta: 15 }, dorCorrida: 3, dorImpossivel: 8, som: { chute: 15, marreta: 25, metal: 35 } },
  camera: { arrastar: 0.28, setas: 130, z: 90 },
  som: { agachado: 1.0, agachadoRapido: 2.2, andar: 3.5, trote: 9, corrida: 15, tiro: 40, porta: 15, parede: 0.5 },
  zumbi: { visao: 15, meio: 65, sente: 1.8, senteAgachado: 0.8, perde: 6, para: 2.1, ergue: 1.0, morde: 3, perna1: 2, perna: 3, cerca: [0.35, 1.5], dist: 1.15 },
  multidao: { passa: [1, 0.75, 0.55, 0.10], cai1: 0.4, jogadorCai: 0.25 },
  povo: { semente: 28071993, solitarios: 0.35, grupo: [4, 20], migraCada: 12, migra: 0.12, rota: [20, 60], barulhoVale: 6, cresce: 1.5, ate: 28, longe: 120, borda: [3, 6] },
  dia: 60,
};
// ?velreal no endereço: velocidades de uma pessoa de verdade, para comparar com as suas (que continuam as do jogo)
if (typeof location !== 'undefined' && /[?&]velreal/.test(location.search)) { Object.assign(N.ritmo, { andar: 1.4, trote: 3.2, corrida: 6.0, agachado: 0.8, agachadoRapido: 1.4 }); N.tropeco.acima = 4.4; }
export const TIPOS_Z = {
  arrastado: { n: 'Arrastado', vaga: 0.52, persegue: 0.70, parado: 'Z_Parado_3', extra: 'Z_Parado_Coca', percebe: ['Z_Percebe', 1.17], leva: 'Z_Leva_Tiro', costas: 'Z_Levanta_2', brucos: 'Z_Levanta_3', est: { arrasta: 1, manco: 0.5, pende: 0.4 } },
  classico: { n: 'Clássico', vaga: 0.51, persegue: 0.70, parado: 'Z_Parado_1', extra: 'Z_Parado_2', percebe: ['Z_Grita', 2.0], leva: 'Z_Leva_Tiro', costas: 'Z_Levanta_1', brucos: 'Z_Levanta_3', est: { braco: 0.25 } },
  curvado: { n: 'Curvado', vaga: 0.52, persegue: 1.06, parado: 'Z_Parado_2', extra: 'Z_Parado_Coca', percebe: ['Z_Percebe_2', 2.0], leva: 'Z_Leva_Tiro_2', costas: 'Z_Levanta_1', brucos: 'Z_Levanta_3', est: { curva: 0.6, pende: 1 } },
  agitado: { n: 'Agitado', vaga: 0.51, persegue: 1.21, parado: 'Z_Parado_5', extra: 'Z_Agoniza', percebe: ['Z_Grita', 1.6], leva: 'Z_Leva_Tiro_2', costas: 'Z_Levanta_1', brucos: 'Z_Levanta_3', est: { tremor: 0.8, braco: 0.35 } },
  quebrado: { n: 'Quebrado', vaga: 0.51, persegue: 0.65, parado: 'Z_Parado_Coca', extra: 'Z_Parado_4', percebe: ['Z_Agoniza', 1.8], leva: 'Z_Leva_Tiro_2', costas: 'Z_Levanta_2', brucos: 'Z_Levanta_3', est: { torto: 0.35, manco: 0.8, pesc: 0.3 } },
};
