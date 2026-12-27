---
layout: single
title: "Land cover and land use change analysis in Hebron Governorate"
description: "Tommi Haberstock's collaborative remote sensing analysis of vegetation and built-up change in Hebron Governorate using satellite imagery and aerial orthophotos."
permalink: /projects/hebron/
locale: en
portfolio_route: projects
author_profile: true
classes: hebron-project project-detail
---

This GeoHumanitarian Action project uses satellite imagery and aerial orthophotos to study vegetation and built-up change in Hebron Governorate, West Bank. The regional analysis covers the Hebron study area at 10 m resolution. A separate case study examines individual buildings in Khirbet al-Fakheit, Masafer Yatta.

## Interactive story map

Our group’s story map, *A changing landscape in Hebron*, brings together the project’s analyses and reference context. Explore the study areas on a 3D map and scroll through chapters on settlement growth, vegetation and building change, radar observations, night lights and population.

<div class="portfolio-map-gate" data-map-src="https://tommihab.github.io/Hebron-StoryMap/#overview" data-map-title="A changing landscape in Hebron — interactive group story map" data-map-kind="story">
  <div class="portfolio-map-notice">
    <strong>Hebron StoryMap (separate project) interactive map</strong>
    <p>If you have not allowed external maps in Privacy settings, this map remains inactive until you activate it. By loading it, you consent to connections to the map provider and its services, including transmission of your IP address and possible use of cookies or similar storage. Data may be processed outside the EU. You can deactivate the map at any time. <a href="https://tommihab.github.io/Hebron-StoryMap/#overview" target="_blank" rel="noopener noreferrer">Separate project</a> · <a href="/privacy/">Privacy notice</a>.</p>
    <button class="btn btn--primary portfolio-map-load" type="button" aria-expanded="false">Agree and load map</button>
    <button class="btn portfolio-map-unload" type="button" hidden>Deactivate map</button>
  </div>
  <div class="portfolio-map-frame"></div>
</div>

[Open the full story map](https://tommihab.github.io/Hebron-StoryMap/#overview)

## Interactive land-cover change map

Explore the regional analysis in ArcGIS Experience Builder.

<div class="portfolio-map-gate" data-map-src="https://experience.arcgis.com/experience/b3d5ab018e5e46ba85facca4bc0b9f58" data-map-title="Interactive ArcGIS map of land-cover change in Hebron" data-map-kind="hebron">
  <div class="portfolio-map-notice">
    <strong>Esri ArcGIS interactive map</strong>
    <p>If you have not allowed external maps in Privacy settings, this map remains inactive until you activate it. By loading it, you consent to connections to the map provider and its services, including transmission of your IP address and possible use of cookies or similar storage. Data may be processed outside the EU. You can deactivate the map at any time. <a href="https://www.esri.com/en-us/privacy/privacy-statements/privacy-statement" target="_blank" rel="noopener noreferrer">Provider information</a> · <a href="/privacy/">Privacy notice</a>.</p>
    <button class="btn btn--primary portfolio-map-load" type="button" aria-expanded="false">Agree and load map</button>
    <button class="btn portfolio-map-unload" type="button" hidden>Deactivate map</button>
  </div>
  <div class="portfolio-map-frame"></div>
</div>

[Open the map in ArcGIS](https://experience.arcgis.com/experience/b3d5ab018e5e46ba85facca4bc0b9f58) · [View the static regional map](https://github.com/tommihab/Hebron-Analysis-Earth-Observation/blob/cddb439bc68c6d3392ce99f4d3e9834a57976661/results/hebron_landcover_change/maps/Hebron_LandCover_Change_2026.png)

## Regional change in Hebron

The analysis compares June–September 2026 with a baseline built from the same months in 2020–2022. In Google Earth Engine, the vegetation workflow combined cloud-masked Sentinel-2 imagery, the Modified Soil-Adjusted Vegetation Index (MSAVI2) and a vegetation mask from ESA WorldCover 2020. A separate workflow used changes in Google Dynamic World's built-up probability to flag potential expansion and reduction.

| Mapped change | Area | Share of the baseline category |
| --- | ---: | ---: |
| Potential vegetation loss | 457.23 ha | 4.96% of baseline vegetation |
| Potential built-up expansion | 418.91 ha | 2.71% of baseline built-up area |
| Potential built-up reduction | 7.47 ha | 0.05% of baseline built-up area |

### Interpreting the regional map

Vegetation decline appears in scattered patches and may reflect changes in cover, rainfall or crop management. Built-up expansion is clustered, particularly in the north and centre, and covers about 56 times the area of mapped reduction. Bare ground and mixed 10 m pixels can affect these estimates.

The layers overlap across 11.89 ha, or 2.60% of mapped vegetation loss. These patches warrant closer checks with imagery from matching dates before interpreting them as land conversion.

## Building change in Khirbet al-Fakheit, 2021–2023

The local case study used GeoMOLG orthophotos from 2021, 2022 and 2023 for a 1 × 1 km area. The imagery was resampled to 30 cm, and the pretrained HOTOSM DINOv3 Buildings Small model produced annual building masks. Comparing the masks pixel by pixel identified stable building coverage and potential gains and losses.

<figure style="max-width: 46rem;">
  <a href="{{ '/assets/images/Full_tile_Building_change_detection_21_23.png' | relative_url }}"><img src="{{ '/assets/images/Full_tile_Building_change_detection_21_23.png' | relative_url }}" alt="2023 orthophoto of the full Khirbet al-Fakheit study tile with stable building coverage in blue, potential gains in green and potential losses in red." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>Potential building change in Khirbet al-Fakheit, Masafer Yatta, from 2021 to 2023. The full study tile shows stable, gained and lost building coverage on the 2023 GeoMOLG orthophoto.</figcaption>
</figure>

<figure>
  <a href="{{ '/assets/images/Zoom_image_Building_change_detection_21_23.png' | relative_url }}"><img src="{{ '/assets/images/Zoom_image_Building_change_detection_21_23.png' | relative_url }}" alt="Three panels show the 2021 orthophoto, the 2023 orthophoto and the detected building changes for a zoomed area in Masafer Yatta." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>Close-up of Khirbet al-Fakheit, Masafer Yatta. The 2021 and 2023 GeoMOLG orthophotos are shown alongside the building-change mask for the same area.</figcaption>
</figure>

### Interpreting the building changes

Detected building area rose from **3,268.8 m² in 2021** to **3,542.5 m² in 2022**, then fell to **3,021.9 m² in 2023**. The 2021–2023 comparison shows **1,083.4 m² of potential gain** and **1,330.3 m² of potential loss**, giving a **net decrease of 246.9 m² (7.6%)**.

Red and green strips along the same roof may result from small alignment shifts. Changes covering entire roofs are stronger candidates for visual review. Shadows and roof materials also affect segmentation, so independent validation is still needed.

## Project repository

The repository contains the Earth Engine scripts, notebooks, GIS project files, figures and result tables. [View the Hebron Earth Observation project on GitHub](https://github.com/tommihab/Hebron-Analysis-Earth-Observation).

[← Back to projects]({{ '/projects/' | relative_url }})
