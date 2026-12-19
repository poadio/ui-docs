var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<poad-segmented id="kind" value="org" aria-label="Model"
  options='[{"label":"Org chart","value":"org"},{"label":"Data model","value":"erd"},{"label":"Flowchart","value":"flow"},{"label":"States","value":"state"},{"label":"Network","value":"network"}]'></poad-segmented>
<poad-diagram id="dg" class="demo-diagram" kind="org"></poad-diagram>
<code id="out">picked=—</code>

<script type="module">
  const models = {
  org: {
    nodes: [
      { id: 'ceo', label: 'Ada Lovelace', sub: 'CEO' }, { id: 'cto', label: 'Alan Turing', sub: 'CTO' }, { id: 'cfo', label: 'Grace Hopper', sub: 'CFO' },
      { id: 'web', label: 'Web team', sub: '6 people', icon: 'users' }, { id: 'data', label: 'Data team', sub: '4 people', icon: 'users' }, { id: 'acc', label: 'Accounting', sub: '3 people', icon: 'users' },
    ],
    edges: [{ source: 'ceo', target: 'cto' }, { source: 'ceo', target: 'cfo' }, { source: 'cto', target: 'web' }, { source: 'cto', target: 'data' }, { source: 'cfo', target: 'acc' }],
  },
  erd: {
    nodes: [
      { id: 'customer', label: 'customer', rows: [{ name: 'id', type: 'int', key: 'pk' }, { name: 'name', type: 'text' }, { name: 'email', type: 'text' }] },
      { id: 'order', label: 'order', rows: [{ name: 'id', type: 'int', key: 'pk' }, { name: 'customer_id', type: 'int', key: 'fk' }, { name: 'placed_at', type: 'date' }] },
      { id: 'line', label: 'order_line', rows: [{ name: 'order_id', type: 'int', key: 'fk' }, { name: 'product_id', type: 'int', key: 'fk' }, { name: 'qty', type: 'int' }] },
      { id: 'product', label: 'product', rows: [{ name: 'id', type: 'int', key: 'pk' }, { name: 'label', type: 'text' }, { name: 'price', type: 'numeric' }] },
    ],
    edges: [
      { source: 'order', target: 'customer', sourceRow: 'customer_id', targetRow: 'id' },
      { source: 'line', target: 'order', sourceRow: 'order_id', targetRow: 'id' },
      { source: 'line', target: 'product', sourceRow: 'product_id', targetRow: 'id' },
    ],
  },
  flow: {
    nodes: [
      { id: 's', label: 'Order received', shape: 'pill' }, { id: 'pay', label: 'Paid?', shape: 'diamond' }, { id: 'pack', label: 'Pack', icon: 'package' },
      { id: 'remind', label: 'Send reminder', icon: 'mail' }, { id: 'ship', label: 'Ship' }, { id: 'e', label: 'Done', shape: 'pill' },
    ],
    edges: [{ source: 's', target: 'pay' }, { source: 'pay', target: 'pack', label: 'yes' }, { source: 'pay', target: 'remind', label: 'no' }, { source: 'remind', target: 'pay' }, { source: 'pack', target: 'ship' }, { source: 'ship', target: 'e' }],
  },
  state: {
    nodes: [
      { id: 'i', label: '', shape: 'initial' }, { id: 'draft', label: 'Draft' }, { id: 'review', label: 'In review' }, { id: 'pub', label: 'Published', tone: 'ok' },
      { id: 'arch', label: 'Archived', tone: 'muted' }, { id: 'f', label: '', shape: 'final' },
    ],
    edges: [{ source: 'i', target: 'draft' }, { source: 'draft', target: 'review', label: 'submit' }, { source: 'review', target: 'draft', label: 'reject' }, { source: 'review', target: 'pub', label: 'approve' }, { source: 'pub', target: 'arch', label: 'archive' }, { source: 'arch', target: 'f' }],
  },
  network: {
    nodes: [
      { id: 'net', label: 'Internet', icon: 'globe' }, { id: 'lb', label: 'Load balancer', icon: 'network' }, { id: 'a', label: 'web-1', icon: 'server' }, { id: 'b', label: 'web-2', icon: 'server' },
      { id: 'db', label: 'Postgres', sub: 'primary', icon: 'database' }, { id: 'rep', label: 'Postgres', sub: 'replica', icon: 'database', tone: 'warn' },
    ],
    edges: [{ source: 'net', target: 'lb' }, { source: 'lb', target: 'a' }, { source: 'lb', target: 'b' }, { source: 'a', target: 'db' }, { source: 'b', target: 'db' }, { source: 'db', target: 'rep', label: 'WAL' }],
  },
};
  const dg = document.querySelector('#dg');
  const show = (kind) => { dg.kind = kind; dg.nodes = models[kind].nodes; dg.edges = models[kind].edges; };
  document.querySelector('#kind').addEventListener('change', (e) => show(e.detail));
  dg.addEventListener('selection-change', (e) => { document.querySelector('#out').textContent = \`picked=\${e.detail ?? '—'}\`; });
  show('org');
<\/script>
`;export{e as default};