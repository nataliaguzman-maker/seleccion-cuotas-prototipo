import { useState } from 'react';
import { BrowserPhone, Screen, Title } from './flows/shared/mobile';
import { CuotasCuerpo, CuotasPie } from './flows/shared/CuotasCuerpo';
import type { Segmento } from './flows/shared/money';

/** Datos de ejemplo: compra de $300.000, perfil con intereses y de 1 a 12 cuotas. */
const TOTAL = 300000;
const SEG: Segmento = 'con';
const OPCIONES = Array.from({ length: 12 }, (_, i) => i + 1);

export const Pantalla = () => {
  const [n, setN] = useState<number | null>(1);
  return (
    <main className="demo">
      <BrowserPhone>
        <Screen footer={<CuotasPie total={TOTAL} seg={SEG} n={n} onPrimary={() => {}} />}>
          <Title title="¿A cuántas cuotas mensuales quieres pagar?" />
          <CuotasCuerpo total={TOTAL} options={OPCIONES} seg={SEG} n={n} setN={setN} />
        </Screen>
      </BrowserPhone>
    </main>
  );
};
