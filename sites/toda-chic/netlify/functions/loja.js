// Toda Chic: pagamento MB WAY por Stripe Checkout, sem base de dados e sem dependências.
//   POST /api/encomendas          valida o saco no servidor, abre o Stripe Checkout (MB WAY) -> { checkoutUrl }
//   GET  /api/encomendas/:sessao  estado do pagamento -> { estado: pendente|paga|falhada, id, total }
// A chave secreta vem SÓ da variável de ambiente STRIPE_SECRET_KEY (Netlify > Site configuration > Environment variables).
const catalogo = require('../../catalogo.json');

const PORTES = 893; // cêntimos
const PECAS = {};
catalogo.pecas.forEach((p) => { PECAS[p.id] = p; });

const H = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
const resp = (code, body) => ({ statusCode: code, headers: H, body: JSON.stringify(body) });
const limpa = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);

async function stripe(chave, metodo, caminho, form) {
  const r = await fetch('https://api.stripe.com/v1' + caminho, {
    method: metodo,
    headers: { Authorization: 'Bearer ' + chave, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form ? form.toString() : undefined,
  });
  const j = await r.json();
  if (!r.ok) throw new Error(((j.error && j.error.message) || 'Stripe ' + r.status) + (j.error && j.error.param ? ' [' + j.error.param + ']' : ''));
  return j;
}

exports.handler = async (ev) => {
  const rota = ev.path.replace(/^\/(\.netlify\/functions\/loja|api)/, '') || '/';
  try {
    const chave = process.env.STRIPE_SECRET_KEY;

    if (ev.httpMethod === 'GET' && rota === '/diagnostico') {
      return resp(200, { versao: 3, chave: chave ? chave.slice(0, 8) + '… (' + chave.length + ' caracteres)' : 'em falta' });
    }

    if (ev.httpMethod === 'POST' && rota === '/encomendas') {
      if (!chave) return resp(503, { erro: 'O pagamento ainda não está ligado.' });
      const b = JSON.parse(ev.body || '{}');
      const cl = b.cliente || {};
      const c = {
        nome: limpa(cl.nome, 80), telemovel: limpa(cl.telemovel, 20).replace(/\s/g, ''), email: limpa(cl.email, 120),
        morada: limpa(cl.morada, 120), cp: limpa(cl.cp, 12), localidade: limpa(cl.localidade, 60), nif: limpa(cl.nif, 12),
      };
      if (!c.nome || !c.morada || !c.cp || !c.localidade) return resp(400, { erro: 'Falta preencher a morada completa.' });
      if (!/^9\d{8}$/.test(c.telemovel)) return resp(400, { erro: 'O telemóvel tem de ter 9 dígitos e começar por 9.' });
      if (!Array.isArray(b.linhas) || !b.linhas.length || b.linhas.length > 40) return resp(400, { erro: 'O saco está vazio.' });

      const form = new URLSearchParams();
      let total = 0;
      for (let i = 0; i < b.linhas.length; i++) {
        const l = b.linhas[i];
        const p = PECAS[l.peca];
        const qt = Math.floor(Number(l.qt));
        if (!p || !(qt >= 1 && qt <= 20)) return resp(400, { erro: 'Há uma peça do saco que já não existe.' });
        if (p.preco == null || !(p.preco > 0)) return resp(400, { erro: 'A peça "' + p.nome + '" ainda não tem preço.' });
        const cor = p.cores[Number(l.cor)] || p.cores[0];
        const tam = p.tamanhos && p.tamanhos.length ? (p.tamanhos[Number(l.tam)] || p.tamanhos[0]) : '';
        const cents = Math.round(p.preco * 100); // o preço vem SEMPRE do catálogo do servidor
        total += cents * qt;
        form.set(`line_items[${i}][quantity]`, String(qt));
        form.set(`line_items[${i}][price_data][currency]`, 'eur');
        form.set(`line_items[${i}][price_data][unit_amount]`, String(cents));
        form.set(`line_items[${i}][price_data][product_data][name]`, [p.nome, cor.nome, tam].filter(Boolean).join(' · '));
      }
      if (total < 50) return resp(400, { erro: 'O mínimo para pagar por MB WAY é 0,50 €.' });
      // portes fixos de envio: 8,93 € em todas as encomendas
      const n = b.linhas.length;
      form.set(`line_items[${n}][quantity]`, '1');
      form.set(`line_items[${n}][price_data][currency]`, 'eur');
      form.set(`line_items[${n}][price_data][unit_amount]`, String(PORTES));
      form.set(`line_items[${n}][price_data][product_data][name]`, 'Portes de envio');
      total += PORTES;

      const base = (process.env.URL || 'https://' + (ev.headers.host || '')).replace(/\/$/, '');
      form.set('mode', 'payment');
      // sem payment_method_types: a Stripe usa os métodos ativos no painel (MB WAY)
      form.set('locale', 'pt');
      form.set('success_url', base + '/#/encomenda/{CHECKOUT_SESSION_ID}');
      form.set('cancel_url', base + '/#/saco');
      if (c.email) form.set('customer_email', c.email);
      // para a dona ver no painel da Stripe a quem enviar (em metadados: o mínimo de campos para o MB WAY aceitar o pedido)
      form.set('metadata[nome]', c.nome);
      form.set('metadata[telemovel]', c.telemovel);
      form.set('metadata[morada]', c.morada + ', ' + c.cp + ' ' + c.localidade);
      if (c.nif) form.set('metadata[nif]', c.nif);

      const s = await stripe(chave, 'POST', '/checkout/sessions', form);
      return resp(201, { checkoutUrl: s.url, token: s.id, total: total / 100 });
    }

    const m = rota.match(/^\/encomendas\/(cs_[A-Za-z0-9_]+)$/);
    if (ev.httpMethod === 'GET' && m) {
      if (!chave) return resp(503, { erro: 'O pagamento ainda não está ligado.' });
      const s = await stripe(chave, 'GET', '/checkout/sessions/' + m[1]);
      const estado = s.payment_status === 'paid' ? 'paga' : s.status === 'expired' ? 'falhada' : 'pendente';
      return resp(200, { id: s.id.slice(-8).toUpperCase(), estado, total: (s.amount_total || 0) / 100, motivo: estado === 'falhada' ? 'O pagamento não foi confirmado a tempo.' : '' });
    }
    return resp(404, { erro: 'Rota desconhecida' });
  } catch (err) {
    console.error(err);
    return resp(500, { erro: 'Não foi possível abrir o pagamento. Tenta outra vez. (' + limpa(err.message, 160) + ')' });
  }
};
