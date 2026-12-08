var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-row">
  <poad-link href="https://poad.io" label="poad.io" icon="external-link" icon-pos="end" target="_blank"></poad-link>
  <poad-link id="help" href="/help" icon="info">Help center</poad-link>
  <poad-link href="javascript:alert(1)" label="Refused address"></poad-link>
  <poad-link href="mailto:hello@poad.io" label="hello@poad.io" icon="mail" underline="always" size="sm"></poad-link>
  <!-- Lié à un store : l'adresse est la valeur de l'enregistrement -->
  <poad-link id="album-site" field="site" label="Album site (store)"></poad-link>
</div>
<code id="link-out">—</code>

<script type="module">
  import { store } from '@poadio/data';

  document.querySelector('#album-site').store = store.define('album', { title: 'Kind of Blue', site: 'https://ui.poad.io/' });
  // L'application navigue elle-même (routeur) : elle annule le clic du navigateur
  document.querySelector('#help').addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('#link-out').textContent = 'navigate /help';
  });
<\/script>
`;export{e as default};