// FILM Season 1 bagian sf4: gabungan shot episode lama + shot film (_s1/film.js).
import { SHOTS as A } from '../s1e05/shots.js'; import { SHOTS as B } from '../s1e06/shots.js'; import { SHOTS as C } from '../s1e07/shots.js';
import { SHOTS as F } from '../_s1/film.js';
export const SHOTS = Object.assign({}, A, B, C, F);
