var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-boards">
  <poad-whiteboard id="alice" aria-label="Alice’s board"></poad-whiteboard>
  <poad-whiteboard id="bob" aria-label="Bob’s board"></poad-whiteboard>
</div>
<code id="last">saved: —</code>

<script type="module">
  import { createMemoryBoardBus } from '@poadio/ui-core';
  // the saved board (in an app: the rows of a table); both boards start from it
  const elements = [
    { id: 'n1', kind: 'note', x: 0, y: 0, w: 170, h: 130, text: 'Offline mode', color: 'yellow' },
    { id: 'n2', kind: 'note', x: 200, y: 0, w: 170, h: 130, text: 'Faster search', color: 'pink' },
    { id: 'r1', kind: 'rect', x: 430, y: 20, w: 180, h: 90, text: 'Next release', color: 'blue' },
    { id: 'e1', kind: 'ellipse', x: 450, y: 170, w: 140, h: 80, text: 'Users', color: 'green' },
    { id: 'a1', kind: 'arrow', x: 0, y: 0, w: 0, h: 0, from: 'n2', to: 'r1' },
    { id: 'm0', kind: 'mind', x: 0, y: 220, w: 150, h: 44, text: 'Roadmap' },
    { id: 'm1', kind: 'mind', x: 206, y: 190, w: 130, h: 40, text: 'Q1', parent: 'm0' },
    { id: 'm2', kind: 'mind', x: 206, y: 250, w: 130, h: 40, text: 'Q2', parent: 'm0' },
  ];
  // two people on the same page, linked in memory (in an app: el.channel = poad.channel('board:roadmap'))
  const bus = createMemoryBoardBus();
  const alice = document.querySelector('#alice');
  const bob = document.querySelector('#bob');
  alice.me = { id: 'alice', name: 'Alice', color: '#e11d48' };
  alice.link = bus.link();
  alice.persist = (ops) => { document.querySelector('#last').textContent = \`saved: \${ops.map((o) => \`\${o.op} \${o.op === 'add' ? o.el.id : o.id}\`).join(', ')}\`; return true; };
  alice.elements = elements;
  bob.me = { id: 'bob', name: 'Bob', color: '#2563eb' };
  bob.link = bus.link();
  bob.elements = elements;
<\/script>
`;export{e as default};