import { createPortal } from 'react-dom';
import { useState } from 'react';
import { Button } from '../../components/atoms/Atoms';
import { Icon } from '../../components/atoms/Icon';
import tooltip from '../../assets/figma/tooltip-blue.svg';
import '../../components/organisms/dropups.css';
import { conIntereses, tasaEAtxt, type Segmento } from './money';

/** Enlace bajo el valor de la compra que abre el drop up «¿Cómo funcionan los intereses?». */
export const ComoFuncionan = ({ seg, tip, texto }: { seg: Segmento; tip?: boolean; /** Reemplaza «Esta compra incluye intereses, conoce más.» en el disparador con tooltip. */ texto?: string }) => {
  const [host, setHost] = useState<Element | null>(null);
  const [open, setOpen] = useState(false);
  if (!conIntereses(seg)) return null;
  return (
    <>
      <button type="button" className={`fm-how${tip ? ' fm-how--tip' : ''}`} onClick={(e) => { setHost(e.currentTarget.closest('.fm-stage, .ia')); setOpen(true); }}>
        {tip ? <>{texto ?? 'Esta compra incluye intereses, conoce más.'}<img src={tooltip} alt="" width={24} height={24} /></> : 'Ver detalles de intereses'}
      </button>
      {open && host && createPortal(
        <div className="fm-how-modal" role="presentation">
          <div className="fm-how-modal__bg" onClick={() => setOpen(false)} />
          <section className="d-sheet" role="dialog" aria-label="Detalles de intereses">
            <button type="button" className="fm-how-modal__x" aria-label="Cerrar" onClick={() => setOpen(false)}><Icon name="close" size={16} /></button>
            <h2 className="d-title-l">¿Cómo funcionan los intereses?</h2>
            <p className="fm-how__txt">
              Cada cuota incluye capital, que es una parte del valor de tu compra, e intereses. La tasa efectiva anual es <b>{tasaEAtxt(seg)}</b> para todas las cuotas y el valor de cada cuota no cambia.
            </p>
            <div className="d-actions"><Button block onClick={() => setOpen(false)}>Entendido</Button></div>
          </section>
        </div>,
        host,
      )}
    </>
  );
};
