var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-wide">
  <poad-video id="clip" media-title="poad demo" poster="/demo/media/demo-poster.webp"
    chapters="/demo/media/demo-video.chapters.en.vtt" thumbnails="/demo/media/demo-video.thumbs.vtt"
    sources='[{"src":"/demo/media/demo-video.webm","type":"video/webm"},{"src":"/demo/media/demo-video.mp4","type":"video/mp4"}]'
    captions='[{"src":"/demo/media/demo-video.en.vtt","lang":"en","label":"English","default":true},{"src":"/demo/media/demo-video.fr.vtt","lang":"fr","label":"Français"}]'
    audio-tracks='[{"label":"Original"},{"label":"Dub","lang":"en","src":"/demo/media/demo-audio-dub.mp3"},{"label":"English","lang":"en","kind":"description","src":"/demo/media/demo-audio-desc.mp3"}]'>
    <span class="demo-badge">Overlay</span>
  </poad-video>
</div>
<button type="button" class="poad-btn" id="seek">seek(16)</button>
<code id="video-out">—</code>

<!-- Lié à un store : une ligne par clip ; le lecteur joue la ligne courante (clic dans la table) -->
<div class="demo-wide" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;align-items:start">
  <poad-table id="clip-list"></poad-table>
  <poad-video id="clip-bound" field="video"></poad-video>
</div>

<script type="module">
  import { store } from '@poadio/data';

  const M = '/demo/media/';
  const clips = store.define('clips', [
    { id: 1, title: 'poad demo', author: 'poad', video: \`\${M}demo-video.mp4\`, poster: \`\${M}demo-poster.webp\`, chapters: \`\${M}demo-video.chapters.en.vtt\` },
    { id: 2, title: 'poad demo, 180p', author: 'poad', video: \`\${M}demo-video-180p.mp4\`, poster: \`\${M}demo-poster.webp\`, chapters: '' },
    { id: 3, title: 'poad demo, WebM', author: 'Studio', video: \`\${M}demo-video.webm\`, poster: \`\${M}demo-poster.webp\`, chapters: \`\${M}demo-video.chapters.en.vtt\` },
  ]);
  const list = document.querySelector('#clip-list');
  list.data = { store: 'clips', fields: [{ field: 'title' }, { field: 'author' }], fieldsOnly: true }; // deux colonnes seulement
  const bound = document.querySelector('#clip-bound');
  bound.fields = [{ field: 'title', roles: ['label'] }, { field: 'poster', roles: ['image'] }, { field: 'chapters', roles: ['chapters'] }];
  bound.store = clips;

  const clip = document.querySelector('#clip');
  const out = document.querySelector('#video-out');
  for (const name of ['play', 'pause']) clip.addEventListener(name, () => { out.textContent = name; });
  clip.addEventListener('trackchange', (e) => { out.textContent = \`trackchange: \${e.detail.kind} \${e.detail.label ?? ''}\`; });
  document.querySelector('#seek').addEventListener('click', () => clip.seek(16));
<\/script>
`;export{e as default};