---
layout: single
title: "Land cover and land use change analysis in Hebron Governorate"
permalink: /projects/hebron/
locale: en
portfolio_route: projects
author_profile: true
---

This GeoHumanitarian Action project uses satellite imagery and aerial orthophotos to study vegetation and built-up change in Hebron Governorate, West Bank. The regional analysis covers the Hebron study area at 10 m resolution. A separate case study examines individual buildings in Khirbet al-Fakheit, Masafer Yatta.

**Project team:** Ashley Zhang, Rocío López, Axcel Ishimwe and Tommi Haberstock.

## Interactive land-cover change map

Explore the regional analysis in ArcGIS Experience Builder.

<iframe
  src="https://experience.arcgis.com/experience/b3d5ab018e5e46ba85facca4bc0b9f58"
  title="Interactive ArcGIS map of land-cover change in Hebron"
  width="960"
  height="640"
  loading="lazy"
  allowfullscreen
  style="display: block; width: 100%; height: clamp(26rem, 72vh, 46rem); border: 1px solid #dfe4e5; border-radius: 0.4rem;">
</iframe>

[Open the map in ArcGIS](https://experience.arcgis.com/experience/b3d5ab018e5e46ba85facca4bc0b9f58) · [View the static regional map](https://github.com/tommihab/Hebron-Analysis-Earth-Observation/blob/cddb439bc68c6d3392ce99f4d3e9834a57976661/results/hebron_landcover_change/maps/Hebron_LandCover_Change_2026.png)

## Regional change in Hebron

The analysis compares June–September 2026 with a baseline built from the same months in 2020–2022. In Google Earth Engine, the vegetation workflow combined cloud-masked Sentinel-2 imagery, the Modified Soil-Adjusted Vegetation Index (MSAVI2) and a vegetation mask from ESA WorldCover 2020. A separate workflow used changes in Google Dynamic World's built-up probability to flag potential expansion and reduction.

| Mapped change | Area | Share of the baseline category |
| --- | ---: | ---: |
| Potential vegetation loss | 457.23 ha | 4.96% of baseline vegetation |
| Potential built-up expansion | 418.91 ha | 2.71% of baseline built-up area |
| Potential built-up reduction | 7.47 ha | 0.05% of baseline built-up area |

The vegetation loss and built-up expansion layers overlap across 11.89 ha, or 2.60% of the mapped vegetation loss. The overlap identifies places for follow-up with higher-resolution imagery. The two regional layers flag candidates for review. Moisture stress, mixed pixels and misclassification can affect the mapped changes.

## Building change in Khirbet al-Fakheit, 2021–2023

The local case study used GeoMOLG orthophotos from 2021, 2022 and 2023 for a 1 × 1 km area. The imagery was resampled to 30 cm, and the pretrained HOTOSM DINOv3 Buildings Small model produced annual building masks. Comparing the masks pixel by pixel identified stable building coverage and potential gains and losses.

Between 2021 and 2023, the model detected **1,083.4 m² of potential gain** and **1,330.3 m² of potential loss**, giving a **net decrease of 246.9 m²** in predicted building coverage. Differences in image alignment, shadows and segmentation can contribute to those totals. The results have yet to be verified against independent building footprints.

<figure style="max-width: 46rem;">
  <a href="https://raw.githubusercontent.com/tommihab/Hebron-Analysis-Earth-Observation/cddb439bc68c6d3392ce99f4d3e9834a57976661/results/khirbet_orthophoto/Graphics/Full_tile_Building_change_detection_21_23.png"><img src="https://raw.githubusercontent.com/tommihab/Hebron-Analysis-Earth-Observation/cddb439bc68c6d3392ce99f4d3e9834a57976661/results/khirbet_orthophoto/Graphics/Full_tile_Building_change_detection_21_23.png" alt="2023 orthophoto of the full Khirbet al-Fakheit study tile with stable building coverage in blue, potential gains in green and potential losses in red." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>Potential building change from 2021 to 2023 across the full study tile. GeoMOLG orthophoto and model outputs.</figcaption>
</figure>

<figure>
  <a href="https://raw.githubusercontent.com/tommihab/Hebron-Analysis-Earth-Observation/cddb439bc68c6d3392ce99f4d3e9834a57976661/results/khirbet_orthophoto/Graphics/Zoom_image_Building_change_detection_21_23.png"><img src="https://raw.githubusercontent.com/tommihab/Hebron-Analysis-Earth-Observation/cddb439bc68c6d3392ce99f4d3e9834a57976661/results/khirbet_orthophoto/Graphics/Zoom_image_Building_change_detection_21_23.png" alt="Three panels show the 2021 orthophoto, the 2023 orthophoto and the detected building changes for a zoomed area in Masafer Yatta." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>Detail in Masafer Yatta. The original orthophotos are shown beside the segmentation comparison so that individual detections can be inspected visually.</figcaption>
</figure>

## Project repository

The repository contains the Earth Engine scripts, notebooks, GIS project files, figures and result tables. [View the Hebron Earth Observation project on GitHub](https://github.com/tommihab/Hebron-Analysis-Earth-Observation).

[← Back to projects]({{ '/projects/' | relative_url }})
