var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div style="display: grid; gap: 20px">
  <div id="rights" style="display: grid; grid-template-columns: 96px repeat(3, minmax(120px, 180px)); gap: 8px 12px; align-items: center"></div>
  <div id="notices" style="display: grid; grid-template-columns: 120px minmax(160px, 220px); gap: 8px 12px; align-items: center"></div>
</div>
<code id="check-select-out">last=none</code>

<script type="module">
  const scopes = [
    { label: 'Everyone', value: 'all', icon: 'globe', hint: 'true' },
    { label: 'Own rows', value: 'own', icon: 'user', hint: 'owner_id' },
    { label: 'Their group', value: 'group', icon: 'users', hint: 'projects' },
    { label: 'By hand', value: 'hand', icon: 'pencil' },
  ];
  const delays = [
    { label: 'Instantly', value: 'now', icon: 'zap' },
    { label: 'Daily digest', value: 'daily', icon: 'calendar' },
    { label: 'Weekly digest', value: 'weekly', icon: 'calendar-days' },
  ];
  const out = document.querySelector('#check-select-out');
  const cell = (host, name, options, on, value, attrs = {}) => {
    const el = Object.assign(document.createElement('poad-check-select'), { options, checked: on, value, ariaLabel: name, ...attrs });
    const said = () => { out.textContent = \`last=\${name} \${el.checked ? el.value : 'off'}\`; };
    el.addEventListener('checkedchange', said);
    el.addEventListener('change', () => { el.tone = el.value === 'hand' && attrs.size ? 'warning' : null; said(); });
    host.append(el);
    return el;
  };
  const label = (host, text, tag = 'span') => host.append(Object.assign(document.createElement(tag), { textContent: text, style: \`font-size: \${tag === 'b' ? 12 : 13}px\` }));
  const rights = document.querySelector('#rights');
  const actions = ['Read', 'Create', 'Update'];
  label(rights, '');
  actions.forEach((a) => label(rights, a, 'b'));
  for (const [role, row] of [['Visitor', [[true, 'all'], [false, null], [false, null]]], ['Signed in', [[true, 'group'], [true, 'own'], [true, 'hand']]]]) {
    label(rights, role);
    row.forEach(([on, value], i) => cell(rights, \`\${role} · \${actions[i]}\`, scopes, on, value,
      { size: 'sm', offLabel: 'Nobody', scopeLabel: 'Scope', tone: value === 'hand' ? 'warning' : null }));
  }
  const notices = document.querySelector('#notices');
  for (const [name, on, value] of [['New comment', true, 'now'], ['Mention', true, 'daily'], ['Weekly report', false, 'weekly']]) {
    label(notices, name);
    cell(notices, name, delays, on, value, { offLabel: 'Off', scopeLabel: 'When' });
  }
<\/script>
`;export{e as default};