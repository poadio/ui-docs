var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-row" id="customers"></div>
<poad-panel-stack id="stack" width="480px"></poad-panel-stack>
<code id="stack-out">depth=0 · —</code>

<script type="module">
  // Fiches liées : un client a des commandes, une commande a un produit
  const customers = [
    { id: 'c1', name: 'Atelier Nord', city: 'Lille', orders: ['o1', 'o2'] },
    { id: 'c2', name: 'Café Lumière', city: 'Lyon', orders: ['o3'] },
  ];
  const orders = {
    o1: { label: 'Order #1042', total: '€1,240', product: 'p1' },
    o2: { label: 'Order #1057', total: '€860', product: 'p2' },
    o3: { label: 'Order #1061', total: '€2,310', product: 'p1' },
  };
  const products = { p1: 'Solar panel 400 W', p2: 'Inverter 3 kW' };

  const stack = document.querySelector('#stack');
  const show = () => {
    document.querySelector('#stack-out').textContent = \`depth=\${stack.panels.length} · \${stack.panels.map((p) => p.title).join(' › ') || '—'}\`;
  };
  /** Ouvre une fiche par-dessus le panneau \`from\` (-1 : depuis la liste). */
  const open = (from, id, title) => { stack.panels = [...(stack.panels ?? []).slice(0, from + 1), { id, title }]; show(); };
  const link = (label, onclick, variant = 'text') => Object.assign(document.createElement('poad-button'), { variant, textContent: label, onclick });
  const text = (t) => Object.assign(document.createElement('p'), { textContent: t, style: 'margin: 0' });
  const row = (...items) => { const r = Object.assign(document.createElement('div'), { className: 'demo-row' }); r.append(...items); return r; };

  // Contenu de chaque panneau : construit une fois, gardé tant que le panneau est dans la pile
  stack.renderPanel = (panel, { index }) => {
    const body = Object.assign(document.createElement('div'), { className: 'demo-col', style: 'padding: 16px' });
    const customer = customers.find((c) => c.id === panel.id);
    if (customer) {
      body.append(text(customer.city), row(...customer.orders.map((o) => link(orders[o].label, () => open(index, o, orders[o].label)))));
      const note = Object.assign(document.createElement('input'), { className: 'poad-input', placeholder: 'Note (closing asks to confirm)' });
      note.setAttribute('aria-label', 'Note');
      note.addEventListener('input', () => { stack.panels = stack.panels.map((p, k) => (k === index ? { ...p, dirty: true } : p)); });
      body.append(note);
    } else if (orders[panel.id]) {
      const o = orders[panel.id];
      body.append(text(\`Total \${o.total}\`), row(link(products[o.product], () => open(index, o.product, products[o.product]))));
    } else body.append(text('In stock · ships in 48 h'));
    return body;
  };
  document.querySelector('#customers').append(...customers.map((c) => link(c.name, () => open(-1, c.id, c.name), 'outline')));
  stack.addEventListener('depthchange', show);
<\/script>
`;export{e as default};