var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col" style="width: min(100%, 360px)">
  <poad-tree-select id="city" value="lyon" leaf-only filter clearable aria-label="City"></poad-tree-select>
  <code id="tree-out">city=lyon · path=—</code>
  <poad-tree-select id="regions" multiple aria-label="Regions" placeholder="Pick regions"></poad-tree-select>
  <!-- Lié à un store : un choix écrit le brouillon de l'enregistrement -->
  <poad-tree-select id="site-city" field="city" leaf-only aria-label="Site city (store)"></poad-tree-select>
  <code id="store-out">store city=paris</code>
</div>

<script type="module">
  import { store } from '@poadio/data';

  // À plat : chaque nœud nomme son parent
  const places = [
    { value: 'fr', label: 'France' },
    { value: 'ara', label: 'Auvergne-Rhône-Alpes', parent: 'fr' },
    { value: 'lyon', label: 'Lyon', parent: 'ara' },
    { value: 'grenoble', label: 'Grenoble', parent: 'ara' },
    { value: 'idf', label: 'Île-de-France', parent: 'fr' },
    { value: 'paris', label: 'Paris', parent: 'idf' },
    { value: 'es', label: 'Spain' },
    { value: 'madrid', label: 'Madrid', parent: 'es' },
    { value: 'seville', label: 'Seville', parent: 'es' },
  ];
  const city = document.querySelector('#city');
  city.nodes = places;
  city.addEventListener('treechange', (e) => {
    document.querySelector('#tree-out').textContent = \`city=\${e.detail.value} · path=\${e.detail.paths.map((p) => p.join(' › ')).join(', ')}\`;
  });
  const regions = document.querySelector('#regions');
  regions.nodes = places;
  regions.value = ['ara'];

  const site = store.define('site', { name: 'Head office', city: 'paris' });
  const bound = document.querySelector('#site-city');
  bound.nodes = places;
  bound.store = site;
  site.subscribe((s) => { document.querySelector('#store-out').textContent = \`store city=\${s.value?.city}\`; });
<\/script>
`;export{e as default};