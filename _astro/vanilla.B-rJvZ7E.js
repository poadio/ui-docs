var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col">
  <poad-iframe id="site" src="/fr/" title="ui.poad.io" height="240px" sandbox='["scripts","same-origin"]'></poad-iframe>
  <poad-iframe src="javascript:alert(1)" height="120px"></poad-iframe>
</div>
<code id="iframe-out">—</code>

<script type="module">
  document.querySelector('#site').addEventListener('frameload', (e) => {
    document.querySelector('#iframe-out').textContent = \`load \${e.detail.sameOrigin ? 'same origin' : 'other origin'}\`;
  });
<\/script>
`;export{e as default};