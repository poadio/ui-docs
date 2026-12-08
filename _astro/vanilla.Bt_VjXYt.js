var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col" style="width: min(100%, 560px)">
  <poad-text text="A paragraph of body text, in the size of the surrounding text."></poad-text>
  <poad-text id="lines"></poad-text>
  <poad-text>Updated <poad-text as="span" weight="semibold">2 min ago</poad-text>, <poad-text as="span" tone="success">synced</poad-text>.</poad-text>
  <poad-text size="sm" tone="muted" italic text="A discreet note, smaller."></poad-text>
  <!-- Lié à un store : le texte est la valeur du champ de la fiche courante -->
  <poad-text id="summary" field="resume" max-lines="2"></poad-text>
</div>

<script type="module">
  import { store } from '@poadio/data';

  const albums = store.define('albumsText', [
    { id: 1, resume: 'Recorded in two sessions in spring 1959, the album lays the foundations of modal jazz: few chords, long improvisations, a muted sound. It remains one of the best-selling jazz records ever.' },
  ]);
  document.querySelector('#lines').text = 'Line 1: line breaks\\nLine 2: are kept as they are.';
  document.querySelector('#summary').store = albums;
<\/script>
`;export{e as default};