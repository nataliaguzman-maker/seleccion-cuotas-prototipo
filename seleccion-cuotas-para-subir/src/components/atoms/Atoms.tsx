import type { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes } from 'react';
import './atoms.css';

export type Feedback = 'success' | 'warning' | 'error' | 'informative' | 'neutral';
const fb = (s: Feedback, k: 'bg' | 'fill' | 'strong') => `var(--merlin-feedback-${s}-${k})`;

export const Button = ({ variant = 'primary', block, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'tertiary' | 'text'; block?: boolean }) =>
  <button {...p} className={`m-button${variant !== 'primary' ? ` m-button--${variant}` : ''}${block ? ' m-button--block' : ''}`} />;

/** Badge "Nuevo" (coral) */
export const Tag = ({ children = 'Nuevo' }: { children?: string }) => <span className="m-badge">{children}</span>;

export type TagColor = 'default' | 'success' | 'warning' | 'error' | 'informative' | 'neutral';
const tagColors: Record<TagColor, [string, string]> = {
  default: ['var(--merlin-color-primary-10)', 'var(--merlin-color-primary-100)'],
  success: ['var(--merlin-color-success-10)', 'var(--merlin-color-success-150)'],
  warning: ['var(--merlin-color-warning-10)', 'var(--merlin-color-warning-150)'],
  error: ['var(--merlin-color-secondary-10)', 'var(--merlin-color-error-150)'],
  informative: ['var(--merlin-color-informative-10)', 'var(--merlin-color-informative-150)'],
  neutral: ['var(--merlin-color-tertiary-10)', 'var(--merlin-color-tertiary-60)'],
};
/** Tag de filtro/estado. `outline` = seleccionado; `onRemove` agrega la ✕. */
export const FilterTag = ({ color = 'default', outline, disabled, onRemove, children = 'Tag label' }:
  { color?: TagColor; outline?: boolean; disabled?: boolean; onRemove?: () => void; children?: string }) => (
  <span className={`m-tag${outline ? ' m-tag--outline' : ''}${disabled ? ' m-tag--disabled' : ''}`} style={{ ['--bg' as string]: tagColors[color][0], ['--fg' as string]: tagColors[color][1] }}>
    {children}{onRemove && <button aria-label="Quitar" onClick={onRemove}>✕</button>}
  </span>
);

/** Tooltip (Figma: fondo negro, cuerpo + botón de cierre; `size` small/large; `chevron` = punta). */
export const Tooltip = ({ children = 'Tooltip body', tone = 'dark', size = 'small', closable = true, chevron }: { children?: string; tone?: 'dark' | 'light'; size?: 'small' | 'large'; closable?: boolean; chevron?: 'top' | 'bottom' | 'left' | 'right' }) => (
  <span className={`m-tooltip__bubble m-tooltip__bubble--${size}${chevron ? ` has-chevron is-${chevron}` : ''}`} role="tooltip" style={{ ['--bg' as string]: tone === 'dark' ? '#1e1e1e' : '#fff', ['--fg' as string]: tone === 'dark' ? '#fff' : 'var(--merlin-text-default)' }}>
    <span>{children}</span>{closable && <svg width="16" height="16" viewBox="0 0 16 16" aria-label="Cerrar"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>}
  </span>
);

export const StatusLabel = ({ status = 'success', children }: { status?: Feedback; children: string }) =>
  <span className="m-status" style={{ ['--dot' as string]: fb(status, 'fill') }}>{children}</span>;

type CtlProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label?: string; labelPosition?: 'right' | 'above' };
const withLabel = (input: ReactNode, label?: string, pos: 'right' | 'above' = 'right', disabled?: boolean) =>
  label ? <label className={`m-opt${pos === 'above' ? ' m-opt--above' : ''}${disabled ? ' is-disabled' : ''}`}>{input}<span>{label}</span></label> : input;
/** Radio / Checkbox / Toggle: con `label` se muestran con su texto (Figma: label navy 14). */
export const Radio = ({ label, labelPosition, ...p }: CtlProps) => withLabel(<input type="radio" className="m-radio" {...p} />, label, labelPosition, p.disabled);
export const Checkbox = ({ label, labelPosition, ...p }: CtlProps) => withLabel(<input type="checkbox" className="m-checkbox" {...p} />, label, labelPosition, p.disabled);
export const Toggle = ({ label, labelPosition = 'right', ...p }: CtlProps) => withLabel(<input type="checkbox" role="switch" className="m-toggle" {...p} />, label, labelPosition, p.disabled);

/** Barra de progreso con degradé amarillo→verde (20/40/60/80/100%) */
export const ProgressBar = ({ value }: { value: number }) =>
  <div className="m-bar" role="progressbar" aria-valuenow={value}><span style={{ width: `${Math.max(value, 3)}%` }}>{value >= 20 ? `${value}%` : ''}</span></div>;

/** Barra fina de feedback (success / warning / error / informative / neutral) */
export const Meter = ({ value = 75, status = 'success' }: { value?: number; status?: Feedback }) =>
  <div className="m-meter" style={{ ['--track' as string]: fb(status, 'fill'), ['--fill' as string]: fb(status, 'strong') }}>
    <span style={{ width: `${value}%`, background: fb(status, 'strong') }} />
  </div>;

/** Indicador de pasos circular (1/3, 2/3, 3/3) */
export const StepIndicator = ({ step = 1, total = 3 }: { step?: number; total?: number }) => {
  const color = step >= total ? fb('success', 'fill') : step === 1 ? fb('error', 'strong') : fb('warning', 'fill');
  const r = 26, c = 2 * Math.PI * r;
  return (
    <div className="m-step" style={{ ['--c' as string]: color }}>
      <svg viewBox="0 0 56 56"><circle cx="28" cy="28" r={r} fill="none" stroke="var(--merlin-surface-subtle)" strokeWidth="3" />
        <circle cx="28" cy="28" r={r} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeDasharray={`${(c * step) / total} ${c}`} /></svg>
      {step}/{total}
    </div>
  );
};

/** Indicador de pasos con puntos y línea (Figma: Progress / Step indicator). */
export const StepDots = ({ steps = 4, current = 1, size = 'small' }: { steps?: number; current?: number; size?: 'small' | 'large' }) => (
  <ol className={`m-stepdots m-stepdots--${size}`} aria-label={`Paso ${current} de ${steps}`}>
    {Array.from({ length: steps }, (_, i) => <li key={i} data-done={i < current} data-line={i < current - 1} />)}
  </ol>
);

export const InfoIcon = () => <svg width="16" height="16" viewBox="0 0 16 16" aria-label="Información"><circle cx="8" cy="8" r="8" fill="var(--merlin-action-primary)" /><rect x="7.2" y="7" width="1.6" height="5" fill="#fff" /><circle cx="8" cy="4.8" r="1" fill="#fff" /></svg>;
export const Chevron = ({ disabled }: { disabled?: boolean }) => <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="M6 3l5 5-5 5" fill="none" stroke={disabled ? 'var(--merlin-border-disabled)' : 'var(--merlin-action-primary)'} strokeWidth="1.5" strokeLinecap="round" /></svg>;
