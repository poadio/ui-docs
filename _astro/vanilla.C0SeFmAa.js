var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-wide" style="display: grid; gap: 14px">
  <div style="width: min(100%, 300px)"><poad-select id="contract" aria-label="Contract"></poad-select></div>
  <!-- In a poad project: a relative Storage path, never an absolute address of an environment
       src="/storage/v1/object/public/contracts/lease.pdf" -->
  <poad-pdf-viewer id="viewer" src="/demo/media/contrat-maintenance.pdf" thumbnails height="520px" aria-label="Contract"></poad-pdf-viewer>
</div>
<code id="pdf-out">page=—</code>

<script type="module">
  const select = document.querySelector('#contract');
  const viewer = document.querySelector('#viewer');
  select.options = [
    { label: 'Lease (12 pages)', value: '/demo/media/contrat-location.pdf' },
    { label: 'Maintenance (60 pages)', value: '/demo/media/contrat-maintenance.pdf' },
  ];
  select.value = viewer.src;
  select.addEventListener('change', (e) => { if (e.detail) viewer.src = e.detail; });
  viewer.addEventListener('pagechange', (e) => { document.querySelector('#pdf-out').textContent = \`page=\${e.detail.page} / \${e.detail.pages}\`; });
<\/script>
`;export{e as default};