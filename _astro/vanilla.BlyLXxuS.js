var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col">
  <poad-otp id="code" aria-label="Verification code"></poad-otp>
  <code id="otp-out">code= · complete=—</code>
  <!-- Lié à un store : la saisie va au brouillon de l'enregistrement (null quand le code est vide) -->
  <poad-otp id="pin" field="pin" length="4" mode="alphanumeric" mask aria-label="PIN (store)"></poad-otp>
  <code id="pin-out">store pin=null</code>
</div>

<script type="module">
  import { store } from '@poadio/data';

  const otp = document.querySelector('#code');
  const out = document.querySelector('#otp-out');
  let done = '—';
  const show = () => { out.textContent = \`code=\${otp.value ?? ''} · complete=\${done}\`; };
  otp.addEventListener('input', show);
  otp.addEventListener('complete', (e) => { done = e.detail; show(); });

  const account = store.define('account', { email: 'ana@example.com', pin: null });
  document.querySelector('#pin').store = account;
  account.subscribe((s) => { document.querySelector('#pin-out').textContent = \`store pin=\${JSON.stringify(s.value?.pin)}\`; });
<\/script>
`;export{e as default};