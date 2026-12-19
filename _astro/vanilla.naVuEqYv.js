var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-wide">
  <poad-scene3d id="s3d" aria-label="Wind farm" shadows height="340px"></poad-scene3d>
</div>
<code id="s3d-out">selected=—</code>

<script type="module">
  const scene = document.querySelector('#s3d');
  // one row = one entity; the two turbines are a glTF model whose "Spin" clip loops
  scene.entities = [
    { id: 'cabin', shape: 'box', position: [-3, 0.5, 1], scale: [2, 1, 1.4], color: '#2563eb', label: 'Cabin' },
    { id: 'silo', shape: 'cylinder', position: [-0.5, 1, -1.5], scale: [1, 2, 1], color: '#94a3b8', label: 'Silo' },
    { id: 'marker', shape: 'cone', position: [1.5, 0.5, 2], color: '#ef4444', label: 'Marker' },
    { id: 'tank', shape: 'sphere', position: [-2.5, 0.6, -2], scale: 1.2, color: '#f59e0b', label: 'Tank' },
    { id: 't1', model: '/models/eolienne.glb', position: [3, 0, -1], animation: 'Spin', label: 'Turbine 1' },
    { id: 't2', model: '/models/eolienne.glb', position: [5.5, 0, 1.5], rotation: 30, animation: 'Spin', label: 'Turbine 2' },
  ];
  scene.addEventListener('select', (e) => {
    scene.selected = String(e.detail.id);
    document.querySelector('#s3d-out').textContent = \`selected=\${e.detail.id}\`;
  });
<\/script>
`;export{e as default};