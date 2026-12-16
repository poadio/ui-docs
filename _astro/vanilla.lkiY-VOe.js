var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col">
  <poad-html id="notes" aria-label="Release notes" intercept-links></poad-html>
</div>
<code id="html-out">—</code>

<script type="module">
  const el = document.querySelector('#notes');
  const out = document.querySelector('#html-out');
  el.addEventListener('linkclick', (e) => { out.textContent = \`link \${e.detail.href}\`; });
  el.addEventListener('sanitized', (e) => { out.textContent = \`removed \${e.detail.removed}\`; });
  el.html = '<p style="font-size:1.1em"><strong>Release notes</strong></p><p>Bold <strong>text</strong>, a <a href="#notes">link</a> and a list:</p><ul><li>sanitised</li><li>isolated</li></ul><script>alert(1)<\\/script>';
<\/script>
`;export{e as default};