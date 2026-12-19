var e=`<script type="module">import '@poadio/ui-elements/define';<\/script>

<!-- Lié à un store de lignes : filtres et recherche sont posés sur le store, la table liée suit -->
<div class="demo-wide" style="display: grid; gap: 14px">
  <poad-filter-bar id="bar" search-placeholder="Search albums…"
    filters='["genre=Genre|choice","year=Year|number","available=Available|boolean"]'></poad-filter-bar>
  <code id="filter-out">—</code>
  <poad-table id="albums-table"></poad-table>
</div>

<script type="module">
  import { store } from '@poadio/data';

  const albums = store.define('albums', [
    { id: 1, title: 'Kind of Blue', artist: 'Miles Davis', genre: 'Jazz', year: 1959, available: true },
    { id: 2, title: 'Blue Train', artist: 'John Coltrane', genre: 'Jazz', year: 1957, available: false },
    { id: 3, title: 'Abbey Road', artist: 'The Beatles', genre: 'Rock', year: 1969, available: true },
    { id: 4, title: 'Rumours', artist: 'Fleetwood Mac', genre: 'Rock', year: 1977, available: true },
    { id: 5, title: 'Thriller', artist: 'Michael Jackson', genre: 'Pop', year: 1982, available: false },
    { id: 6, title: 'Blue', artist: 'Joni Mitchell', genre: 'Folk', year: 1971, available: true },
  ]);
  const bar = document.querySelector('#bar');
  bar.fields = [{ field: 'title', roles: ['search'] }, { field: 'artist', roles: ['search'] }];
  bar.store = albums;
  bar.addEventListener('change', (e) => {
    document.querySelector('#filter-out').textContent = \`filters=\${JSON.stringify(e.detail.filters)} search=\${e.detail.search}\`;
  });
  document.querySelector('#albums-table').data = {
    store: 'albums', fields: [{ field: 'title' }, { field: 'artist' }, { field: 'genre' }, { field: 'year' }], fieldsOnly: true,
  };
<\/script>
`;export{e as default};