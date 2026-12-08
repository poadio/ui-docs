var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col" style="width: min(100%, 520px)">
  <poad-usage-bar title="Disk" capacity="8000000000"
    segments='[{"label":"Database","value":2400000000},{"label":"Storage","value":1100000000,"color":"success"},{"label":"Logs","value":400000000,"color":"warning"}]'></poad-usage-bar>
  <!-- Lié à un store : une ligne = une part (rôles label, value, color) -->
  <poad-usage-bar id="budget" title="Monthly budget" capacity="1000" unit="currency" height="16"></poad-usage-bar>
  <!-- Cliquable : un bouton accessible (Entrée, Espace) qui émet « press » avec le détail -->
  <poad-usage-bar id="quota" title="Quota (clickable)" capacity="5000000000" clickable
    segments='[{"label":"Database","value":2400000000},{"label":"Storage","value":1100000000,"color":"success"},{"label":"Logs","value":400000000,"color":"warning"}]'></poad-usage-bar>
  <p class="demo-note" id="opened">Opened 0 time(s)</p>
</div>

<script type="module">
  import { store } from '@poadio/data';

  const budget = store.define('budget', [
    { id: 1, item: 'Hosting', spent: 420, tone: 'primary' },
    { id: 2, item: 'Email', spent: 180, tone: 'info' },
    { id: 3, item: 'Backups', spent: 90, tone: 'purple' },
  ]);
  const bar = document.querySelector('#budget');
  bar.fields = [{ field: 'item', roles: ['label'] }, { field: 'spent', roles: ['value'] }, { field: 'tone', roles: ['color'] }];
  bar.store = budget;
  let opened = 0;
  document.querySelector('#quota').addEventListener('press', () => { document.querySelector('#opened').textContent = \`Opened \${++opened} time(s)\`; });
<\/script>
`;export{e as default};