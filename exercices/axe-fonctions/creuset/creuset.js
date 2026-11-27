// @ts-check

import { isUndefined } from "../../axe-fondamentaux/diagnostic-noyau/diagnostic";
import { averageFragments, sumFragments } from "../fragments-energie/fragments";

// TODO : importer sumFragments et averageFragments depuis ../fragments-energie/fragments.js

/**
 * Crée une formule à partir d'un nom et d'un nombre variable d'ingrédients.
 */
export function createFormula(name, ...ingredients) {
  const objet = {
    name: name,
    ingredients: ingredients,
    energy: sumFragments(...ingredients),
  };
  return objet;
}

/**
 * Répartit une énergie en parts égales.
 */
export function splitEnergy(energy, parts) {
  const obj = {
    share: (energy - (energy % parts)) / parts,
    remainder: energy % parts,
  };
  return obj;
}

/**
 * Analyse les ingrédients d'une formule.
 */
export function analyzeFormula(formula) {
  let min;
  let max;
  let average;

  for (let ingredient of formula.ingredients) {
    if (min > ingredient || min === undefined) min = ingredient;
    if (max < ingredient || max === undefined) max = ingredient;
  }
  if (isNaN(averageFragments(...formula.ingredients))) {
    average = null;
  } else {
    average = averageFragments(...formula.ingredients);
  }
  if (isUndefined(min)) min = null;
  if (isUndefined(max)) max = null;
  const obj = {
    name: formula.name,
    count: formula.ingredients.length,
    min: min,
    max: max,
    average: average,
  };
  return obj;
}

/**
 * Compare l'énergie de deux formules.
 */
export function compareFormulas(first, second) {
  let name
  let gap
  if(sumFragments(first.ingredients)>sumFragments(second.ingredients)) name = first.name
  let obj = {name:}
}

/**
 * Fusionne deux formules en une nouvelle formule, sans modifier les originales.
 */
export function fuseFormulas(name, first, second) {
  // TODO
}
