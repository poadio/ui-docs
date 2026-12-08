var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-cards">
  <poad-kpi label="Revenue" value="12480" previous="11200" format="currency" caption="vs last month" icon="trending-up"></poad-kpi>
  <poad-kpi label="Churn" value="0.031" previous="0.027" format="percent" decimals="1" good-when="down" caption="vs last month"></poad-kpi>
  <poad-kpi id="orders-kpi" label="Orders" value="342" previous="351" clickable caption="vs last week"></poad-kpi>
</div>
<code id="kpi-out">—</code>

<!-- Lié à un store : les indicateurs calculent sur les lignes chargées -->
<div class="demo-cards">
  <poad-kpi id="total" field="amount" aggregate="sum" label="Total (store)" format="currency"></poad-kpi>
  <poad-kpi id="count" field="amount" aggregate="count" label="Orders (store)" trend="none"></poad-kpi>
</div>

<script type="module">
  import { store } from '@poadio/data';

  const orders = store.define('orders', [
    { id: 1, customer: 'Atelier Nord', amount: 1240 },
    { id: 2, customer: 'Café Lumière', amount: 860 },
    { id: 3, customer: 'Studio Rivage', amount: 2310 },
    { id: 4, customer: 'Maison Ocre', amount: 540 },
  ]);
  document.querySelector('#total').store = orders;
  document.querySelector('#count').store = orders;

  document.querySelector('#orders-kpi').addEventListener('press', (e) => {
    document.querySelector('#kpi-out').textContent = \`value=\${e.detail.value} delta=\${e.detail.delta}\`;
  });
<\/script>
`;export{e as default};