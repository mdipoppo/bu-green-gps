// --- BU Bounding Box ---
var bbox = ee.Geometry.Rectangle([
  -71.1257,  // west
  42.3402,   // south
  -71.0889,  // east
  42.3546    // north
]);

// --- Sentinel-2 Harmonized (10m resolution) ---
var s2 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(bbox)
  .filterDate('2024-06-01', '2024-09-01')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 10))
  .median();

// --- NDVI ---
var ndvi = s2.normalizedDifference(['B8', 'B4']).rename('NDVI');
var ndvi_clipped = ndvi.clip(bbox);

// --- Display ---
Map.centerObject(bbox, 15);
Map.addLayer(ndvi_clipped, {min: 0, max: 1, palette: ['white','yellow','green']}, 'NDVI');

// --- Export at 10m resolution ---
Export.image.toDrive({
  image: ndvi_clipped,
  description: 'BU_NDVI_10m',
  scale: 10,            // << highest possible resolution
  region: bbox,
  fileFormat: 'GeoTIFF',
  maxPixels: 1e13
});
