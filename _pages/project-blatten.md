---
layout: single
title: "Mapping landscape change after the Blatten glacier collapse"
description: "Mapping the 2025 Blatten glacier collapse in Switzerland with Sentinel-2 and Google Earth Engine, by Tommi Haberstock."
permalink: /projects/blatten/
locale: en
portfolio_route: projects
author_profile: true
classes: project-detail
---

On 28 May 2025, the Birch Glacier collapsed above Blatten, Switzerland. Rock, ice and debris blocked the Lonza River, forming a lake behind the debris dam. I used Google Earth Engine and Sentinel-2 imagery to compare the landscape before and after the collapse and track changes in surface water over time.

[Open the analysis in Google Earth Engine Code Editor](https://code.earthengine.google.com/70189abe50cbc179ea910289f541e48b)

## Interactive Blatten map

Use the date slider to explore satellite images and compare how the landscape and surface water changed after the collapse.

<div class="portfolio-map-gate" data-map-src="https://bigearthdata-518316.projects.earthengine.app/view/blatten" data-map-title="Interactive satellite map of landscape change at Blatten" data-map-kind="blatten">
  <div class="portfolio-map-notice">
    <strong>Google Earth Engine interactive map</strong>
    <p>If you have not allowed external maps in Privacy settings, this map remains inactive until you activate it. By loading it, you consent to connections to the map provider and its services, including transmission of your IP address and possible use of cookies or similar storage. Data may be processed outside the EU. You can deactivate the map at any time. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Provider information</a> · <a href="/privacy/">Privacy notice</a>.</p>
    <button class="btn btn--primary portfolio-map-load" type="button" aria-expanded="false">Agree and load map</button>
    <button class="btn portfolio-map-unload" type="button" hidden>Deactivate map</button>
  </div>
  <div class="portfolio-map-frame"></div>
</div>

<a href="https://bigearthdata-518316.projects.earthengine.app/view/blatten" target="_blank" rel="noopener noreferrer">Open the interactive map in Earth Engine Apps</a>

## Comparing the landscape before and after

I built a swipe map with true-colour Sentinel-2 images from 18 and 30 May 2025. It shows where debris covered the valley floor, where vegetation was lost and where water accumulated behind the blockage. A second view uses a date slider to explore imagery from May 2025 to December 2026 and switch between natural colour, colour infrared, shortwave infrared, NDVI, NDWI and the Bare Soil Index.

## Tracking surface water

I mapped the initial lake extent from the 30 May image and added a 100 m buffer to capture possible expansion. I used an NDWI threshold of 0.1 to identify surface water and masked clouds, snow and detected shadows using the Sentinel-2 Scene Classification Layer. Only observations with at least 90% valid pixel coverage in the analysis area were included in the chart.

## Interpreting the results

The imagery shows the formation of the lake, and the time series tracks changes in detected surface water after the collapse. Mountain shadows and turbid water can affect detection. The analysis area also includes part of the Lonza River, so the chart represents detected water across the study area.

[← Back to projects]({{ '/projects/' | relative_url }})
