var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-cards">
  <div>
    <poad-empty-state id="albums" title="No albums yet" text="Add your first album: it will show up here."
      action-label="Add an album" action-icon="plus" bordered></poad-empty-state>
  </div>
  <div>
    <!-- Lié à un store : l'état vide n'apparaît que quand le store, lu, n'a aucune ligne -->
    <poad-empty-state id="tasks" icon="clipboard-list" title="No tasks" text="Everything is done for today."
      action-label="Add a task" size="sm" bordered></poad-empty-state>
  </div>
</div>
<code id="empty-out">added=0 · tasks=0</code>

<script type="module">
  import { store } from '@poadio/data';

  const tasks = store.define('tasks', []);
  let added = 0;
  let count = 0;
  const out = document.querySelector('#empty-out');
  const show = () => { out.textContent = \`added=\${added} · tasks=\${count}\`; };
  tasks.subscribe((s) => { count = s.rows.length; show(); });

  const bound = document.querySelector('#tasks');
  bound.store = tasks;
  bound.addEventListener('action', () => tasks.insert({ id: Date.now(), title: 'Write the docs' }));
  document.querySelector('#albums').addEventListener('action', () => { added += 1; show(); });
<\/script>
`;export{e as default};