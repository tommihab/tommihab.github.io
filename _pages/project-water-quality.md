---
layout: single
title: "Satellite-based water quality assessment of the Euphrates and its reservoirs (2010–2026)"
description: "GeoHumanitarian Action group project analysing satellite-derived water quality along the Syrian Euphrates, Lake Assad and Atatürk Reservoir."
permalink: /projects/water-quality/
locale: en
portfolio_route: projects
author_profile: true
classes: project-detail water-quality-project
---

## Overview

The Euphrates is an important source of drinking and irrigation water in Syria, but field-based water quality monitoring is limited. In this group project for the GeoHumanitarian Action hackathon (December 2026), we used Earth observation data to investigate water quality along the Syrian Euphrates and compare Lake Assad in Syria with Atatürk Reservoir in Türkiye. We also explored where high satellite-derived turbidity coincides with populations living near the river.

{% include portfolio/optional-project-figure.html image="/assets/images/water-quality-study-area.png" alt="Lake Assad and Atatürk Reservoir, with reservoir boundaries in blue and 600 metre inner buffers in orange." caption="Study area: Lake Assad (Syria) and Atatürk Reservoir (Türkiye). Reservoir boundaries and 600 m inward buffers used for the reservoir analysis." %}

<figure style="max-width: 440px; margin: 1.5rem auto; text-align: center;">
  <button type="button" class="btn" aria-controls="reservoir-timelapse" onclick="var img=document.getElementById('reservoir-timelapse'); if(img.hidden){img.src=img.dataset.src; img.hidden=false; this.textContent='Stop timelapse';}else{img.hidden=true; img.removeAttribute('src'); this.textContent='Play timelapse';}">Play timelapse</button>
  <img id="reservoir-timelapse" hidden data-src="{{ '/assets/images/Timelapse%201%20-%20Reservoir%20in%20Turkey.gif' | relative_url }}" alt="Satellite timelapse showing the development of Atatürk Reservoir from 1984 onwards" style="width:100%; height:auto; margin: .75rem auto;" />
  <figcaption>Development of Atatürk Reservoir, Türkiye, from 1984 onwards. Source: Google Earth Engine Timelapse, group project. Click to play (approximately 15 MB).</figcaption>
</figure>

## Data and methods

Our team combined several complementary approaches rather than treating all water quality indicators as directly comparable.

| Analysis | Data and period |
| --- | --- |
| River profiles, time series and population proximity | Sentinel-2 L2A, Landsat 8/9, HydroSHEDS and GHSL population data; 2013–2026 |
| Reservoir-wide water quality | Copernicus Lake Water Quality (MERIS/OLCI), 300 m; August 2010–2026 |
| Reservoir inflow zones | Landsat 8/9; July–September 2013–2026 |
| Reservoir spectral indices | Landsat yearly composites; 2010–2026 |

My main contribution was the reservoir-wide comparison using the Copernicus Data Space Ecosystem, Sentinel Hub and Python. I used Plymouth Marine Laboratory reservoir boundaries and applied a 600 m inward buffer to reduce shoreline mixing. For each year, the workflow retrieved three August composites (1–10, 11–20 and 21–31 August). Invalid or unobserved pixels were removed, and composites were accepted only when at least 30% of the buffered reservoir and at least 30 pixels remained valid. For each indicator, spatial medians were calculated and averaged across dates accepted for both reservoirs, requiring at least two shared composites per year.

We compared the Trophic State Index (TSI), legacy-compatible turbidity and the Normalized Difference Chlorophyll Index (NDCI). The turbidity series used a product-specific conversion for the newer product (v2 total suspended matter × 1.17) to approximate the earlier turbidity product. Native chlorophyll-a was compared only for 2025–2026 within v2, with a relative uncertainty filter of 100% or less. Missing August observations during the 2012–2015 sensor archive gap were not interpolated.

## Results: reservoir water quality

{% include portfolio/optional-project-figure.html image="/assets/images/yearly_August_comparison.jpg" alt="August time series of trophic state index, turbidity and NDCI in Lake Assad and Atatürk Reservoir from 2010 to 2026, with a shaded archive gap." caption="Comparison of August reservoir-wide indicators for 2010–2026. The shaded period marks the gap in the satellite archive." %}

- Lake Assad had the higher TSI in all 13 years with August data, whereas Atatürk had higher reservoir-wide turbidity in 11 of those years.
- NDCI did not agree with the TSI comparison. Negative NDCI values reflect the spectral contrast between two wavelengths and do not imply negative chlorophyll concentrations.
- Neither reservoir showed a clear long-term trend across the available observations. Atatürk showed a pronounced change from 2025 to 2026.

| Indicator | Reservoir | 2025 | 2026 |
| --- | --- | ---: | ---: |
| TSI | Lake Assad | 50.0 | 50.0 |
| TSI | Atatürk | 30.0 | 46.7 |
| Turbidity (NTU) | Lake Assad | 0.915 | 0.822 |
| Turbidity (NTU) | Atatürk | 0.911 | 1.479 |
| Chlorophyll-a (µg/L) | Lake Assad | 5.813 | 4.966 |
| Chlorophyll-a (µg/L) | Atatürk | 0.824 | 2.786 |

At Atatürk, estimated turbidity increased by about 62% between August 2025 and August 2026, while chlorophyll-a increased from 0.824 to 2.786 µg/L. The large relative change in chlorophyll-a partly reflects the low starting value. These are exploratory satellite-product estimates, not field-validated concentrations.

## Results: the Syrian Euphrates and reservoir inflows

{% include portfolio/optional-project-figure.html image="/assets/images/water-quality-river-map.jpg" alt="Map of relative turbidity along the Syrian Euphrates based on Sentinel-2 observations from summer 2025." caption="Team mapping of relative river turbidity using Sentinel-2 imagery from summer 2025." %}

{% include portfolio/optional-project-figure.html image="/assets/images/water-quality-river-profile.jpg" alt="Longitudinal river profiles of relative turbidity and chlorophyll indicators across the Syrian Euphrates during summer." caption="Team analysis of satellite-derived turbidity and chlorophyll proxies along the Euphrates." %}

The river analysis identified a recurring increase in relative turbidity downstream of Raqqa. During 2024–2025, high turbidity persisted along approximately 160 km of river. The lowest values were observed just downstream of the Tabqa dam. Turbidity declined below Raqqa after the May 2026 flood, though the available data cannot establish the causes on their own.

{% include portfolio/optional-project-figure.html image="/assets/images/water-quality-raqqa.jpg" alt="Satellite images of the Euphrates near Raqqa in 2019, 2025 and 2026 showing changes in the turbidity plume." caption="Team comparison of the river near Raqqa in 2019, 2025 and 2026." %}

{% include portfolio/optional-project-figure.html image="/assets/images/water-quality-river-timeseries.jpg" alt="Landsat 8 and 9 time series of water quality proxies at river sites from 2013 to 2026." caption="Team analysis of temporal changes in river water quality using Landsat 8/9 observations, 2013–2026." %}

The Landsat analysis of 10 km inflow windows showed higher summer NDTI (a relative turbidity proxy) at Lake Assad than at Atatürk in every paired summer, without a significant long-term trend in either inflow zone. Lake Assad also had higher red reflectance in the reservoir spectral analysis, while the blue/green ratio indicated greener water in most years.

The apparent difference between the inflow and whole-reservoir turbidity rankings is important: Landsat NDTI represents relative reflectance in smaller inflow zones at 30 m resolution, whereas the Copernicus product provides modelled turbidity for buffered reservoir areas at 300 m in August. These results therefore measure different aspects of water conditions.

## Population proximity and humanitarian relevance

{% include portfolio/optional-project-figure.html image="/assets/images/water-quality-exposure.jpg" alt="River points coloured by relative turbidity and sized by estimated nearby population, including priority stretches for water sampling." caption="Team analysis combining relative turbidity with population within 5 km of the Euphrates to identify potential water-testing priorities." %}

The team estimated that approximately 1.0 million of the 2.2 million people living within 5 km of the river were located near its most turbid third. Seven of the ten identified priority stretches for further water testing lay between Raqqa and Deir ez-Zor. Proximity does not establish exposure through drinking water; the analysis is intended to help identify where field measurements could be useful.

## Limitations

There were no field measurements to validate the satellite-derived estimates. Satellite optical indicators cannot establish the presence of bacteria, toxins or drinking-water safety. Differences in sensors, products, spatial coverage and seasonal sampling can affect comparisons, and reservoir-wide medians may conceal local hotspots. The analysis is exploratory and should not be used alone to assess water suitability for human consumption.

## Data sources

Copernicus Lake Water Quality (containing modified Copernicus Service information, 2010–2026), Sentinel-2, Landsat Collection 2 Level-2, JRC Global Surface Water, HydroSHEDS, GHSL and the [PML lake boundaries](https://github.com/pmlrsg/lake-polygons-PML). The recent v2 product is documented by the [Copernicus Land Monitoring Service](https://doi.org/10.2909/801137b8-9575-43ef-a073-140b663cc61c).

This work was completed as a group project during the Copernicus Master in Digital Earth programme. Figures are from the group's reservoir and river water quality reports.

[← Back to projects]({{ '/projects/' | relative_url }})
