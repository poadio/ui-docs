var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<poad-stack gap="md">
  <poad-node-canvas id="cv" class="demo-canvas" minimap deletable>
    <!-- un modèle par genre : copié dans le panneau, puis rempli par sa ligne (data-field, data-field-src, data-field-attr) -->
    <template data-panel="character">
      <poad-stack gap="md">
        <poad-cluster justify="between" gap="md">
          <poad-heading level="3" size="sm" data-field="name"></poad-heading>
          <poad-button size="sm" variant="outline" data-action="reedit">Re-edit</poad-button>
        </poad-cluster>
        <poad-text size="sm" data-field="bio"></poad-text>
        <poad-image data-field-src="portrait" data-field-attr="alt:name" width="100%" height="150px" rounded></poad-image>
        <poad-stack gap="sm">
          <poad-heading level="4" size="xs" tone="muted" text="Voice"></poad-heading>
          <poad-cluster justify="between" gap="md">
            <poad-text size="sm" data-field="voice"></poad-text>
            <poad-button size="sm" severity="secondary" data-action="play">Play</poad-button>
          </poad-cluster>
        </poad-stack>
      </poad-stack>
    </template>
    <template data-panel="weapon">
      <poad-stack gap="md">
        <poad-heading level="3" size="sm" data-field="name"></poad-heading>
        <poad-text size="sm" data-field="text"></poad-text>
        <poad-image data-field-src="image" data-field-attr="alt:name" width="100%" height="150px" rounded></poad-image>
      </poad-stack>
    </template>
  </poad-node-canvas>
  <code id="last">—</code>
</poad-stack>

<script type="module">
  const cv = document.querySelector('#cv');
  let nodes = [
    {
      id: 'ana', x: 0, y: 0, width: 300, title: 'Character', kind: 'character', icon: 'user', outputs: [{ id: 'out', label: 'Cast' }],
      data: {
        name: 'Ana Lune', portrait: '/demo/canvas/character.svg', voice: 'Low, calm, a little husky.',
        bio: 'A night courier who crosses the old city by the rooftops. She knows every bridge and every guard, keeps her word and never her change. Her mother left her a blade she does not know how to use yet.',
      },
    },
    {
      id: 'blade', x: 0, y: 640, width: 300, title: 'Weapon', kind: 'weapon', icon: 'shield', outputs: [{ id: 'out', label: 'Prop' }],
      data: { name: 'Moon blade', image: '/demo/canvas/weapon.svg', text: 'A short, light sword forged from a fallen star. It glows faintly when someone lies nearby.' },
    },
    // sans modèle pour son genre : affichage simple (titre, texte)
    { id: 'scene', x: 420, y: 380, title: 'Rooftop chase', kind: 'Scene', icon: 'film', body: 'Night, rain, the old bridge', inputs: [{ id: 'cast', label: 'Cast' }, { id: 'props', label: 'Props' }] },
  ];
  let links = [
    { id: 'l1', source: 'ana', sourcePort: 'out', target: 'scene', targetPort: 'cast' },
    { id: 'l2', source: 'blade', sourcePort: 'out', target: 'scene', targetPort: 'props' },
  ];
  let n = 0;
  const show = () => { cv.nodes = nodes; cv.links = links; };
  // boutons des panneaux : un seul écouteur, le panneau retrouvé par data-node-id
  cv.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const row = nodes.find((x) => x.id === btn.closest('[data-node-id]').dataset.nodeId).data;
    document.querySelector('#last').textContent = \`\${btn.dataset.action === 'play' ? 'Play' : 'Re-edit'}: \${row.name}\`;
  });
  cv.addEventListener('move', (e) => { nodes = nodes.map((x) => { const m = e.detail.find((y) => y.id === x.id); return m ? { ...x, x: m.x, y: m.y } : x; }); show(); });
  cv.addEventListener('connect', (e) => { links = [...links, { id: \`new\${++n}\`, ...e.detail }]; show(); });
  cv.addEventListener('link-delete', (e) => { links = links.filter((x) => x.id !== e.detail.id); show(); });
  cv.addEventListener('node-delete', (e) => { nodes = nodes.filter((x) => !e.detail.includes(x.id)); links = links.filter((l) => !e.detail.includes(l.source) && !e.detail.includes(l.target)); show(); });
  show();
<\/script>
`;export{e as default};