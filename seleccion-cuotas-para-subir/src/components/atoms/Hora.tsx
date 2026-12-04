import { useSyncExternalStore } from 'react';

/** Hora real del equipo (estilo iOS: «1:11», sin AM/PM). Un solo reloj compartido, así todas las pantallas muestran lo mismo y cambian a la vez. */
const fmt = () => { const d = new Date(); return `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`; };
let actual = fmt();
const oyentes = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;
const tick = () => { const n = fmt(); if (n !== actual) { actual = n; oyentes.forEach((f) => f()); } };
const subscribe = (f: () => void) => {
  oyentes.add(f);
  if (!timer) timer = setInterval(tick, 1000);
  return () => { oyentes.delete(f); if (!oyentes.size && timer) { clearInterval(timer); timer = undefined; } };
};
export const useHora = () => useSyncExternalStore(subscribe, () => actual, () => actual);
export const Hora = () => <>{useHora()}</>;
