var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<poad-node-canvas id="cv" class="demo-canvas" minimap deletable></poad-node-canvas>

<script type="module">
  const cv = document.querySelector('#cv');
  let nodes = [
    { id: 'src', x: 0, y: 40, title: 'Sites', kind: 'Source', icon: 'database', outputs: [{ id: 'rows', label: 'Rows' }] },
    { id: 'flt', x: 300, y: 0, title: 'Open only', kind: 'Filter', icon: 'filter', body: 'status = open', inputs: [{ id: 'in', label: 'In' }], outputs: [{ id: 'yes', label: 'Kept' }, { id: 'no', label: 'Dropped' }] },
    { id: 'map', x: 600, y: -40, title: 'Map', kind: 'View', icon: 'map', inputs: [{ id: 'in', label: 'Points' }] },
    { id: 'log', x: 600, y: 130, title: 'Log', kind: 'View', icon: 'file-text', state: 'todo', inputs: [{ id: 'in', label: 'Rows' }] },
  ];
  let links = [
    { id: 'l1', source: 'src', sourcePort: 'rows', target: 'flt', targetPort: 'in', label: '128' },
    { id: 'l2', source: 'flt', sourcePort: 'yes', target: 'map', targetPort: 'in' },
  ];
  let n = 0;
  const show = () => { cv.nodes = nodes; cv.links = links; };
  cv.addEventListener('move', (e) => { nodes = nodes.map((x) => { const m = e.detail.find((y) => y.id === x.id); return m ? { ...x, x: m.x, y: m.y } : x; }); show(); });
  cv.addEventListener('connect', (e) => { links = [...links, { id: \`new\${++n}\`, ...e.detail }]; show(); });
  cv.addEventListener('link-delete', (e) => { links = links.filter((x) => x.id !== e.detail.id); show(); });
  cv.addEventListener('node-delete', (e) => { nodes = nodes.filter((x) => !e.detail.includes(x.id)); links = links.filter((l) => !e.detail.includes(l.source) && !e.detail.includes(l.target)); show(); });
  show();
<\/script>
`;export{e as default};