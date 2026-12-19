var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-row demo-top">
  <div style="width: min(100%, 360px)">
    <poad-microphone id="note" max-duration="30" silence-stop aria-label="Voice note"></poad-microphone>
  </div>
  <div style="width: min(100%, 360px)">
    <poad-microphone id="comment" mode="hold" level-style="wave" aria-label="Dictated comment"></poad-microphone>
  </div>
</div>
<code id="mic-out">recorded=0s · text=</code>

<script type="module">
  let seconds = 0;
  let text = '';
  const show = () => { document.querySelector('#mic-out').textContent = \`recorded=\${seconds}s · text=\${text}\`; };
  document.querySelector('#note').addEventListener('recorded', (e) => { seconds = Math.round(e.detail.duration); show(); });

  // Transcription par une fonction d'application. Dans un projet poad :
  //   comment.transcribe = async ({ file }) => (await poad.fn('transcrire', file)).data;
  //   // poad/functions/transcrire : const { text } = await poadAi(env).transcribe(await request.blob(), { language: 'en' });
  // Ici, une réponse simulée, sans serveur.
  const comment = document.querySelector('#comment');
  comment.transcribe = async ({ duration }) => {
    await new Promise((r) => setTimeout(r, 600));
    return { text: \`Demo transcript of a \${Math.round(duration)} s recording.\` };
  };
  comment.addEventListener('transcript', (e) => { text = e.detail.text; show(); });
<\/script>
`;export{e as default};