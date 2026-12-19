var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-col" style="width: min(100%, 560px)">
  <!-- Réponse SIMULÉE (aucun serveur) : dans une application poad, la source est le service IA du projet -->
  <div style="height: 420px">
    <poad-ai-chat id="assistant" title="Support assistant" assistant-name="Support" clearable
      suggestions='["Track my order","Change my address","Talk to a human"]'></poad-ai-chat>
  </div>
  <code id="ai-chat-out">—</code>
</div>

<script type="module">
  const ANSWER = 'Here is how to track an order:\\n\\n1. Open **My orders**.\\n2. Pick the order.\\n3. The tracking link is at the top.\\n\\nFrom your code:\\n\\n\`\`\`ts\\nconst { data } = await call(\\'orders.tracking\\', { id: 42 });\\n\`\`\`';
  const el = document.querySelector('#assistant');
  const out = document.querySelector('#ai-chat-out');
  // un mot toutes les 40 ms ; « Arrêter » coupe le signal
  el.respond = (_history, { signal, onText }) =>
    new Promise((resolve, reject) => {
      const words = ANSWER.split(/(?<=\\s)/);
      let i = 0;
      const timer = setInterval(() => {
        if (i < words.length) return onText(words[i++]);
        clearInterval(timer);
        resolve(null);
      }, 40);
      signal.addEventListener('abort', () => { clearInterval(timer); reject(new DOMException('stopped', 'AbortError')); });
    });
  el.addEventListener('send', (e) => { out.textContent = \`send: \${e.detail.content}\`; });
  el.addEventListener('reply', () => { out.textContent = 'reply: received'; });
  el.addEventListener('feedback', (e) => { out.textContent = \`feedback: \${e.detail.value}\`; });
<\/script>
`;export{e as default};