var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-row">
  <div style="width: 200px">
    <poad-select id="mp-pick" placeholder="Choose a bridge" aria-label="Bridge" clearable option-label="name" option-value="id"
      options='[{"id":1,"name":"Bridge A"},{"id":2,"name":"Bridge B"},{"id":3,"name":"Bridge C"},{"id":4,"name":"Bridge D"}]'></poad-select>
  </div>
  <poad-segmented id="mp-mode" value="highlight" size="sm" aria-label="Selection mode"
    options='[{"label":"Highlight","value":"highlight"},{"label":"Only","value":"only"},{"label":"None","value":"none"}]'></poad-segmented>
  <poad-switch id="mp-follow" label="Zoom to selection" checked></poad-switch>
  <poad-switch id="mp-zone" label="Flood zone" checked></poad-switch>
</div>
<div class="demo-wide">
  <poad-map id="mp" basemap="paper" basemaps='["paper","night"]' follow-theme center="[4.84,45.76]" zoom="12" height="340px"
    controls='["zoom","compass","scale"]' aria-label="Bridges along the river">
    <poad-map-layer id="zone" label="Flood zone" interactive="false"
      map-style='{"fill":"#2f6feb","fillOpacity":0.15,"stroke":"#2f6feb","strokeWidth":1}'></poad-map-layer>
    <poad-map-layer id="river" label="River" interactive="false" map-style='{"stroke":"#0891b2","strokeWidth":4}'></poad-map-layer>
    <!-- couche liée : recadrée sur ses ponts au chargement, sélection mise en avant (ou seule), recadrage sur elle -->
    <poad-map-layer id="bridges" label="Bridges" tooltip="name" fit-to-data="load" fit-to-selection
      map-style='{"color":{"field":"state","categories":{"good":"#1a7f37","fair":"#d29922","poor":"#cf222e"}},"radius":8}'></poad-map-layer>
  </poad-map>
</div>
<code id="mp-out">zoom=12 · selected=— · last=— · inspected=—</code>

<script type="module">
  import { poadBasemaps } from '@poadio/ui-elements';
  import { store } from '@poadio/data';
  // Fonds locaux (aucune tuile distante) : un style MapLibre minimal, clair et sombre.
  const paper = (dark) => ({ version: 8, name: dark ? 'night' : 'paper', sources: {}, layers: [{ id: 'bg', type: 'background', paint: { 'background-color': dark ? '#151b24' : '#eef2f5' } }] });
  poadBasemaps().registerAll([
    { id: 'paper', label: 'Paper', kind: 'vector', style: paper(false) },
    { id: 'night', label: 'Night', kind: 'vector', style: paper(true), dark: true },
  ]);
  // Les ponts : un store de lignes (une entité par ligne, identifiée par la clé \`id\` du store)
  const bridge = (id, name, state, lng, lat) => ({ id, name, state, geom: { type: 'Point', coordinates: [lng, lat] } });
  const layer = document.querySelector('#bridges');
  layer.fields = [{ field: 'geom', roles: ['geometry'] }, { field: 'name', roles: ['label'] }];
  layer.store = store.define('bridges', [bridge(1, 'Bridge A', 'good', 4.84, 45.76), bridge(2, 'Bridge B', 'fair', 4.81, 45.745), bridge(3, 'Bridge C', 'poor', 4.86, 45.775), bridge(4, 'Bridge D', 'good', 4.79, 45.73)]);
  document.querySelector('#zone').data = { type: 'Feature', properties: { name: 'Flood zone' }, geometry: { type: 'Polygon', coordinates: [[[4.8, 45.73], [4.88, 45.74], [4.89, 45.785], [4.82, 45.78], [4.8, 45.73]]] } };
  document.querySelector('#river').data = { type: 'Feature', properties: { name: 'River' }, geometry: { type: 'LineString', coordinates: [[4.78, 45.72], [4.81, 45.745], [4.835, 45.755], [4.84, 45.76], [4.86, 45.775], [4.9, 45.79]] } };
  const out = document.querySelector('#mp-out');
  const pickEl = document.querySelector('#mp-pick');
  const names = { 1: 'Bridge A', 2: 'Bridge B', 3: 'Bridge C', 4: 'Bridge D' };
  let zoom = 12, last = '—', inspected = '—';
  const show = () => { out.textContent = \`zoom=\${zoom} · selected=\${names[pickEl.value] ?? '—'} · last=\${last} · inspected=\${inspected}\`; };
  // sélection : la clé choisie (liste ou clic) mise en avant, mode et recadrage
  const choose = (key) => { layer.selected = key == null || key === '' ? [] : [key]; show(); };
  pickEl.addEventListener('change', () => choose(pickEl.value));
  document.querySelector('#mp-mode').addEventListener('change', (e) => { layer.selectionMode = e.detail; });
  document.querySelector('#mp-follow').addEventListener('change', (e) => { layer.fitToSelection = e.detail; });
  // gabarit de popup : une fonction qui rend un nœud (le texte des propriétés posé en texte, jamais en HTML)
  document.querySelector('#bridges').popupTemplate = ({ properties: p }) => {
    const box = document.createElement('div');
    const name = document.createElement('strong'); name.textContent = p.name;
    const btn = document.createElement('poad-button'); btn.setAttribute('size', 'sm'); btn.setAttribute('variant', 'outline'); btn.dataset.pop = 'inspect'; btn.textContent = 'Inspect';
    btn.addEventListener('click', () => { inspected = p.name; show(); });
    box.append(name, \` · \${p.state} \`, btn);
    return box;
  };
  const map = document.querySelector('#mp');
  map.addEventListener('moveend', (e) => { zoom = Math.round(e.detail.zoom * 10) / 10; show(); });
  // le clic sur une entité d'une couche liée donne la clé de sa ligne (feature.id) : elle devient la sélection
  map.addEventListener('featureclick', (e) => { last = \`\${e.detail.properties.name} (\${e.detail.properties.state})\`; pickEl.value = e.detail.feature.id; choose(e.detail.feature.id); });
  document.querySelector('#mp-zone').addEventListener('change', (e) => { document.querySelector('#zone').visible = e.detail; });
<\/script>
`;export{e as default};