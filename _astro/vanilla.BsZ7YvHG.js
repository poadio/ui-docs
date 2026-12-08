var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-row">
  <poad-image id="bridge" src="/demo/landscape.svg" alt="Bridge over the river" width="240px" height="160px" rounded preview
    caption="Click to enlarge"></poad-image>
  <!-- source volontairement illisible : l'image de repli la remplace -->
  <poad-image id="fallback" src="data:image/png;base64,broken" fallback="/demo/landscape.svg" alt="Fallback image" width="160px" height="107px" rounded
    caption="Fallback"></poad-image>
  <!-- variantes (srcset / sizes) : le navigateur prend la plus petite qui suffit ; place réservée avant le chargement -->
  <poad-image src="/demo/media/demo-poster.webp" srcset="/demo/media/demo-poster-320.webp 320w, /demo/media/demo-poster.webp 640w" sizes="(max-width: 600px) 100vw, 240px"
    intrinsic-width="640" intrinsic-height="360" alt="Demo video frame" width="240px" rounded caption="srcset · 320w / 640w"></poad-image>
</div>
<code id="image-out">loaded=false · failed=false</code>

<script type="module">
  const state = { loaded: false, failed: false };
  const show = () => { document.querySelector('#image-out').textContent = \`loaded=\${state.loaded} · failed=\${state.failed}\`; };
  document.querySelector('#bridge').addEventListener('loaded', () => { state.loaded = true; show(); });
  document.querySelector('#fallback').addEventListener('loaderror', () => { state.failed = true; show(); });
<\/script>
`;export{e as default};