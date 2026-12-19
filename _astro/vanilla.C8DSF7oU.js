var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-ctx">
  <div class="demo-ctx-area" tabindex="0" role="group" aria-label="Canvas" data-target="canvas">
    Right-click here (or focus it and press Menu / Shift+F10)
  </div>
  <ul class="demo-ctx-list" aria-label="Files">
    <li tabindex="0" data-target="Report.pdf"><span>Report.pdf</span><small>2.4 MB</small></li>
    <li tabindex="0" data-target="Budget.xlsx"><span>Budget.xlsx</span><small>86 kB</small></li>
    <li tabindex="0" data-target="Photo.jpg"><span>Photo.jpg</span><small>1.1 MB</small></li>
  </ul>
  <div class="demo-wide">
    <poad-table id="ctx-table" data-key="id" heading="Files" selection-mode="single"
      columns='[{"field":"name","header":"Name"},{"field":"size","header":"Size"}]'></poad-table>
  </div>
  <poad-menu id="ctx-menu" aria-label="File actions"
    items='[{"label":"Open","icon":"folder-open"},{"label":"Rename","icon":"pencil"},{"label":"Duplicate","icon":"copy"},{"separator":true},{"label":"Delete","icon":"trash-2","severity":"danger"}]'></poad-menu>
</div>
<code id="ctx-out">last=none</code>

<script type="module">
  const files = [
    { id: 1, name: 'Report.pdf', size: '2.4 MB' }, { id: 2, name: 'Budget.xlsx', size: '86 kB' }, { id: 3, name: 'Photo.jpg', size: '1.1 MB' },
  ];
  const table = document.querySelector('#ctx-table');
  table.value = files;
  const menu = document.querySelector('#ctx-menu');
  // un point d'abord (menu fermé) : le menu est flottant dès le départ (sans cible, il se dessinerait en ligne)
  menu.point = { x: 0, y: 0 };
  let target = '';

  /** Ce qui est visé : une zone ou un élément de liste (\`data-target\`), ou une ligne du tableau (sa clé \`data-key\`). */
  const targetOf = (e) => {
    const tr = e.target.closest('tr[data-key]');
    if (tr) return { el: tr, name: files.find((f) => String(f.id) === tr.dataset.key)?.name ?? '' };
    const el = e.target.closest('[data-target]');
    return el ? { el, name: el.dataset.target } : null;
  };
  const zone = document.querySelector('.demo-ctx');
  // clic droit : au point du clic (Maj + clic droit garde le menu du navigateur)
  zone.addEventListener('contextmenu', (e) => {
    const t = targetOf(e);
    if (!t || e.shiftKey) return;
    e.preventDefault();
    target = t.name;
    menu.anchor = null;
    menu.point = { x: e.clientX, y: e.clientY };
    menu.open = true;
  });
  // touche Menu ou Maj + F10 : contre l'élément qui a le focus (le focus y revient à la fermeture)
  zone.addEventListener('keydown', (e) => {
    if (!(e.key === 'ContextMenu' || (e.key === 'F10' && e.shiftKey))) return;
    const t = targetOf(e);
    if (!t) return;
    e.preventDefault();
    target = t.name;
    menu.point = undefined;
    menu.anchor = t.el;
    menu.open = true;
  });
  menu.addEventListener('itemclick', (e) => {
    document.querySelector('#ctx-out').textContent = \`last=\${e.detail.item.label} · \${target}\`;
  });
<\/script>
`;export{e as default};