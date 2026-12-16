var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<poad-select id="ch-type" value="bar" size="sm" aria-label="Chart type" style="width: 180px"></poad-select>
<div class="demo-wide">
  <poad-chart id="ch" type="bar" aria-label="Readings" table-toggle exportable height="280px"></poad-chart>
</div>
<code id="ch-out">last=—</code>

<script type="module">
  // One example per type: Chart.js draws bars → waterfall, ui-core SVG draws funnel → box plot (no dependency).
  const types = [
    { label: 'Bars', value: 'bar' }, { label: 'Line', value: 'line' }, { label: 'Area', value: 'area' }, { label: 'Pie', value: 'pie' },
    { label: 'Doughnut', value: 'doughnut' }, { label: 'Radar', value: 'radar' }, { label: 'Polar area', value: 'polarArea' },
    { label: 'Scatter', value: 'scatter' }, { label: 'Bubbles', value: 'bubble' }, { label: 'Mixed', value: 'mixed' },
    { label: 'Waterfall', value: 'waterfall' }, { label: 'Funnel', value: 'funnel' }, { label: 'Heatmap', value: 'heatmap' },
    { label: 'Calendar', value: 'calendar' }, { label: 'Treemap', value: 'treemap' }, { label: 'Sunburst', value: 'sunburst' },
    { label: 'Sankey', value: 'sankey' }, { label: 'Gauge', value: 'gauge' }, { label: 'Progress', value: 'ring' }, { label: 'Box plot', value: 'boxplot' },
  ];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const two = { labels: months, datasets: [{ label: 'Inspections', data: [12, 19, 8, 15, 11, 17] }, { label: 'Alerts', data: [3, 5, 2, 6, 4, 3] }] };
  const days = Array.from({ length: 140 }, (_, i) => new Date(Date.UTC(2026, 0, 5 + i)).toISOString().slice(0, 10));
  const samples = {
    pie: { labels: ['Web', 'Store', 'Phone', 'Partner'], datasets: [{ label: 'Orders', data: [48, 26, 14, 12] }] },
    scatter: { datasets: [{ label: 'North', data: [{ x: 4, y: 30 }, { x: 7, y: 52 }, { x: 9, y: 61 }, { x: 12, y: 80 }] }, { label: 'South', data: [{ x: 3, y: 18 }, { x: 6, y: 40 }, { x: 10, y: 44 }] }] },
    bubble: { datasets: [{ label: 'Products', data: [{ x: 4, y: 30, r: 120 }, { x: 7, y: 52, r: 40 }, { x: 11, y: 20, r: 300 }] }] },
    waterfall: { labels: ['Budget', 'Sales', 'Costs', 'Tax'], datasets: [{ label: 'Result', data: [100, 45, -30, -12] }] },
    funnel: { labels: ['Visits', 'Sign-ups', 'Trials', 'Orders'], datasets: [{ label: 'People', data: [1200, 640, 310, 120] }] },
    heatmap: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], datasets: [{ label: 'Morning', data: [5, 9, 12, 7, 3] }, { label: 'Noon', data: [14, 18, 9, 11, 16] }, { label: 'Evening', data: [2, 4, 8, 13, 19] }] },
    calendar: { labels: days, datasets: [{ label: 'Commits', data: days.map((_, i) => ((i * 7) % 11 > 3 ? (i * 5) % 9 : 0)) }] },
    treemap: { labels: ['Bikes', 'Cars', 'Trains', 'Buses'], datasets: [{ label: 'North', data: [30, 120, 60, 25] }, { label: 'South', data: [45, 80, 20, 35] }] },
    sankey: { labels: ['Web', 'Store'], datasets: [{ label: 'Paris', data: [30, 20] }, { label: 'Lyon', data: [10, 15] }] },
    gauge: { labels: ['Margin'], datasets: [{ label: 'Margin', data: [72] }] },
    ring: { labels: ['Done', 'Review', 'Todo'], datasets: [{ label: 'Progress', data: [80, 55, 30] }] },
    boxplot: { labels: ['North', 'South', 'East'], datasets: [{ label: 'Amounts', data: [[12, 18, 21, 25, 30, 44], [8, 11, 15, 19, 22], [20, 24, 26, 29, 35, 41]] }] },
  };
  const sampleOf = (t) => samples[t] ?? (['doughnut', 'polarArea'].includes(t) ? samples.pie : t === 'sunburst' ? samples.treemap : two);

  const chart = document.querySelector('#ch');
  const select = document.querySelector('#ch-type');
  select.options = types;
  const show = (t) => {
    chart.type = t;
    chart.stack = t === 'area' ? 'stacked' : 'none';
    chart.secondAxis = t === 'mixed';
    chart.format = t === 'waterfall' ? 'currency' : 'number';
    chart.data = sampleOf(t);
  };
  show('bar');
  select.addEventListener('change', (e) => show(e.detail));
  chart.addEventListener('chartclick', (e) => {
    const d = e.detail;
    document.querySelector('#ch-out').textContent = 'last=' + \`\${d.label} \${JSON.stringify(d.value)}\${d.series ? \` (\${d.series})\` : ''}\`;
  });
<\/script>
`;export{e as default};