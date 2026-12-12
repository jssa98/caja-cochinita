# Caja cochinita

Caja registradora para el celular, pensada para cobrar rápido en un puesto de cochinita. Se puede cobrar con botones grandes o dictando el pedido en voz alta. Cada venta confirmada se guarda en el teléfono y en una hoja de Google Sheets, y se puede descargar todo como Excel.

**Página:** https://jssa98.github.io/caja-cochinita/

## Productos y precios

| Producto | Precio |
|---|---|
| Torta | $50 |
| Tostada | $30 |
| Ponche, 1 litro | $80 |
| Ponche, ½ litro | $40 |
| Ponche, ¼ de litro | $20 |
| Cochinita, 1 kilo | $450 |
| Cochinita, ½ kilo | $225 |

Los precios están en `index.html`, en la lista `PRODUCTS` al principio del código.

## Cómo cobrar

### Con botones
1. Toca **+** o **−** en cada producto.
2. El total aparece arriba en grande.
3. Si quieres, escribe el **nombre del pedido** (opcional), por ejemplo el nombre del cliente.
4. Toca **Confirmar venta**. La venta se guarda (con su nombre, si le pusiste) y la caja queda en cero para la siguiente.

### Con la voz
1. Toca el botón negro del micrófono.
2. Di el pedido, por ejemplo: *"3 tortas, 2 tostadas y litro y medio"*.
3. La cuenta se arma sola. Revisa el total y toca **Confirmar venta**.

La caja entiende:
- Números en palabra o en dígito: "tres tortas", "3 tortas", "veinticinco tostadas".
- Variantes como tortitas, tostados, tostaditas, litros, ponches o "litros de ponche".
- Medidas de ponche: "medio litro", "un cuarto", "litro y medio", "dos litros y medio", "tres cuartos".
- Cochinita por peso: "un kilo", "1 kg", "medio kilo", "kilo y medio", "dos kilos y medio de cochinita".
- Pedidos que se suman: si dices "agrega una torta más" (o "otra", "suma"), se agrega a la cuenta actual. Si no, el dictado reemplaza la cuenta.

También puedes escribir el pedido en la caja de texto, o usar el micrófono del teclado del celular. La cuenta se calcula sola.

### Ventas de hoy
Debajo de la caja se ven las ventas del día, con el total vendido, cuántas tortas y tostadas salieron, los litros de ponche y los kilos de cochinita. Para borrar una venta equivocada toca la **×** y luego **Borrar**. Para ponerle o cambiarle el nombre a una venta ya hecha toca el **✎**, escribe el nombre y toca **Guardar**; también se actualiza en la hoja.

### Descargar Excel
**Descargar Excel** baja un archivo `.xlsx` con dos hojas:
- **Ventas**: una fila por venta, con fecha, hora, nombre del pedido, cantidades y total.
- **Resumen por día**: totales de cada día, incluyendo los litros de ponche y los kilos de cochinita.

## Conectar la hoja de Google (se hace una sola vez)

1. Crea una hoja nueva en [sheets.new](https://sheets.new).
2. Ve a **Extensiones > Apps Script**, borra lo que haya y pega todo el contenido de [`Codigo.gs`](Codigo.gs). Guarda.
3. Ve a **Implementar > Nueva implementación**, elige el tipo **Aplicación web** y en "Quién tiene acceso" pon **Cualquier persona**. Dale a Implementar.
4. Acepta los permisos. Si aparece "Google no verificó esta app", toca **Configuración avanzada > Ir a…** (el script es tuyo).
5. Copia el enlace que termina en `/exec`.
6. En el celular abre la caja, ve a **Conectar hoja de Google** al final de la página, pega el enlace y toca **Guardar**.

Las ventas llegan a una pestaña llamada **Ventas** dentro de la hoja.

> **Importante:** no compartas el enlace `/exec` ni lo subas a este repositorio. Cualquiera que lo tenga podría escribir en tu hoja.

### Actualizar el script cuando cambie
1. En la hoja, ve a **Extensiones > Apps Script**, borra todo y pega el `Codigo.gs` nuevo. Guarda.
2. Ve a **Implementar > Gestionar implementaciones**, toca el lápiz, en "Versión" elige **Nueva versión** y dale a Implementar.

Así el enlace `/exec` no cambia y no hay que reconectar los teléfonos.

## Cómo se guardan los datos

- Cada venta se guarda primero en el teléfono. Si no hay señal, queda en espera y se sube sola a la hoja cuando vuelve la conexión.
- Debajo de "Ventas de hoy" se ve el estado: "✓ Guardado en tu hoja de Google", o cuántas ventas esperan señal.
- Cada venta lleva un ID único, así que aunque se reintente, nunca se duplica en la hoja.
- Varios teléfonos pueden usar la misma hoja: cada uno se conecta con el mismo enlace `/exec`.

## Solución de problemas

| Problema | Qué hacer |
|---|---|
| El micrófono no responde en iPhone | Activa Siri y el dictado en **Ajustes > Siri** y **Ajustes > General > Teclado > Activar dictado**. La primera vez, acepta el permiso de micrófono que pide Safari. |
| Safari dice que no tiene permiso | Ve a **Ajustes > Apps > Safari > Micrófono** y elige "Preguntar" o "Permitir". También puedes usar el micrófono del teclado en la caja de texto. |
| No entendió el pedido | Habla claro y di el número antes del producto ("dos tortas"). Puedes corregir con los botones antes de confirmar. |
| No veo las ventas en la hoja | Revisa la pestaña **Ventas** (no "Hoja 1") y recarga la hoja. |
| "venta(s) esperando señal" | No hay internet. Las ventas se subirán solas cuando vuelva la conexión; no borres los datos de Safari mientras tanto. |
| Agregué la página a la pantalla de inicio y ya no guarda en la hoja | El iPhone guarda los datos de esa versión aparte. Abre **Conectar hoja de Google** y pega el enlace `/exec` otra vez. |
| La hoja no separa medio litro, cuarto o kilos de cochinita | Actualiza el script siguiendo "Actualizar el script cuando cambie". |

## Archivos

- `index.html`: toda la caja (diseño, cálculo, voz, guardado y Excel) en un solo archivo.
- `Codigo.gs`: script de Google Apps Script que recibe las ventas y las escribe en la hoja.
