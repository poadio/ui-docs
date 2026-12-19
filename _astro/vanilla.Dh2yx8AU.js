var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<poad-flow id="fl" class="demo-flow"></poad-flow>

<script type="module">
  import { flowFind, flowInsert, flowMove, flowRemove } from '@poadio/ui-core';
  const fl = document.querySelector('#fl');
  let steps = [
    { id: 'check', icon: 'database', kicker: 'stock', title: 'Check the stock' },
    { id: 'if', icon: 'git-merge', kicker: 'If', title: 'stock.count > 0', branches: [
      { id: 'yes', label: 'Yes', steps: [{ id: 'pack', icon: 'package', title: 'Pack the parcel' }, { id: 'ship', icon: 'truck', title: 'Ship', secondary: { label: 'On error', steps: [{ id: 'warn', icon: 'bell', title: 'Warn the team' }] } }] },
      { id: 'no', label: 'No', tone: 'no', steps: [{ id: 'mail', icon: 'mail', title: 'Email order · customer.email', titleParts: [{ text: 'Email ' }, { text: 'order · customer.email', chip: { kind: 'store', icon: 'database', hint: 'order.customer.email' } }], state: 'todo' }] },
    ] },
  ];
  let n = 0;
  const show = (sel) => {
    fl.steps = steps;
    fl.selected = sel;
    fl.querySelector('poad-flow-pane')?.remove();
    const s = sel && flowFind(steps, sel);
    if (!s) return;
    const pane = document.createElement('poad-flow-pane');
    pane.kicker = s.kicker ?? 'Step';
    pane.title = s.title;
    pane.innerHTML = \`<code>id=\${s.id}</code>\`;
    pane.addEventListener('close', () => show(null));
    fl.append(pane);
  };
  fl.trigger = { kicker: 'When', title: 'Order received' };
  fl.addEventListener('select', (e) => { show(e.detail); });
  fl.addEventListener('insert', (e) => { const id = \`new\${++n}\`; steps = flowInsert(steps, e.detail.slot, { id, icon: 'zap', title: 'New step' }); show(id); });
  fl.addEventListener('move', (e) => { steps = flowMove(steps, e.detail.id, e.detail.slot); show(fl.selected); });
  fl.addEventListener('remove', (e) => { steps = flowRemove(steps, e.detail); show(null); });
  show(null);
<\/script>
`;export{e as default};