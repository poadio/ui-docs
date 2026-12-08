var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-row">
  <poad-button id="mp-open">Choose an image</poad-button>
</div>
<poad-media-picker id="mp" page-size="6"></poad-media-picker>
<figure id="mp-chosen" class="demo-card" style="margin: 0; display: none">
  <poad-image width="240px" height="160px" rounded></poad-image>
  <figcaption></figcaption>
</figure>
<code id="mp-out">picked=— · alt=</code>

<script type="module">
  // Source de démonstration EN MÉMOIRE (en vrai : la galerie du projet, côté serveur). Images servies par le site.
  const M = '/demo/media/picker/';
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const pic = (name, title, tags) => ({ url: M + name + '.svg', width: 960, height: 640, title, alt: title, tags });
  const mine = [
    { id: 'm1', src: 'media/bridge.svg', ...pic('bridge', 'Bridge over the river', ['city']) },
    { id: 'm2', src: 'media/harbour.svg', ...pic('harbour', 'Harbour at dusk', ['sea']) },
    { id: 'm3', src: 'media/station.svg', ...pic('station', 'Railway station', ['city']) },
    { id: 'm4', src: 'media/mountains.svg', ...pic('mountains', 'Snowy peaks', ['nature']) },
  ];
  const bank = ['forest', 'desert', 'night', 'sea', 'mountains', 'harbour', 'bridge', 'station'].map((n, i) => ({
    external: true, sourceId: \`px\${i}\`, license: 'pexels', creator: ['Ana Lima', 'Tom Berg', 'Yuki Sato'][i % 3], ...pic(n, \`Free \${n} photo\`, []),
  }));
  const banks = [
    { id: 'pexels', name: 'Pexels', ready: true, via: 'poad', mention: { text: 'Photos provided by Pexels', url: 'https://www.pexels.com' } },
    { id: 'pixabay', name: 'Pixabay', ready: false, signupUrl: 'https://pixabay.com/api/docs/' },
  ];
  const found = (it, q) => !q || (it.title ?? '').toLowerCase().includes(q.toLowerCase());
  const page = (all, p, size) => all.slice((p - 1) * size, p * size);

  const picker = document.querySelector('#mp');
  const out = document.querySelector('#mp-out');
  const figure = document.querySelector('#mp-chosen');
  let chosen = null, note = '';
  const show = () => {
    out.textContent = \`picked=\${chosen?.id ?? '—'} · alt=\${chosen?.alt ?? ''}\${note ? \` · \${note}\` : ''}\`;
    figure.style.display = chosen ? '' : 'none';
    if (!chosen) return;
    const img = figure.querySelector('poad-image'); img.setAttribute('src', chosen.url); img.setAttribute('alt', chosen.alt ?? '');
    figure.querySelector('figcaption').textContent = \`\${chosen.title}\${chosen.creator ? \` · \${chosen.creator}\` : ''}\`;
  };
  picker.source = {
    tabs: ['mine', 'free'],
    async list({ tab, q, tag, page: p, pageSize, freeSource }) {
      await wait(300);
      if (tab === 'mine') {
        const all = mine.filter((it) => found(it, q) && (!tag || it.tags?.includes(tag)));
        return { items: page(all, p, pageSize), total: all.length, tags: ['city', 'nature', 'sea'] };
      }
      const all = freeSource === 'pixabay' ? [] : bank.filter((it) => found(it, q));
      return { items: page(all, p, pageSize), total: all.length, sources: banks, provider: freeSource ?? 'pexels' };
    },
    async upload(file, progress) {
      for (let i = 1; i <= 10; i++) { await wait(120); progress?.(i / 10); } // envoi simulé
      const item = { id: \`u\${mine.length + 1}\`, src: \`media/\${file.name}\`, url: URL.createObjectURL(file), title: file.name, name: file.name, bytes: file.size };
      mine.unshift(item);
      return item;
    },
    async import(item) {
      await wait(400); // copie dans le projet : licence et crédit gardés
      const copy = { ...item, external: false, id: \`i\${mine.length + 1}\`, src: \`media/\${item.sourceId}.svg\` };
      mine.unshift(copy);
      return copy;
    },
    async update(id, patch) {
      const it = mine.find((m) => m.id === id);
      Object.assign(it, patch);
      return it;
    },
    addKey: (s) => { note = \`addKey: \${s.name}\`; show(); },
  };
  document.querySelector('#mp-open').addEventListener('click', () => { picker.open = true; });
  picker.addEventListener('picked', (e) => { chosen = e.detail; show(); });
  picker.addEventListener('cancelled', () => { note = 'cancelled'; show(); });
<\/script>
`;export{e as default};