var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col" style="width: min(100%, 680px)">
  <poad-json-form id="claim" columns="2" label="Expense claim" submit-label="Send"></poad-json-form>
</div>
<code id="jsf-out">invalid=0 · sent=</code>

<script type="module">
  // Note de frais : objets imbriqués (déclarant, adresse), liste répétable (lignes), choix, date, montants bornés.
  const form = document.querySelector('#claim');
  form.schema = {
  type: 'object',
  required: ['declarant', 'type', 'lines'],
  properties: {
    declarant: {
      type: 'object',
      title: 'Declarant',
      required: ['name', 'email'],
      properties: {
        name: { type: 'string', title: 'Name', minLength: 2 },
        email: { type: 'string', title: 'Email', format: 'email' },
        address: {
          type: 'object',
          title: 'Address',
          properties: {
            street: { type: 'string', title: 'Street' },
            zip: { type: 'string', title: 'ZIP code', pattern: '^[0-9]{5}$' },
            city: { type: 'string', title: 'City' },
          },
        },
      },
    },
    type: { title: 'Type', default: 'travel', oneOf: [{ const: 'travel', title: 'Travel' }, { const: 'meal', title: 'Meal' }, { const: 'equipment', title: 'Equipment' }] },
    date: { type: 'string', title: 'Date', format: 'date' },
    lines: {
      type: 'array',
      title: 'Lines',
      minItems: 1,
      maxItems: 5,
      items: {
        type: 'object',
        title: 'Line',
        required: ['label', 'amount'],
        properties: {
          label: { type: 'string', title: 'Label' },
          amount: { type: 'number', title: 'Amount (€)', minimum: 0, maximum: 5000 },
        },
      },
    },
    urgent: { type: 'boolean', title: 'Urgent' },
  },
};
  let invalid = 0;
  let sent = '';
  const show = () => { document.querySelector('#jsf-out').textContent = \`invalid=\${invalid} · sent=\${sent}\`; };
  form.addEventListener('invalid', (e) => { if (e instanceof CustomEvent) { invalid = e.detail.count; show(); } });
  form.addEventListener('submitted', (e) => { sent = JSON.stringify(e.detail.value); show(); });
<\/script>
`;export{e as default};