var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col" style="width: min(100%, 560px)">
  <poad-text text="A paragraph of body text, in the size of the surrounding text."></poad-text>
  <poad-text id="lines"></poad-text>
  <poad-text>Updated <poad-text as="span" weight="semibold">2 min ago</poad-text>, <poad-text as="span" tone="success">synced</poad-text>.</poad-text>
  <poad-text size="sm" tone="muted" italic text="A discreet note, smaller."></poad-text>
  <!-- Lié à un store : le texte est la valeur du champ de la fiche courante -->
  <poad-text id="summary" field="resume" max-lines="2"></poad-text>
  <poad-text format="markdown" text="Plain or **simple Markdown**: *italic* and [links](https://poad.io/) — never HTML."></poad-text>
  <poad-text mono background="muted" text="REF-2026-0042 · build 7f3c9a"></poad-text>
  <poad-text background="success" padding="md" text="Saved: soft theme background, inner padding."></poad-text>
  <poad-text size="2xl" weight="bold" text="Huge: 2xl, about 30 px"></poad-text>
  <poad-text size="display" weight="bold" tone="primary" text="1 284"></poad-text>
  <!-- Cadres redimensionnables (tirer le coin) : la taille ajustée suit -->
  <div style="height: 120px; resize: both; overflow: hidden; min-width: 120px; min-height: 60px; padding: 8px; box-sizing: border-box; border: 1px dashed var(--poad-border-strong); border-radius: 8px">
    <poad-text size="fit" weight="bold" valign="middle" align="center" text="1 284"></poad-text>
  </div>
  <div style="height: 150px; resize: both; overflow: hidden; min-width: 120px; min-height: 60px; padding: 8px; box-sizing: border-box; border: 1px dashed var(--poad-border-strong); border-radius: 8px">
    <poad-text size="fit" max-lines="3" min-size="14" max-size="48" text="A longer sentence that fills its frame on up to three lines, whatever its size."></poad-text>
  </div>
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