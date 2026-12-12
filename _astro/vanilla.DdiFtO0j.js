var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<poad-git-graph id="gg" class="demo-gg" height="480"></poad-git-graph>
<code id="gg-out">commit=—</code>

<script type="module">
  const gg = document.querySelector('#gg');
  gg.data = await (await fetch('/demo/git-log.json')).json();
  // Fichiers d'un commit : en vrai, /meta/v1/git/commit/<sha>.
  gg.loadCommit = async (sha) => ({
    commit: sha,
    files: [{ path: 'poad/migrations/20261207_albums_note.sql', status: 'A', additions: 2, deletions: 0, patch: ['@@ -0,0 +1,2 @@', '+alter table albums', '+  alter column note set default 0;'] }],
  });
  gg.addEventListener('select', (e) => {
    document.querySelector('#gg-out').textContent = \`commit=\${e.detail?.slice(0, 7) ?? '—'}\`;
  });
<\/script>
`;export{e as default};