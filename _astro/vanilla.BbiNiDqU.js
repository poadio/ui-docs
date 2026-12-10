var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col">
  <poad-field label="Customer"><input id="rn-name" readonly></poad-field>
  <poad-field label="City"><input id="rn-city" readonly></poad-field>
  <poad-record-nav record-label="Customer" position="input" edit-buttons='["new", "delete", "save", "cancel"]'></poad-record-nav>
</div>
<div class="demo-col">
  <poad-record-nav record-label="Customer"></poad-record-nav>
  <poad-record-nav record-label="Customer" variant="subtle"></poad-record-nav>
  <poad-record-nav variant="compact"></poad-record-nav>
  <poad-record-nav variant="text"></poad-record-nav>
</div>
<code id="record-nav-out">—</code>

<script type="module">
  const customers = [
    { name: 'Alice Martin', city: 'Lyon' },
    { name: 'Bruno Petit', city: 'Nantes' },
    { name: 'Chloé Durand', city: 'Lille' },
    { name: 'David Moreau', city: 'Rennes' },
    { name: 'Emma Laurent', city: 'Dijon' },
  ];
  const navs = document.querySelectorAll('poad-record-nav');
  const out = document.querySelector('#record-nav-out');
  // Composant contrôlé : le navigateur signale, la page déplace
  const show = (index) => {
    document.querySelector('#rn-name').value = customers[index].name;
    document.querySelector('#rn-city').value = customers[index].city;
    for (const nav of navs) Object.assign(nav, { index, total: customers.length });
  };
  let index = 0;
  for (const nav of navs) {
    nav.addEventListener('move', (e) => {
      if (e.detail.index !== null) index = e.detail.index;
      show(index);
      out.textContent = \`\${e.detail.action} → index=\${index}\`;
    });
    nav.addEventListener('edit', (e) => { out.textContent = \`edit \${e.detail}\`; });
  }
  show(index);
<\/script>
`;export{e as default};