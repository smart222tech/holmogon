const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const manifestPath = path.join(root, 'characters/32-pixel-human-sprites/atlas-map.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

function pngDimensions(file) {
  const fullPath = path.join(root, 'characters/32-pixel-human-sprites', file);
  const data = fs.readFileSync(fullPath);
  if (data.length < 24 || data.toString('hex', 0, 8) !== '89504e470d0a1a0a') {
    throw new Error(`Invalid or missing PNG: ${file}`);
  }
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}

for (const [name, asset] of Object.entries(manifest.assets)) {
  const actual = pngDimensions(asset.file);
  if (actual.width !== asset.width || actual.height !== asset.height) {
    throw new Error(`${name}: expected ${asset.width}x${asset.height}, got ${actual.width}x${actual.height}`);
  }
  if (asset.columns && (asset.columns * (asset.frameWidth || asset.cellWidth) !== asset.width ||
      asset.rows * (asset.frameHeight || asset.cellHeight) !== asset.height)) {
    throw new Error(`${name}: grid dimensions do not cover the image exactly`);
  }
  console.log(`Validated ${name}: ${actual.width}x${actual.height}, ${asset.columns ? `${asset.columns}x${asset.rows} grid` : 'no verified grid'}`);
}

console.log('Character atlas validation passed.');
