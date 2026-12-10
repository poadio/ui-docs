var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<!-- En vrai, l'écran lit les réglages de l'auth du projet et appelle son service :
       import { createClient } from '@poadio/client-js';
       document.querySelector('poad-auth').client = createClient(url, anonKey).auth;
     Ici, des réglages fixés et un client en mémoire (ada@example.org / Secret123456), sans serveur. -->
<poad-segmented id="auth-case" value="centered" aria-label="Example"
  options='[{"label":"Centered","value":"centered"},{"label":"Split","value":"split"},{"label":"Full screen","value":"fullscreen"},{"label":"Inset","value":"inset"},{"label":"Banner","value":"banner"},{"label":"Password only","value":"closed"}]'></poad-segmented>
<div class="demo-col" id="auth-host" style="width: min(100%, 960px); --poad-auth-min-h: 600px"></div>
<code id="auth-out">event=</code>

<script type="module">
  import { authIllustration } from '@poadio/ui-core/illustrations';
  // Habillage (v2) : une mise en page par choix, nos dégradés, motifs et illustrations libres (galerie CC0)
  const LOOKS = {
    centered: { layout: 'centered', background: { gradient: 'mist', pattern: 'dots' } },
    split: { layout: 'split', sideTitle: 'Your library, everywhere', sideText: 'Borrow, renew and reserve your books in two clicks.', background: { gradient: 'tint', illustration: authIllustration('open-doodles/reading') } },
    fullscreen: { layout: 'fullscreen', background: { gradient: 'aurora' }, card: { tone: 'glass', radius: 'large' }, logoPosition: 'page', footer: '© City library', footerLinks: [{ text: 'Help', href: 'https://example.org/help' }] },
    inset: { layout: 'inset', sideRatio: '40', sideTitle: 'Welcome back', background: { gradient: 'dusk', pattern: 'waves' } },
    banner: { layout: 'banner', background: { gradient: 'mist', pattern: 'grid' }, switchStyle: 'tabs', providerStyle: 'icons' },
  };
  const OPEN = { external: { email: true, google: true, github: true }, disable_signup: false, mailer_autoconfirm: false, mailer_configured: true, password_min_length: 10, password_required_characters: ['upper', 'digit'] };
  const CLOSED = { external: { email: true }, disable_signup: true, mailer_autoconfirm: true, mailer_configured: false };
  const LOGO = \`data:image/svg+xml,\${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#0e6c80"/><path d="M15 34V14h10a7 7 0 0 1 0 14h-5v6z" fill="#fff"/></svg>')}\`;
  const wait = () => new Promise((r) => setTimeout(r, 400));
  const client = {
    async signInWithPassword({ email, password }) {
      await wait();
      return email === 'ada@example.org' && password === 'Secret123456' ? { data: { user: { id: 'u-ada' } }, error: null } : { data: null, error: { code: 'invalid_credentials' } };
    },
    async signUp() { await wait(); return { data: { user: { id: 'u-new' }, session: null }, error: null }; },
    async signInWithOAuth({ provider }) { return { data: { provider }, error: null }; },
    async signInWithOtp() { await wait(); return { data: {}, error: null }; },
    async verifyOtp({ token }) { return token === '123456' ? { data: { user: { id: 'u-ada' } }, error: null } : { data: null, error: { code: 'otp_expired' } }; },
    async resetPasswordForEmail() { await wait(); return { data: {}, error: null }; },
  };
  const host = document.querySelector('#auth-host');
  const out = (t) => { document.querySelector('#auth-out').textContent = \`event=\${t}\`; };
  const show = (kind) => {
    const auth = document.createElement('poad-auth');
    Object.assign(auth, { client, settings: kind === 'closed' ? CLOSED : OPEN });
    Object.assign(auth, { accent: '#0e6c80', logo: LOGO, title: 'City library', terms: 'https://example.org/terms', privacy: 'https://example.org/privacy' }, LOOKS[kind] ?? {});
    auth.addEventListener('background-error', (e) => out(\`background \${e.detail.layer} failed\`));
    auth.addEventListener('signed-in', (e) => out(\`signed in (\${e.detail.method})\`));
    auth.addEventListener('signed-up', (e) => out(\`signed up, confirm=\${e.detail.confirm}\`));
    auth.addEventListener('provider', (e) => out(\`provider \${e.detail.provider}\`));
    auth.addEventListener('error', (e) => { if (e.detail) out(\`error \${e.detail.code}\`); });
    host.replaceChildren(auth);
  };
  document.querySelector('#auth-case').addEventListener('change', (e) => show(e.detail));
  show('centered');
<\/script>
`;export{e as default};