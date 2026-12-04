import { Hora } from './Hora';
import statusW from '../../assets/figma/status-w.svg';
import statusD from '../../assets/figma/status-d.svg';
import './barra-estado.css';

/** Contenido de la barra de estado, réplica de la del prototipo de la Super app: hora real + señal, wifi y batería.
 *  `claro`: íconos y hora en blanco (para fondos oscuros o con degradé); sin `claro`, en oscuro (fondos claros). La hora toma el `color` del contenedor. */
export const BarraEstado = ({ claro }: { claro?: boolean }) => (
  <>
    <span className="sbx-t" style={claro ? { color: '#fff' } : undefined}><Hora /></span>
    <img className="sbx-i" src={claro ? statusW : statusD} width={67} height={12} alt="" draggable={false} />
  </>
);
