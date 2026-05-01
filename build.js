const fs = require('fs');

const token = process.env.MAPBOX_TOKEN;
if (!token) {
  console.error('ERROR: MAPBOX_TOKEN environment variable is not set.');
  process.exit(1);
}

let html = fs.readFileSync('index.html', 'utf8');
html = html.replace('%%MAPBOX_TOKEN%%', token);
fs.writeFileSync('index.html', html);

console.log('Build complete: Mapbox token injected into index.html');
