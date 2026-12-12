// Caja cochinita: recibe cada venta y la guarda en la hoja "Ventas".
const HOJA = 'Ventas';

function hoja() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(HOJA);
  if (!sh) {
    sh = ss.insertSheet(HOJA);
    sh.appendRow(['ID', 'Fecha', 'Hora', 'Tortas', 'Tostadas', 'Ponche 1L', 'Total ($)', 'Ponche ½L', 'Ponche ¼L', 'Cochinita 1kg', 'Cochinita ½kg', 'Nombre']);
    sh.setFrozenRows(1);
  }
  if (sh.getRange(1, 8).getValue() === '') sh.getRange(1, 8, 1, 2).setValues([['Ponche ½L', 'Ponche ¼L']]);
  if (sh.getRange(1, 12).getValue() === '') sh.getRange(1, 12).setValue('Nombre');
  if (sh.getRange(1, 10).getValue() === '') sh.getRange(1, 10, 1, 2).setValues([['Cochinita 1kg', 'Cochinita ½kg']]);
  return sh;
}

function ids(sh) {
  const n = sh.getLastRow() - 1;
  return n > 0 ? sh.getRange(2, 1, n, 1).getValues().map(r => String(r[0])) : [];
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const sh = hoja();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const lista = ids(sh);
    const i = lista.indexOf(String(d.id));
    if (d.accion === 'borrar') {
      if (i >= 0) sh.deleteRow(i + 2);
    } else if (d.accion === 'nombre') {
      if (i >= 0) sh.getRange(i + 2, 12).setValue(d.nombre ? "'" + String(d.nombre).slice(0, 60) : '');
    } else if (i < 0) {
      sh.appendRow([String(d.id), "'" + d.fecha, "'" + d.hora,
        Number(d.tortas) || 0, Number(d.tostadas) || 0, Number(d.ponche) || 0, Number(d.total) || 0, Number(d.medio) || 0, Number(d.cuarto) || 0,
        Number(d.kilo) || 0, Number(d.mediokilo) || 0,
        d.nombre ? "'" + String(d.nombre).slice(0, 60) : '']);
    }
  } finally {
    lock.releaseLock();
  }
  return salida({ ok: true });
}

function doGet() {
  const sh = hoja();
  const n = sh.getLastRow() - 1;
  const v = n > 0 ? sh.getRange(2, 1, n, 12).getDisplayValues() : [];
  return salida({ ok: true, ventas: v.map(r => ({
    id: r[0], fecha: r[1], hora: r[2], tortas: +r[3] || 0, tostadas: +r[4] || 0, ponche: +r[5] || 0, total: +r[6] || 0, medio: +r[7] || 0, cuarto: +r[8] || 0, kilo: +r[9] || 0, mediokilo: +r[10] || 0, nombre: r[11]
  })) });
}

function salida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
