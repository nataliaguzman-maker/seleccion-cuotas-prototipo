const fmt = (n: number) => Math.round(n).toLocaleString('es-CO', { maximumFractionDigits: 0 });
/** Moneda Colombia: $10.000 (punto de miles). Sin decimales: las cifras se redondean al peso. */
export const cop = (n: number) => `$${fmt(n)}`;

/** Perfil del cliente: define si sus cuotas cobran intereses. */
export type Segmento = 'sin' | 'con' | 'near';
export const conIntereses = (seg: Segmento) => seg !== 'sin';
/** Tasa mensual por perfil (valores de ejemplo para el prototipo). */
export const TASAS: Record<Segmento, number> = { sin: 0, con: 0.0253, near: 0.0426 };

/** Valor de cada cuota: con intereses, cuota fija (sistema francés) redondeada al peso; sin intereses, la compra dividida en partes iguales. */
export const cuotaDe = (amount: number, n: number, seg: Segmento) =>
  conIntereses(seg) ? Math.round((amount * TASAS[seg]) / (1 - Math.pow(1 + TASAS[seg], -n))) : Math.round(amount / n);
/** Total que paga el comprador en esas cuotas y cuánto de eso son intereses (valores absolutos en pesos). */
export const totalDe = (amount: number, n: number, seg: Segmento) => (conIntereses(seg) ? cuotaDe(amount, n, seg) * n : amount);
export const interesesDe = (amount: number, n: number, seg: Segmento) => totalDe(amount, n, seg) - amount;

/** Por cuota: cuánto abona a la compra (capital) y cuánto son intereses. Son promedios por cuota: abono + intereses = valor de la cuota. */
export const abonoPorCuota = (amount: number, n: number) => Math.round(amount / n);
export const interesPorCuota = (amount: number, n: number, seg: Segmento) => cuotaDe(amount, n, seg) - abonoPorCuota(amount, n);

/** Tasa efectiva anual equivalente a la tasa mensual del perfil. */
export const tasaEA = (seg: Segmento = 'con') => Math.pow(1 + TASAS[seg], 12) - 1;
export const tasaEAtxt = (seg: Segmento = 'con') => `${(tasaEA(seg) * 100).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} % E.A.`;
