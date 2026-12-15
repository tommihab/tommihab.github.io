---
layout: single
title: "Land cover and land use change analysis in Hebron Governorate"
permalink: /projects/hebron/
locale: en
portfolio_route: projects
author_profile: true
classes: hebron-project project-detail
---

This GeoHumanitarian Action project uses satellite imagery and aerial orthophotos to study vegetation and built-up change in Hebron Governorate, West Bank. The regional analysis covers the Hebron study area at 10 m resolution. A separate case study examines individual buildings in Khirbet al-Fakheit, Masafer Yatta.

## Interactive story map

Our group’s story map, *A changing landscape in Hebron*, brings together the project’s analyses and reference context. Explore the study areas on a 3D map and scroll through chapters on settlement growth, vegetation and building change, radar observations, night lights and population.

<iframe
  class="hebron-interactive-map hebron-story-map"
  src="https://tommihab.github.io/Hebron-StoryMap/#overview"
  title="A changing landscape in Hebron — interactive group story map"
  width="1200"
  height="800"
  loading="lazy"
  allowfullscreen>
</iframe>

[Open the story map in a full browser tab](https://tommihab.github.io/Hebron-StoryMap/#overview){:target="_blank" rel="noopener"}

## Interactive land-cover change map

Explore the regional analysis in ArcGIS Experience Builder.

<iframe
  class="hebron-interactive-map"
  src="https://experience.arcgis.com/experience/b3d5ab018e5e46ba85facca4bc0b9f58"
  title="Interactive ArcGIS map of land-cover change in Hebron"
  width="960"
  height="640"
  loading="lazy"
  allowfullscreen>
</iframe>

[Open the map in ArcGIS](https://experience.arcgis.com/experience/b3d5ab018e5e46ba85facca4bc0b9f58) · [View the static regional map](https://github.com/tommihab/Hebron-Analysis-Earth-Observation/blob/cddb439bc68c6d3392ce99f4d3e9834a57976661/results/hebron_landcover_change/maps/Hebron_LandCover_Change_2026.png)

## Regional change in Hebron

The analysis compares June–September 2026 with a baseline built from the same months in 2020–2022. In Google Earth Engine, the vegetation workflow combined cloud-masked Sentinel-2 imagery, the Modified Soil-Adjusted Vegetation Index (MSAVI2) and a vegetation mask from ESA WorldCover 2020. A separate workflow used changes in Google Dynamic World's built-up probability to flag potential expansion and reduction.

| Mapped change | Area | Share of the baseline category |
| --- | ---: | ---: |
| Potential vegetation loss | 457.23 ha | 4.96% of baseline vegetation |
| Potential built-up expansion | 418.91 ha | 2.71% of baseline built-up area |
| Potential built-up reduction | 7.47 ha | 0.05% of baseline built-up area |

### Interpreting the regional map

Potential vegetation loss appears in scattered patches across the study area. The vegetation index measures changes in the dry-season signal, which can reflect shifts in vegetation cover, differences in rainfall or crop management. The comparison with a three-year baseline shows where conditions in 2026 differed from the baseline average. Pinpointing when those changes began would require observations from the intervening years.

Potential built-up expansion appears in clusters, including in the northern and central parts of the study area, and covers about 56 times as much area as potential reduction. These areas reflect shifts in Dynamic World's estimated built-up probability. Bright bare ground and 10 m pixels that combine roofs, roads and soil can affect the result, especially around the edges of developed areas.

The two layers overlap across 11.89 ha, equivalent to 2.60% of the mapped vegetation loss and 2.84% of the mapped built-up expansion. Most of the mapped vegetation decline falls outside the expansion layer. The overlapping patches are useful places to check imagery from matching dates before drawing conclusions about land conversion.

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

The area classified as buildings increased from **3,268.8 m² in 2021** to **3,542.5 m² in 2022**, then fell to **3,021.9 m² in 2023**. Comparing the 2021 and 2023 images directly, the model detected **1,083.4 m² of potential gain** and **1,330.3 m² of potential loss**. The resulting **net decrease of 246.9 m²** is about 7.6% of the 2021 estimate. About 1,938.5 m² was classified as building area in both images.

The modest net decrease combines over 2,400 m² of pixels that changed classification in one direction or the other. The close-up helps interpret those pixels. For example, red and green strips on opposite edges of the same roof can result from small shifts in image alignment or in the outline drawn by the model. A change covering an entire roof is a clearer candidate for visual review. Shadows and roof materials can also affect segmentation, and the estimates have yet to be checked against independent building footprints.

The regional and local results describe different places, periods and types of change. The regional map identifies shifts in the vegetation signal and built-up probability between a multi-year baseline and 2026. The orthophoto comparison looks at individual buildings in one small area between 2021 and 2023.

## Project repository

The repository contains the Earth Engine scripts, notebooks, GIS project files, figures and result tables. [View the Hebron Earth Observation project on GitHub](https://github.com/tommihab/Hebron-Analysis-Earth-Observation).

[← Back to projects]({{ '/projects/' | relative_url }})
