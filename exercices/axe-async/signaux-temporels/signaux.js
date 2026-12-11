// @ts-check

/**
 * Exécute un callback après un délai.
 */
export function runLater(callback, delay) {
  setTimeout(callback, delay);
}

/**
 * Transmet un message à un callback après un délai.
 */
export function sendSignal(message, delay, callback) {
  runLater(() => callback(message), delay);
}

/**
 * Double une valeur puis la transmet à un callback après un délai.
 */
export function doubleLater(value, delay, callback) {
  sendSignal(value * 2, delay, callback);
}

/**
 * Construit un statut puis le transmet après un délai.
 */
export function delayedStatus(name, delay, callback) {
  sendSignal(`${name} prêt`, delay, callback);
}
