import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Button, Radio } from '../../components/atoms/Atoms';
import '../../components/organisms/dropups.css';
import { ComoFuncionan } from './Intereses';
import { TASAS, abonoPorCuota, interesPorCuota, cop, cuotaDe, interesesDe, tasaEAtxt, totalDe, type Segmento } from './money';

type P = { total: number; options: number[]; seg: Segmento; n: number | null; setN: (k: number) => void };
const nom = (k: number) => `${k} ${k === 1 ? 'cuota' : 'cuotas'}`;

/** Cuerpo de «¿A cuántas cuotas mensuales quieres pagar?»: valor de la compra y una tarjeta por plazo. */
export const CuotasCuerpo = (p: P) => <VistaF {...p} />;

const Compra = ({ total, seg, texto, hero }: { total: number; seg: Segmento; texto?: string; hero?: boolean }) => (
  <section className={`fm-pay fm-pay--glass fm-pay--cuotas${hero ? ' fm-pay--hero' : ''}`} aria-label="Resumen de tu compra">
    <span className="fm-pay__label">Valor de tu compra</span>
    <b className="fm-pay__amount">{cop(total)}</b>
    <ComoFuncionan seg={seg} tip texto={texto} />
  </section>
);


/** Grid con la cuota de cada plazo: valor de la compra arriba y tarjetas cuadradas de 2 columnas (plazo + radio, «Cada cuota», su valor y el capital y los intereses de la cuota). Seleccionada = borde y título coral. El total va anclado abajo, como en E. */
const VistaF = ({ total, options, seg, n, setN }: P) => (
  <>
    <Compra hero total={total} seg={seg} />
    <div className="fm-grid" role="radiogroup" aria-label="Cuotas">
      {options.map((k) => (
        <section key={k} className={`fm-gcard${n === k ? ' is-selected' : ''}`} role="radio" aria-checked={n === k} tabIndex={0} onClick={() => setN(k)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setN(k); } }}>
          <div className="fm-gcard__head"><b>{nom(k)}</b><Radio checked={n === k} readOnly tabIndex={-1} aria-label={nom(k)} /></div>
          <div className="fm-gcard__body"><span>{k === 1 ? 'Cuota única' : 'Cada cuota'}</span><strong>{cop(cuotaDe(total, k, seg))}</strong></div>
          <div className="fm-gcard__det"><span>Capital <b>{cop(abonoPorCuota(total, k))}</b></span><span>Intereses <b>{cop(interesPorCuota(total, k, seg))}</b></span></div>
        </section>
      ))}
    </div>
  </>
);


export const CuotasPie = ({ total, seg, n, onPrimary }: { total: number; seg: Segmento; n: number | null; onPrimary: () => void }) => {
  const [host, setHost] = useState<Element | null>(null);
  const [open, setOpen] = useState(false);
  const capital = total;
  const intereses = n !== null ? interesesDe(total, n, seg) : 0;
  return (
    <>
      <footer className="fm-footer fm-footer--total">
        <div className="fm-total">
          <span className="fm-total__l">Total a pagar</span>
          {n !== null
            ? <button type="button" className="fm-total__v" onClick={(e) => { setHost(e.currentTarget.closest('.fm-stage, .ia')); setOpen(true); }}>{cop(totalDe(total, n, seg))}</button>
            : <span className="fm-total__v fm-total__v--off">—</span>}
        </div>
        <Button type="button" disabled={n === null} onClick={onPrimary}>Continuar</Button>
      </footer>
      {open && n !== null && host && createPortal(
        <div className="fm-how-modal" role="presentation">
          <div className="fm-how-modal__bg" onClick={() => setOpen(false)} />
          <section className="d-sheet fm-detalle" role="dialog" aria-label="Detalle de costos">
            <header className="fm-detalle__head">
              <button type="button" className="fm-detalle__back" aria-label="Volver" onClick={() => setOpen(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <h2>Detalle de costos</h2>
              <i />
            </header>
            <div className="fm-detalle__card">
            <div className="fm-detalle__grp">
              <div><span>Cuotas</span><b>{n}</b></div>
              <div><span>Pago de capital mensual</span><b>{cop(abonoPorCuota(capital, n))}</b></div>
            </div>
            <div className="fm-detalle__grp">
              <div><span>Intereses de la primera cuota</span><b>{cop(Math.round(total * TASAS[seg]))}</b></div>
              <div><span>Intereses totales</span><b>{cop(intereses)}</b></div>
              <div><span>Tasa E.A.</span><b>{tasaEAtxt(seg).replace(' E.A.', '')}</b></div>
            </div>
            <div className="fm-detalle__grp">
              <div className="is-b"><span>Total a pagar</span><b>{cop(capital + intereses)}</b></div>
            </div>
            </div>
            <Button type="button" onClick={() => setOpen(false)}>Entendido</Button>
          </section>
        </div>,
        host,
      )}
    </>
  );
};

