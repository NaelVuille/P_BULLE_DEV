// @ts-check

import { forgeMessage } from "../catalyseur/catalyseur";

/**
 * Additionne un nombre variable de fragments d'énergie.
 */
export function sumFragments(...fragments) {
  let total = 0;
  for (let fragment of fragments) total += fragment;
  return total;
}

/**
 * Compte le nombre de fragments reçus.
 */
export function countFragments(...fragments) {
  let total = 0;
  for (let fragment of fragments) total++;
  return total;
}

/**
 * Calcule la moyenne des fragments reçus.
 */
export function averageFragments(...fragments) {
  let total = 0;
  for (let fragment of fragments) total += fragment;
  return total / fragments.length;
}

/**
 * Ajoute la somme des fragments à une valeur de base.
 */
export function totalWithBase(base, ...fragments) {
  let total = base;
  for (let fragment of fragments) total += fragment;
  return total;
}

/**
 * Construit un libellé indiquant le nombre de valeurs.
 */
export function formulaLabel(name, ...values) {
  return forgeMessage(`${countFragments(...values)} valeurs`, name);
}

/**
 * Prépare un résumé contenant la somme des valeurs.
 */
export function prepareMixture(name, ...values) {
  let total = sumFragments(...values);
  return `${name} = ${total}`;
}
