// FILM Season 1 bagian sf1: gabungan shot episode lama + shot film (_s1/film.js).
import { SHOTS as A } from '../s1e00/shots.js'; import { SHOTS as Z } from '../s1e10/shots.js';
import { SHOTS as F } from '../_s1/film.js';
export const SHOTS = Object.assign({}, A, Z, F);
