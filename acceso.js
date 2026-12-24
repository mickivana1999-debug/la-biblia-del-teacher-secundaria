/* ENTRADA A LA APP — por ahora abierta (decisión pendiente de la dueña).
 *
 * Acá va el control de acceso cuando se decida. Opciones (la elige ella):
 *   a) Sin login: el link de la App solo llega en el mail de compra (lo más simple, hoy).
 *   b) Mail + número de orden, como «Mis compras» del competidor: se pide una vez,
 *      se consulta a un servicio propio (que lee las ventas de la tienda) y se guarda
 *      la sesión en el celular (localStorage). Así también se habilita «Secundaria»
 *      solo a quien la compró.
 *   c) Código único por compra que viene en el mail.
 *
 * Para enchufarlo: que ACCESO.verificar() devuelva una promesa con
 *   { ok: true, secundaria: false }  -> entra (y si secundaria es true, se abre ese candado)
 *   { ok: false }                     -> la App muestra la pantalla de entrada (#/entrar)
 */
window.ACCESO = {
  verificar: function () {
    return Promise.resolve({ ok: true, secundaria: false });
  }
};
