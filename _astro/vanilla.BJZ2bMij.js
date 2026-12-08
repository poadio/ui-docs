var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-row demo-top">
  <div style="width: min(100%, 360px)">
    <poad-signature id="customer" aria-label="Customer signature"></poad-signature>
  </div>
  <div style="width: min(100%, 360px)">
    <!-- Lié à un store : chaque trait écrit l'image (data URL PNG) dans le brouillon -->
    <poad-signature id="contract" field="signature" pen-color="#1f4fd1" pen-width="3" aria-label="Contract signature (store)"></poad-signature>
  </div>
</div>
<code id="sig-out">signed=false · store signed=false</code>

<script type="module">
  import { store } from '@poadio/data';

  let signed = false;
  let stored = false;
  const show = () => { document.querySelector('#sig-out').textContent = \`signed=\${signed} · store signed=\${stored}\`; };
  document.querySelector('#customer').addEventListener('change', (e) => { signed = !!e.detail; show(); });

  const contract = store.define('contract', { ref: 'C-118', signature: null });
  document.querySelector('#contract').store = contract;
  contract.subscribe((s) => { stored = !!s.value?.signature; show(); });
<\/script>
`;export{e as default};