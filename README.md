# GEOSTRAIN 2.0 — Spatial Structural Systems
Open index.html using a static HTTP server (python -m http.server 8000) or deploy the files to GitHub Pages. Structural solver and benchmark work offline; geospatial/IFC page uses pinned CDN dependencies and WebAssembly. No files are uploaded by application code. External libraries are not bundled.

## Scope
GeoTIFF first band as elevation, axis-aligned rasters only; ESRI ASCII DEM; native uncompressed LAS XYZ; LAZ via loaders.gl 4.3.3 (legacy LAS version limits may apply). Survey display/export decimates to about 200k points; no terrain triangulation. CRS horizontal transformations using proj4; WGS84 UTM definitions generated, other CRS may need custom PROJ definition; no automatic LAS CRS discovery or vertical datum correction. IFC geometry via web-ifc 0.0.68; raw explicit structural curve-member records exported for review, not solver-ready extraction. Legacy viewer remains synthetic. No automatic spatial-to-analysis coupling.

## Verification
node verify.js runs six axial refinement checks against closed form. benchmark_opensees.py requires OpenSeesPy, produces reference.csv for verification.html. External solver was not installed/run in this environment. Browser CDN/WASM integration not runtime tested. Not certified engineering software.
