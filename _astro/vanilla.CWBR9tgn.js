var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col" style="width: min(100%, 620px)">
  <poad-form id="contact" label="Contact" columns="2">
    <poad-field label="Name"><input name="name" autocomplete="name"></poad-field>
    <poad-field label="Email"><input name="email" type="email" autocomplete="email"></poad-field>
    <poad-field label="Message" style="grid-column: 1 / -1"><textarea name="message" rows="3"></textarea></poad-field>
    <poad-button slot="actions" id="clear" type="reset" variant="outline" severity="secondary">Clear</poad-button>
    <poad-button slot="actions" id="send" type="submit">Send</poad-button>
  </poad-form>
</div>
<code id="form-out">sent=</code>

<script type="module">
  const form = document.querySelector('#contact');
  const button = document.querySelector('#send');
  document.querySelector('#clear').addEventListener('click', () => { form.errors = []; });
  // Le « serveur » répond après un court délai ; il refuse un nom vide ou un e-mail sans @
  form.addEventListener('submitted', async (e) => {
    const values = e.detail;
    form.busy = true;
    button.loading = true;
    form.errors = [];
    await new Promise((r) => setTimeout(r, 600));
    form.busy = false;
    button.loading = false;
    const problems = [
      !String(values.name ?? '').trim() && 'Enter your name',
      !String(values.email ?? '').includes('@') && 'Enter a valid email address',
    ].filter(Boolean);
    if (problems.length) form.errors = problems;
    else document.querySelector('#form-out').textContent = \`sent=\${JSON.stringify(values)}\`;
  });
<\/script>
`;export{e as default};