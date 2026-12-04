# Selección de cuotas · prototipo

Prototipo de una sola pantalla de «Compra ahora, paga después»: **«¿A cuántas cuotas mensuales quieres pagar?»**.

Incluye:

- Valor de la compra arriba, con el aviso de intereses y su tooltip («¿Cómo funcionan los intereses?»).
- Una tarjeta por plazo (de 1 a 12 cuotas) con la cuota, el capital y los intereses. Arranca con 1 cuota elegida.
- Total a pagar anclado abajo; al tocarlo se abre el «Detalle de costos».

Los valores son de ejemplo: compra de $300.000 y una tasa de 2,53 % mensual (34,96 % E.A.), con cuota fija (sistema francés). El capital y los intereses de cada tarjeta son promedios por cuota.

## Cómo correrlo

```bash
npm install
npm run dev       # abre el prototipo en el navegador
npm run build     # genera dist/index.html, un solo archivo que se abre con doble clic
```

Requiere Node 20 o superior.
