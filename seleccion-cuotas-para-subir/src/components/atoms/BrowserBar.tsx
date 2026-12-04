import './browserbar.css';
import { Hora } from './Hora';
import { BarraEstado } from './BarraEstado';

/** Utilities · Browser Bar (Figma): barra del navegador móvil para pantallas web embebidas (iOS Safari / Android Chrome, claro u oscuro). */
export const BrowserBar = ({ platform = 'ios', theme = 'light', url = 'Bold.co' }: { platform?: 'ios' | 'android'; theme?: 'light' | 'dark'; url?: string }) => (
  <div className={`bb bb--${platform} bb--${theme}`} role="toolbar" aria-label="Barra del navegador">
    <div className="bb__status">{platform === 'ios' ? <BarraEstado /> : <><span><Hora /></span><span>▾ ◢ 50% ▮</span></>}</div>
    <div className="bb__bar">
      {platform === 'android' && <span className="bb__ico" aria-label="Inicio">⌂</span>}
      <div className="bb__url">{platform === 'android' && <span aria-hidden>🔒</span>}<span>{url}</span>{platform === 'ios' && <span aria-hidden className="bb__share">⇪</span>}</div>
      {platform === 'android' && <><span className="bb__tabs" aria-label="Pestañas">1</span><span className="bb__ico" aria-label="Menú">⋮</span></>}
    </div>
  </div>
);
