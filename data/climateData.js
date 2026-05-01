// SST anomaly projections (°C above 1880-1910 baseline)
// Source: Hector model constrained ensemble, KCL 7SSGN031
const SST_PROJECTIONS = {
  'SSP1-2.6': {
    mean: { 2025: 0.92, 2040: 1.05, 2060: 1.15, 2080: 1.20, 2100: 1.24 },
    upper: { 2025: 1.05, 2040: 1.20, 2060: 1.32, 2080: 1.39, 2100: 1.46 },
    lower: { 2025: 0.79, 2040: 0.90, 2060: 0.98, 2080: 1.01, 2100: 1.02 }
  },
  'SSP2-4.5': {
    mean: { 2025: 0.92, 2040: 1.15, 2060: 1.50, 2080: 1.78, 2100: 1.97 },
    upper: { 2025: 1.05, 2040: 1.38, 2060: 1.85, 2080: 2.21, 2100: 2.27 },
    lower: { 2025: 0.79, 2040: 0.92, 2060: 1.15, 2080: 1.35, 2100: 1.67 }
  },
  'SSP5-8.5': {
    mean: { 2025: 0.95, 2040: 1.30, 2060: 1.85, 2080: 2.50, 2100: 3.10 },
    upper: { 2025: 1.10, 2040: 1.55, 2060: 2.20, 2080: 3.00, 2100: 3.70 },
    lower: { 2025: 0.80, 2040: 1.05, 2060: 1.50, 2080: 2.00, 2100: 2.50 }
  }
};

// Sea level rise lookup (metres) — IPCC AR6 Table 9.9
// Maps SSP scenario → approximate SLR by 2100
const SEA_LEVEL_RISE = {
  'SSP1-2.6': { 2050: 0.18, 2100: 0.32 },
  'SSP2-4.5': { 2050: 0.23, 2100: 0.56 },
  'SSP5-8.5': { 2050: 0.30, 2100: 0.85 }
};

// Coastal population at risk (millions) — IPCC AR6 summary figures
const POPULATION_AT_RISK = {
  'SSP1-2.6': { 2050: 180, 2100: 230 },
  'SSP2-4.5': { 2050: 250, 2100: 410 },
  'SSP5-8.5': { 2050: 340, 2100: 630 }
};

// Pre-written regional insights for map popups
const REGION_INSIGHTS = {
  'Thames Estuary, UK': "Without the Thames Barrier upgrades, London's critical infrastructure faces severe inundation risks as sea levels rise.",
  'Rotterdam / Netherlands': "Despite world-class flood engineering, a high-emissions scenario pushes Dutch delta management to its absolute limits by 2100.",
  'Jakarta, Indonesia': "Already sinking due to groundwater extraction, Jakarta faces an existential threat as relative sea level rise accelerates rapidly.",
  'Bangladesh delta': "A highly vulnerable, densely populated region where even minor sea level rise displaces millions.",
  'Maldives': "As the lowest-lying nation on Earth, the Maldives faces an existential threat to its very survival.",
  'Miami / South Florida': "Porous limestone geology renders traditional sea walls ineffective, exposing millions to sunny day flooding.",
  'Nile Delta, Egypt': "Saltwater intrusion threatens to decimate the agricultural heartland supporting over 8 million people.",
  'Tuvalu, Pacific': "An iconic story of climate displacement as rising waters force existential decisions for this island nation.",

  // Extended regions
  'Lagos, Nigeria': "Africa's fastest-growing megacity is building into the ocean while the existing city sinks — a dangerous collision of rapid urbanisation and rising seas that threatens 15 million people.",
  'Tokyo Bay, Japan': "Dense reclaimed-land districts like Koto and Edogawa sit below high-tide level, relying entirely on ageing seawalls not designed for 21st-century sea level projections.",
  'São Paulo Coast, Brazil': "Brazil's largest port complex at Santos and the crowded beach cities of the Baixada Santista face amplified storm surges as Atlantic swells interact with a sea level rising faster than the global mean.",
  'New York City, USA': "Superstorm Sandy was a preview: billions in subway tunnel and waterfront infrastructure face repeated inundation as storm surge and baseline sea level both rise across a city of 8 million.",
  'Mumbai, India': "Built on reclaimed land barely above sea level, Mumbai's 20 million residents face compound flooding from rising seas, intensifying monsoons, and accelerating land subsidence.",
  'Shanghai, China': "The Yangtze River Delta is sinking under rapid urbanisation while sea levels rise, threatening trillions in infrastructure and placing 26 million people in the flood risk zone.",
  'Ho Chi Minh City, Vietnam': "Only 1–2 metres above sea level, Vietnam's economic hub faces catastrophic inundation under high-emissions pathways, with no viable managed retreat for 9 million residents.",
  'Bangkok, Thailand': "Bangkok is sinking at up to 3 cm per year due to groundwater extraction, making relative sea level rise far faster than global averages for its 10 million residents.",
  'Osaka, Japan': "Low-lying coastal wards in Osaka and Kobe were built on reclaimed fill and sit just metres above current high tide, with legacy seawalls designed for a lower-sea era.",
  'Alexandria, Egypt': "A 2-metre rise would inundate 30% of Alexandria, displacing over 1.5 million people and permanently erasing the coastal cultural heritage of one of the ancient world's great cities.",
  'New Orleans, USA': "Already below sea level in parts and still sinking, New Orleans demonstrates the enormous cost of managed retreat — and what happens when it is deferred for decades.",
  'Venice, Italy': "The MOSE barrier buys decades, but cannot hold back a sea level that ultimately exceeds its design limits, raising the existential question of when adaptation gives way to abandonment.",
  'Sydney, Australia': "Eastern suburbs beaches and the Parramatta River floodplain face amplified storm surges; Australia's largest city has begun a multi-billion-dollar coastal adaptation process.",
  'Cape Town, South Africa': "Coastal erosion is accelerating along the Cape Peninsula, threatening beachfront communities and critical port infrastructure on a shoreline with limited adaptive capacity.",
  'Buenos Aires, Argentina': "Low-lying areas along the Río de la Plata are highly vulnerable to the storm surges known locally as sudestadas, which will intensify on a rising baseline sea level.",
  'Manila, Philippines': "One of the world's most disaster-exposed cities, Manila faces compounding risks from typhoon storm surges, land subsidence, and a sea level rising faster than global averages.",
  'Karachi, Pakistan': "A rapidly growing city of 16 million with minimal formal flood infrastructure; its coastal mangroves — the only natural buffer — are being cleared for development.",
  'Kolkata, India': "Perched on the Bengal delta downstream from the Sundarbans, Kolkata faces a dual threat from rising seas and altered monsoon-driven river flooding affecting 5 million at-risk residents.",
  'Singapore': "Despite world-class urban planning, Singapore's low-lying reclaimed land and critical port infrastructure face long-term exposure as sea levels rise beyond current coastal defence design parameters.",
  'Hong Kong': "Extensive waterfront development on reclaimed land in Victoria Harbour and the New Territories sits at low elevations, making storm surge intensification a growing billion-dollar liability.",
  'Vancouver, Canada': "The Fraser River delta and low-lying Richmond sit near sea level, with climate projections suggesting 1-in-500-year flood events becoming far more frequent by 2100.",
  'Rio de Janeiro, Brazil': "Favela communities along low-lying coastal areas and the shores of Guanabara Bay face disproportionate exposure to flooding with almost no formal adaptive capacity.",
  'Dubai, UAE': "Vast swaths of Dubai's iconic Palm Jumeirah and coastal development sit barely above sea level, with limited natural defences and high replacement costs in a rapidly warming Gulf.",
  'Incheon, South Korea': "Incheon's Songdo smart city and major international airport were built on reclaimed Yellow Sea tidal flats, placing critical infrastructure directly in the path of rising seas.",
  'Los Angeles, USA': "Low-lying coastal communities from Long Beach to Venice Beach face erosion, beach loss, and storm surge amplification as decades of hard armoring accelerate shoreline destabilisation."
};

// Approximate HadSST.4 observed SST anomaly (°C relative to 1880-1910 baseline)
// 5-year rolling mean smoothed — matches the paper's pre-processing approach
const HADSST_HISTORICAL = {
  1880: -0.15, 1885: -0.13, 1890: -0.14, 1895: -0.09, 1900: -0.11,
  1905: -0.07, 1910: -0.05, 1915: 0.01, 1920: 0.03, 1925: 0.06,
  1930: 0.09, 1935: 0.11, 1940: 0.17, 1945: 0.17, 1950: 0.05,
  1955: 0.01, 1960: 0.04, 1965: -0.01, 1970: 0.01, 1975: 0.04,
  1980: 0.14, 1985: 0.19, 1990: 0.26, 1995: 0.33, 2000: 0.39,
  2005: 0.46, 2010: 0.52, 2015: 0.68, 2020: 0.85
};
// Total warming 1880→2020 ≈ 0.88°C; ±20% filter band = ±0.176°C

// Global coastal vulnerability points for heatmap overlay
// [lng, lat, weight] — weight 0-1 represents relative coastal SLR vulnerability
const COASTAL_RISK_POINTS = (function () {
  const pts = [
    // Critical (0.85–1.0) — existential or extreme density + near-zero elevation
    [90.5, 22.5, 1.0], [73.5, 4.0, 1.0], [179.1, -8.5, 1.0], [173.0, 1.5, 0.95],
    [107.0, -6.2, 0.95], [89.0, 21.5, 0.95], [-80.2, 25.8, 0.90],
    [106.0, 10.0, 0.90], [31.0, 31.0, 0.90], [171.0, 7.0, 0.88],
    [-162.0, 0.0, 0.85], [90.4, 23.7, 0.88],
    // High (0.65–0.85) — major deltas, low-lying megacities, archipelagos
    [96.5, 15.8, 0.85], [106.4, 20.5, 0.80], [121.5, 31.2, 0.80],
    [113.5, 22.5, 0.80], [5.5, 5.0, 0.80], [-90.0, 29.5, 0.80],
    [-65.0, 17.0, 0.75], [4.5, 51.9, 0.75], [0.5, 51.5, 0.70],
    [80.3, 13.1, 0.75], [72.8, 19.0, 0.75], [178.0, -18.0, 0.85],
    [-149.0, -17.5, 0.80], [166.0, -22.0, 0.70],
    // Medium-high (0.50–0.65) — dense coastal cities, enclosed seas
    [120.9, 14.6, 0.65], [100.5, 13.8, 0.65], [106.7, 10.8, 0.65],
    [67.0, 24.9, 0.65], [88.4, 22.6, 0.65], [29.9, 31.2, 0.65],
    [-74.0, 40.7, 0.65], [-95.3, 29.5, 0.65], [12.3, 45.4, 0.70],
    [114.2, 22.3, 0.65], [103.8, 1.3, 0.65], [79.8, 6.9, 0.60],
    [39.3, -6.8, 0.60], [0.0, 5.6, 0.60], [-43.2, -22.9, 0.60],
    [-58.4, -34.6, 0.55], [121.5, 25.0, 0.60], [135.5, 34.7, 0.60],
    [139.7, 35.7, 0.60], [55.3, 25.2, 0.55], [50.6, 26.2, 0.55],
    [126.9, 37.5, 0.50], [-76.0, 36.9, 0.50], [-71.0, 42.4, 0.50],
    // Medium (0.35–0.50) — developed coasts, lower population density
    [150.0, -34.0, 0.55], [115.9, -32.0, 0.50], [10.0, 53.5, 0.50],
    [12.6, 55.7, 0.45], [-9.1, 38.7, 0.45], [2.2, 41.4, 0.45],
    [23.7, 38.0, 0.45], [29.0, 41.0, 0.45], [32.6, -25.9, 0.45],
    [18.4, -33.9, 0.40], [-7.6, 33.6, 0.40], [-123.1, 49.3, 0.40],
    [-122.4, 37.8, 0.40], [-118.2, 34.1, 0.40], [-122.3, 47.6, 0.40],
  ];
  return {
    type: 'FeatureCollection',
    features: pts.map(([lng, lat, weight]) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [lng, lat] },
      properties: { weight }
    }))
  };
})();

// Helper function to linearly interpolate values based on year
function interpolateValue(dataObj, year) {
  const years = Object.keys(dataObj).map(Number).sort((a, b) => a - b);

  // Exact match
  if (dataObj[year] !== undefined) return dataObj[year];

  // Extrapolation (shouldn't happen with our 2025-2100 slider, but good practice)
  if (year <= years[0]) return dataObj[years[0]];
  if (year >= years[years.length - 1]) return dataObj[years[years.length - 1]];

  // Interpolation
  for (let i = 0; i < years.length - 1; i++) {
    const y1 = years[i];
    const y2 = years[i + 1];
    if (year > y1 && year < y2) {
      const v1 = dataObj[y1];
      const v2 = dataObj[y2];
      const fraction = (year - y1) / (y2 - y1);
      return v1 + fraction * (v2 - v1);
    }
  }
  return 0;
}

// Coordinate lookup for fly-to functionality
const REGION_COORDS = {
  'Thames Estuary, UK': [0.1, 51.5],
  'Rotterdam / Netherlands': [4.47, 51.92],
  'Jakarta, Indonesia': [106.84, -6.20],
  'Bangladesh delta': [90.35, 22.35],
  'Maldives': [73.5, 4.17],
  'Miami / South Florida': [-80.19, 25.76],
  'Nile Delta, Egypt': [31.0, 31.0],
  'Tuvalu, Pacific': [179.19, -8.51],
  'Lagos, Nigeria': [3.37, 6.45],
  'Tokyo Bay, Japan': [139.76, 35.68],
  'São Paulo Coast, Brazil': [-46.33, -23.96],
  'New York City, USA': [-74.00, 40.71],
  'Mumbai, India': [72.87, 19.07],
  'Shanghai, China': [121.47, 31.23],
  'Ho Chi Minh City, Vietnam': [106.66, 10.76],
  'Bangkok, Thailand': [100.50, 13.75],
  'Osaka, Japan': [135.50, 34.69],
  'Alexandria, Egypt': [29.91, 31.20],
  'New Orleans, USA': [-90.07, 29.95],
  'Venice, Italy': [12.33, 45.43],
  'Sydney, Australia': [151.20, -33.86],
  'Cape Town, South Africa': [18.42, -33.92],
  'Buenos Aires, Argentina': [-58.38, -34.60],
  'Manila, Philippines': [120.98, 14.59],
  'Karachi, Pakistan': [67.00, 24.86],
  'Kolkata, India': [88.36, 22.57],
  'Singapore': [103.81, 1.35],
  'Hong Kong': [114.16, 22.31],
  'Vancouver, Canada': [-123.12, 49.28],
  'Rio de Janeiro, Brazil': [-43.17, -22.90],
  'Dubai, UAE': [55.27, 25.20],
  'Incheon, South Korea': [126.70, 37.45],
  'Los Angeles, USA': [-118.24, 34.05]
};
