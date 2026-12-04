// FILM Season 1 bagian sf2: gabungan shot episode lama + shot film (_s1/film.js).
import { SHOTS as A } from '../s1e01/shots.js'; import { SHOTS as B } from '../s1e02/shots.js';
import { SHOTS as F } from '../_s1/film.js';
export const SHOTS = Object.assign({}, A, B, F);
