# Choropleth Map — Project Overview

This repository contains a Choropleth Map implementation built as part of the FreeCodeCamp Data Visualization certification (project #4). The visualization is implemented with React and D3 and focuses on rendering county-level educational attainment across the United States.

## What I implemented (JSX / D3)

- The main component is `src/components/ChoroplethMap.jsx`.
- I integrated D3 inside a React functional component using the `useEffect` hook and an SVG element referenced with `useRef`.
- Data fetching:
	- Education data is loaded from FreeCodeCamp's JSON: `for_user_education.json`.
	- Geographic/topology data is loaded from `counties.json` and converted to GeoJSON features using `topojson-client`'s `feature` helper.
- Map rendering:
	- Used `d3.geoPath()` to generate SVG path `d` attributes for counties and state borders.
	- Counties are drawn as `<path>` elements with a `class` of `county` and filled by a D3 color scale.
	- State borders are drawn on top as stroked paths with `fill: none`.

## D3-specific details

- Color scale: a quantize/threshold scale based on the percentage of residents with a bachelor's degree or higher. I used `d3.schemeGreens[9]` to generate the color buckets.
- Legend:
	- I build a discrete legend by creating colored rectangles for each scale bucket and draw an axis below the legend using `d3.axisBottom` mapped to a linear scale.
	- Positioning the legend correctly inside the SVG required calculating the transform so the axis stays visible within the SVG viewport.
- Tooltip: a small HTML tooltip (`#tooltip`) is updated on mouseover/mouseout to show the county name, state, and percentage value.

## React integration notes

- I kept D3 responsible for calculations and DOM drawing inside the SVG while React manages the component lifecycle. All D3 operations happen inside `useEffect` so they run after the component mounts.
- The SVG is a plain DOM element (not controlled by React state); this reduces re-renders and keeps D3's direct DOM manipulations straightforward.

## What I experimented with / learned

- Integrating D3 with React using `useRef` and `useEffect`.
- Working with TopoJSON and converting it to GeoJSON features with `topojson-client`.
- Using `d3.geoPath()` to render complex geographic shapes and control rendering order (counties first, state borders later).
- Building legend components with discrete color buckets and a corresponding axis.

## Project context

- This is the fourth project in the FreeCodeCamp Data Visualization certification.
- The goal was to practice mapping and geographic visualizations, and to demonstrate knowledge of D3 scales, axes, geoPath, and integrating D3 into a React app.

## Files of interest

- `src/components/ChoroplethMap.jsx` — main visualization component (data fetching, map drawing, legend, tooltip).
- `src/components/ChoroplethMap.css` — minimal styles for the tooltip and page layout.
- `index.html`, `src/main.jsx` — project entry points used by Vite.

## Demo

[https://danfrunza.me/FreeCodeCamp-DataVisualization-ChoroplethMap/](https://danfrunza.me/FreeCodeCamp-DataVisualization-ChoroplethMap/)

----


