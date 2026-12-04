import { createContext, useContext, useState, type ReactNode } from 'react';
import { BrowserBar } from '../../components/atoms/BrowserBar';
import { Button } from '../../components/atoms/Atoms';
import isotype from '../../assets/figma/isotype.svg';
import closeIco from '../../assets/figma/close.svg';
import bolbot from '../../assets/figma/bolbot.png';
import './mobile.css';

/** Primitivas de la pantalla mobile del comprador: celular con barra del navegador, cabecera, contenedor y título. */

const LeaveCtx = createContext<() => void>(() => {});

export const BrowserPhone = ({ children, url = 'compra.bold.co' }: { children: ReactNode; url?: string }) => {
  const [leaving, setLeaving] = useState(false);
  return (
    <LeaveCtx.Provider value={() => setLeaving(true)}>
      <div className="fm-phone">
        <BrowserBar platform="ios" url={url} />
        <div className="fm-stage">
          {children}
          {leaving && (
            <div className="fm-dim" role="dialog" aria-modal="true" aria-label="Estás por salir">
              <div className="fm-dialog">
                <button className="fm-dialog__x" aria-label="Cerrar" onClick={() => setLeaving(false)}><img src={closeIco} alt="" width={20} height={20} /></button>
                <span className="fm-dialog__ico" aria-hidden>!</span>
                <h2>Estás por salir</h2>
                <p>No podemos guardar tu progreso en este punto. Si abandonas, tendrás que empezar de nuevo.</p>
                <Button block onClick={() => setLeaving(false)}>Continuar mi proceso</Button>
                <Button variant="text" block onClick={() => setLeaving(false)}>Salir</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </LeaveCtx.Provider>
  );
};

export const Header = ({ close = true, help = true, onClose }: { close?: boolean; help?: boolean; onClose?: () => void }) => {
  const leaveDefault = useContext(LeaveCtx);
  const leave = onClose ?? leaveDefault;
  return (
    <header className="fm-header">
      <img src={isotype} alt="Bold" width={32} height={32} />
      <div className="fm-header__nav">
        {help && <button className="fm-help" type="button">Ayuda <img src={bolbot} alt="" width={20} height={20} /></button>}
        {close && <button className="fm-close" type="button" aria-label="Cerrar" onClick={leave}><img src={closeIco} alt="" width={20} height={20} /></button>}
      </div>
    </header>
  );
};

export const Screen = ({ children, footer, close = true, help = true, onClose }: { children: ReactNode; footer?: ReactNode; close?: boolean; help?: boolean; onClose?: () => void }) => (
  <div className="fm-screen">
    <Header close={close} help={help} onClose={onClose} />
    <div className="fm-body">{children}</div>
    {footer}
  </div>
);

export const Title = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="fm-text"><h1>{title}</h1>{children && <p>{children}</p>}</div>
);
