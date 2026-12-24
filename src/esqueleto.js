// Esqueleto comum a todos os corpos, em pose de T (mesma divisão do Mixamo, com os dedos juntos).
// 0 quadril 1 coluna 23 coluna do meio 2 peito 3 pescoço 4 cabeça | 5-9 ombro, braço, antebraço, mão, dedos (esq, +x) | 10-14 (dir) | 15-18 coxa, canela, pé, ponta (esq) | 19-22 (dir)
export const NB = 24;
const m = p => [-p[0], p[1], p[2]], B = [[0.063, 1.475, -0.04], [0.19, 1.446, -0.044], [0.45, 1.446, -0.044], [0.70, 1.446, -0.044], [0.80, 1.446, -0.044]], L = [[0.094, 0.99, 0.014], [0.098, 0.56, 0.012], [0.102, 0.112, -0.01], [0.112, 0.014, 0.125]];
export const REST = [[0, 1.045, 0.02], [0, 1.14, 0.012], [0, 1.36, -0.018], [0, 1.493, -0.04], [0, 1.557, -0.014], ...B, ...B.map(m), ...L, ...L.map(m), [0, 1.243, 0]];
export const PAI = [-1, 0, 23, 2, 3, 2, 5, 6, 7, 8, 2, 10, 11, 12, 13, 0, 15, 16, 17, 0, 19, 20, 21, 1];
export const FILHO = [1, 23, 3, 4, -1, 6, 7, 8, 9, -1, 11, 12, 13, 14, -1, 16, 17, 18, -1, 20, 21, 22, -1, 2];
export const ORDEM = [1, 23, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
