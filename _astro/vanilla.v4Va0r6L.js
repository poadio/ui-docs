var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-media" id="medias">
  <poad-media-view class="demo-media__tall" src="/demo/landscape.svg" label="Bridge over the river" credit="poad"></poad-media-view>
  <poad-media-view class="demo-media__tall" src="/demo/media/demo-video.mp4" thumbnail="/demo/media/demo-poster.webp" captions="/demo/media/demo-video.en.vtt" label="Neon gradient"></poad-media-view>
  <poad-media-view class="demo-media__tall" src="/demo/media/demo-report.pdf" label="River levels, week 49"></poad-media-view>
  <poad-media-view src="/demo/media/demo-track-1.mp3" kind="audio" thumbnail="/demo/media/demo-cover-1.webp" captions="/demo/media/demo-track-1.en.vtt" label="Arpeggio" credit="CC BY 4.0"></poad-media-view>
  <poad-media-view src="/demo/media/demo-track-1.peaks.json" kind="fichier" label="Waveform peaks"></poad-media-view>
  <poad-media-view src="https://poad.io" kind="lien" label="poad.io"></poad-media-view>
  <!-- adresse refusée (posée plus bas, après l'écouteur) : jamais rendue, l'erreur est signalée -->
  <poad-media-view id="refused" kind="lien"></poad-media-view>
</div>
<code id="media-view-out">—</code>

<script type="module">
  const out = document.querySelector('#media-view-out');
  const medias = document.querySelector('#medias');
  // les évènements remontent : un seul écouteur pour tous les médias
  medias.addEventListener('open', (e) => { out.textContent = \`open \${e.detail.url}\`; });
  medias.addEventListener('error', (e) => { if (e.detail) out.textContent = \`error \${e.detail.code}\`; });
  document.querySelector('#refused').src = 'javascript:alert(1)';
<\/script>
`;export{e as default};