var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-row demo-top">
  <div style="width: 180px">
    <poad-qrcode id="site" value="https://poad.io" caption="poad.io" download file-name="poad-site" clickable></poad-qrcode>
  </div>
  <div style="width: 180px">
    <poad-qrcode value="WIFI:T:WPA;S:poad-guest;P:welcome-2027;;" caption="Guest Wi-Fi" level="H" color="#1f4fd1"></poad-qrcode>
  </div>
  <div style="width: 180px">
    <!-- Lié à un store : le code suit l'adresse de l'enregistrement -->
    <poad-qrcode id="ticket" field="url" caption="Ticket (store)"></poad-qrcode>
  </div>
</div>
<code id="qr-out">—</code>

<script type="module">
  import { store } from '@poadio/data';

  document.querySelector('#ticket').store = store.define('ticket', { id: 'T-2048', url: 'https://ui.poad.io/fr/' });
  document.querySelector('#site').addEventListener('press', (e) => {
    document.querySelector('#qr-out').textContent = \`click \${e.detail.value}\`;
  });
<\/script>
`;export{e as default};