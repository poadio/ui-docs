var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-wide">
  <poad-audio id="podcast" transcript></poad-audio>
</div>
<div class="demo-wide">
  <poad-audio compact src="/demo/media/demo-track-2.mp3" media-title="Arpeggios"></poad-audio>
</div>
<code id="audio-out">—</code>

<script type="module">
  const M = '/demo/media/';
  const podcast = document.querySelector('#podcast');
  podcast.playlist = [
    {
      src: \`\${M}demo-track-1.mp3\`, title: 'Episode 12 — The audio player', artist: 'poad, the podcast', cover: \`\${M}demo-cover-1.webp\`, peaks: \`\${M}demo-track-1.peaks.json\`, chapters: \`\${M}demo-track-1.chapters.en.vtt\`,
      captions: [{ src: \`\${M}demo-track-1.en.vtt\`, lang: 'en', label: 'English', default: true }, { src: \`\${M}demo-track-1.fr.vtt\`, lang: 'fr', label: 'Français' }],
    },
    { src: \`\${M}demo-track-2.mp3\`, title: 'Episode 13 — Arpeggios', artist: 'poad, the podcast', cover: \`\${M}demo-cover-2.webp\` },
  ];
  const out = document.querySelector('#audio-out');
  for (const name of ['play', 'ended']) podcast.addEventListener(name, () => { out.textContent = name; });
  podcast.addEventListener('trackchange', (e) => { out.textContent = \`trackchange: \${e.detail.kind} \${e.detail.index}\`; });
<\/script>
`;export{e as default};