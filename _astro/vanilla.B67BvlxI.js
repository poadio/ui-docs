var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col" style="width: min(100%, 560px)">
  <poad-heading level="1" text="Record library"></poad-heading>
  <poad-heading level="2" text="Recent albums" tone="primary"></poad-heading>
  <poad-heading level="3" size="sm" tone="muted" text="Level 3, small size"></poad-heading>
  <poad-heading level="4" truncate text="A very long heading that does not fit on one line and is cut cleanly with an ellipsis"></poad-heading>
  <!-- Lié à un store : le titre est la valeur du champ de la fiche courante -->
  <poad-heading id="album-title" level="3" field="titre"></poad-heading>
</div>

<script type="module">
  import { store } from '@poadio/data';

  const albums = store.define('albumsHeading', [{ id: 1, titre: 'Kind of Blue — Miles Davis, 1959' }]);
  document.querySelector('#album-title').store = albums;
<\/script>
`;export{e as default};