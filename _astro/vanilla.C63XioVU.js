var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-cards">
  <poad-countdown id="launch" label="Launch in" size="lg"></poad-countdown>
  <poad-countdown id="offer" duration="3" label="Quick offer" ended-text="Time's up!" size="sm"></poad-countdown>
  <!-- Lié à un store : l'échéance est la date de l'enregistrement -->
  <poad-countdown id="webinar" field="starts_at" label="Webinar (store)" units="hms" size="sm"></poad-countdown>
</div>
<code id="countdown-out">—</code>

<script type="module">
  import { store } from '@poadio/data';

  document.querySelector('#launch').target = new Date(Date.now() + 3 * 86_400_000 + 5 * 3_600_000);
  document.querySelector('#webinar').store = store.define('webinar', {
    title: 'poad live', starts_at: new Date(Date.now() + 2 * 3_600_000).toISOString(),
  });
  document.querySelector('#offer').addEventListener('ended', () => {
    document.querySelector('#countdown-out').textContent = 'ended';
  });
<\/script>
`;export{e as default};