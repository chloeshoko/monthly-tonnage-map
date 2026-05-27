<script>
  import ArticleHeader from '$lib/components/Article/ArticleHeader.svelte';
  import Map from '$lib/components/Maps/Map.svelte';
  import MapLayer from '$lib/components/Maps/MapLayer.svelte';
  import Geocoder from '$lib/components/Maps/Geocoder.svelte';
  import Legend from '$lib/components/Maps/Legend.svelte';

  let { data } = $props();
  const { tonnageData, communityDistricts } = data;

  let longitude = $state(-74.0);
  let latitude = $state(40.7);
  let zoom = $state(11);

  function zoomIn() {
    zoom = Math.min(zoom + 1, 22);
  }

  function zoomOut() {
    zoom = Math.max(zoom - 1, 0);
  }
</script>

<div class="container">
  <ArticleHeader
    headline="New York City Sanitation Tonnage"
    byline="NYCity News Service"
    pubDate="2026-05-27"
  />
  <p>
    Every month, the New York City Department of Sanitation collects hundreds of
    thousands of tons of refuse, recycling, and organics across the five boroughs.
    The agency divides the city into 59 community districts, each with its own
    collection totals.
  </p>
  <p>
    Some districts generate far more waste than others. Dense commercial corridors,
    large residential populations, and proximity to major institutions all play a
    role in how much trash a neighborhood produces each month.
  </p>
  <p>
    Here's how much refuse has been collected in each community district over the
    past year:
  </p>
  <Geocoder
    label="Find your neighborhood"
    placeholder="Enter an address in New York…"
    onresult={(result) => {
      longitude = result.lng;
      latitude = result.lat;
      zoom = 15;
    }}
  />
  <Map
    {longitude}
    {latitude}
    {zoom}
    height={600}
    theme="positron"
    credit="OpenFreeMap / OpenStreetMap contributors"
  >
    <MapLayer
      id="district-fill"
      type="fill"
      data={communityDistricts}
      paint={{
        'fill-color': [
          'step',
          ['get', 'totalRefuseTons'],
          '#eef2f9',
          1000000,
          '#c2cfe6',
          1500000,
          '#8098cc',
          2000000,
          '#3366b3',
          2500000,
          '#0033a1',
        ],
        'fill-opacity': 0.7,
      }}
      popup={(feature) => {
  const p = feature.properties;
  const cd = parseInt(p.boro_cd);
  const boroughCode = Math.floor(cd / 100);
  const districtNum = cd % 100;
  const boroughNames = {
    1: 'Manhattan',
    2: 'Bronx',
    3: 'Brooklyn',
    4: 'Queens',
    5: 'Staten Island',
  };
  const boroughName = boroughNames[boroughCode] || 'Unknown';
  return `<strong>${boroughName} District ${districtNum}</strong><br/>${p.totalRefuseTons?.toLocaleString()} tons of refuse collected`;
}}
    />
    <MapLayer
      id="district-outline"
      type="line"
      data={communityDistricts}
      paint={{
        'line-color': '#0033a1',
        'line-width': 0.5,
      }}
    />
    <div class="zoom-controls">
      <button onclick={zoomIn}>＋</button>
      <button onclick={zoomOut}>－</button>
    </div>
  </Map>
  <Legend
    title="Refuse collected (tons)"
    mode="threshold"
    items={[
      { color: '#eef2f9', to: 999999, label: 'Under 1M' },
      { color: '#c2cfe6', from: 1000000, to: 1499999, label: '1M – 1.5M' },
      { color: '#8098cc', from: 1500000, to: 1999999, label: '1.5M – 2M' },
      { color: '#3366b3', from: 2000000, to: 2499999, label: '2M – 2.5M' },
      { color: '#0033a1', from: 2500000, label: 'Over 2.5M' },
    ]}
  />
  <div class="methodology">
    <h3>Methodology</h3>
    <p>
      Refuse tonnage data comes from the New York City Department of Sanitation's
      <a href="https://data.cityofnewyork.us/City-Government/DSNY-Monthly-Tonnage-Data/ebb7-mvp5">
        Monthly Tonnage dataset
      </a>, available on NYC Open Data. The data covers all five boroughs and is
      reported by community district each month.
    </p>
    <p>
      Totals shown on the map represent the cumulative refuse collected across all
      available months in the dataset. Community district boundaries come from the
      <a href="https://data.cityofnewyork.us/City-Government/Community-Districts/5crt-au7u">
        NYC Department of City Planning
      </a>.
    </p>
    <p>
      Only refuse (regular trash) is shown. The dataset also includes paper recycling,
      metal/glass/plastic recycling, and organics, which are not reflected in this map.
    </p>
  </div>
</div>

<style>
  .zoom-controls {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    z-index: 10;
  }

  .zoom-controls button {
    width: 2rem;
    height: 2rem;
    font-size: 1.2rem;
    line-height: 1;
    cursor: pointer;
    border: 1px solid #ccc;
    border-radius: 4px;
    background: white;
    box-shadow: 0 1px 3px rgba(0,0,0,0.2);
  }

  .zoom-controls button:hover {
    background: #f0f0f0;
  }

  .methodology {
    margin-top: 2rem;
    padding: 1rem;
    background: #f5f5f5;
    border-left: 4px solid #0033a1;
    font-size: 0.875rem;
  }

  .methodology h3 {
    margin-top: 0;
    font-size: 1rem;
  }

  .methodology p {
    margin-bottom: 0.5rem;
  }

  .methodology a {
    color: #0033a1;
  }
</style>