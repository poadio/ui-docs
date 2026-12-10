var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-cards">
  <div class="demo-card">
    <span class="demo-note">Visits · 7 days</span>
    <strong style="font-size: 20px">1,056</strong>
    <poad-sparkline values="[120, 135, 128, 160, 152, 171, 190]" labels='["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]' area></poad-sparkline>
  </div>
  <div class="demo-card">
    <span class="demo-note">Errors · 7 days</span>
    <strong style="font-size: 20px">17</strong>
    <!-- null : un trou (pas de mesure ce jour-là) -->
    <poad-sparkline values="[4, 2, 7, 3, null, 1, 0]" labels='["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]' tone="danger" height="28"></poad-sparkline>
  </div>
  <div class="demo-card">
    <span class="demo-note">Sign-ups · 14 days</span>
    <strong style="font-size: 20px">342</strong>
    <poad-sparkline values="[12, 15, 14, 18, 17, 22, 21, 25, 24, 28, 30, 29, 33, 34]" tone="success" height="36" area aria-label="Sign-ups over 14 days, rising"></poad-sparkline>
  </div>
  <div class="demo-card">
    <span class="demo-note">Exports · 7 days</span>
    <strong style="font-size: 20px">—</strong>
    <poad-sparkline values="[]" tone="neutral"></poad-sparkline>
  </div>
</div>
`;export{e as default};