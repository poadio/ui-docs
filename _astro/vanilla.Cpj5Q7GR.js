var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-gallery">
  <poad-media-gallery id="survey" tile-size="150" aria-label="Field survey"></poad-media-gallery>
</div>
<code id="media-gallery-out">current=-1 · —</code>

<script type="module">
  const gallery = document.querySelector('#survey');
  const out = document.querySelector('#media-gallery-out');
  // Types mêlés : le rendu se déduit du genre (\`kind\`), sinon de l'adresse ou de l'extension
  gallery.items = [
    { src: '/demo/landscape.svg', label: 'Bridge over the river', credit: 'poad' },
    { src: '/demo/media/demo-video.mp4', thumbnail: '/demo/media/demo-poster.webp', label: 'Neon gradient', captions: '/demo/media/demo-video.en.vtt' },
    { src: '/demo/media/demo-report.pdf', label: 'River levels, week 49' },
    { src: '/demo/media/demo-track-1.mp3', thumbnail: '/demo/media/demo-cover-1.webp', label: 'Arpeggio', credit: 'CC BY 4.0', captions: '/demo/media/demo-track-1.en.vtt' },
    { src: '/demo/media/demo-cover-2.webp', label: 'Cover #2' },
    { src: '/demo/media/demo-track-1.peaks.json', kind: 'fichier', label: 'Waveform peaks' },
    { src: 'https://poad.io', kind: 'lien', label: 'poad.io' },
    { src: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', kind: 'video_en_ligne', label: 'Big Buck Bunny (YouTube)', credit: 'Blender Foundation' },
  ];
  let last = '—';
  const show = () => { out.textContent = \`current=\${gallery.current ?? -1} · \${last}\`; };
  gallery.addEventListener('currentchange', show);
  gallery.addEventListener('open', (e) => { last = \`open \${e.detail.index}\`; show(); });
  gallery.addEventListener('close', (e) => { last = \`close \${e.detail.index}\`; show(); });
<\/script>
`;export{e as default};