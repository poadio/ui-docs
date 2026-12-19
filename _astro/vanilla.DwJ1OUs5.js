var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col" style="width: min(100%, 520px)">
  <!-- Lié à un store de lignes : publier AJOUTE une ligne (texte, auteur, instant, et \`extra\`) -->
  <poad-comments id="thread" title="Discussion" author="You" extra='{"task_id":42}'
    placeholder="Write a comment…" send-label="Post"></poad-comments>
  <code id="comments-out">—</code>
</div>

<script type="module">
  import { store } from '@poadio/data';

  const ago = (h) => new Date(Date.now() - h * 3_600_000).toISOString();
  const thread = store.define('thread', [
    { id: 1, body: 'The new layout looks great on mobile.', who: 'Léa Martin', at: ago(26), task_id: 42 },
    { id: 2, body: 'Can we keep the old export button for a while?', who: 'Omar Haddad', at: ago(3), task_id: 42 },
  ]);
  const el = document.querySelector('#thread');
  el.fields = [
    { field: 'body', roles: ['description'] },
    { field: 'who', roles: ['label'] },
    { field: 'at', type: 'datetime', roles: ['start'] },
  ];
  el.store = thread;
  el.addEventListener('submit', (e) => { document.querySelector('#comments-out').textContent = \`submit: \${e.detail}\`; });
<\/script>
`;export{e as default};