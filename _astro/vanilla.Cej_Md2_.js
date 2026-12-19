var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<div class="demo-row demo-top">
  <div style="width: min(100%, 380px)">
    <poad-scanner id="scan" formats="qr_code,ean_13,ean_8,upc_a,code_128" beep aria-label="Inventory scan"></poad-scanner>
  </div>
  <div style="width: min(100%, 280px)">
    <strong id="scan-name">No product yet</strong>
    <p id="scan-stock" hidden></p>
  </div>
</div>
<code id="scan-out">code= · format= · product=</code>

<script type="module">
  // Inventaire par scan : le code lu cherche le produit. Dans un projet poad, une table \`produits\` filtrée sur \`code\` ;
  // ici, une liste en mémoire.
  const products = [
    { code: '3017620422003', name: 'Hazelnut spread 400 g', stock: 24 },
    { code: 'https://poad.io', name: 'poad.io sticker', stock: 120 },
  ];
  document.querySelector('#scan').addEventListener('scan', (e) => {
    const { value, format } = e.detail;
    const product = products.find((p) => p.code === value) ?? null;
    document.querySelector('#scan-name').textContent = product ? product.name : 'Unknown product';
    const stock = document.querySelector('#scan-stock');
    stock.hidden = !product;
    stock.textContent = product ? \`In stock: \${product.stock}\` : '';
    document.querySelector('#scan-out').textContent = \`code=\${value} · format=\${format} · product=\${product?.name ?? ''}\`;
  });
<\/script>
`;export{e as default};