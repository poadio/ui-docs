var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-row">
  <poad-menu id="actions" aria-label="Project actions">
    <poad-button slot="trigger" variant="outline">Actions</poad-button>
  </poad-menu>
</div>
<code id="menu-out">last=none · sort=name</code>

<script type="module">
  const menu = document.querySelector('#actions');
  let sort = 'name';
  let last = 'none';
  const show = () => { document.querySelector('#menu-out').textContent = \`last=\${last} · sort=\${sort}\`; };
  // des éléments avec \`command\` ou \`checked\` qui change : en propriété (\`menu.items = […]\`)
  const render = () => {
    menu.items = [
      { label: 'Open', icon: 'folder-open', shortcut: '⌘O' },
      { label: 'Export', icon: 'download', items: [{ label: 'CSV' }, { label: 'JSON' }] },
      { separator: true },
      // \`checked\` : un choix coché (menuitemradio)
      { label: 'Sort by name', checked: sort === 'name', command: () => { sort = 'name'; render(); } },
      { label: 'Sort by date', checked: sort === 'date', command: () => { sort = 'date'; render(); } },
      { separator: true },
      { label: 'Delete', icon: 'trash-2', severity: 'danger' },
    ];
  };
  render();
  menu.addEventListener('itemclick', (e) => { last = e.detail.item.label; show(); });
<\/script>
`;export{e as default};