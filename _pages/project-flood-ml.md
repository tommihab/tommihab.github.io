---
layout: single
title: "Mapping Flood Extent and Depth at Einen (Ems) with Machine Learning and GIS"
description: "Mapping potential flood extent and depth at Einen on the Ems using GIS and machine learning, by Tommi Haberstock."
permalink: /projects/flood-ml/
locale: en
portfolio_route: projects
author_profile: true
classes: project-detail
---

This project maps potential flood extent and water depth along the Ems near Einen, North Rhine-Westphalia. An LSTM provides next-day water levels at the Einen gauge as inputs to the GIS workflow. The [Ems thesis]({{ '/projects/ems/' | relative_url }}) uses the same gauge to compare models for forecasting river discharge.

## Next-day water-level forecast

On the test data, the LSTM achieved **R² = 0.953**, a root mean square error of **11.19 cm** and a mean absolute error of **5.12 cm**. It tracked typical water levels closely and reproduced the highest observed peak in early 2024. It underestimated several other peaks between late November 2024 and early January 2025.

## Flood extent and water depth

At a gauge level of **438 cm**, large parts of the flood retention areas are modelled to be inundated by up to 0.5 m. At **503.8 cm**, the modelled flood extent spreads farther north and south, reaches the village of Einen, and reaches depths of 1–3 m in parts of the retention areas. In both scenarios, the modelled water extent leaves the central main road above water. The maps show potential inundation for two illustrative sets of rainfall and gauge inputs. Their accuracy in a real event depends in part on the quality of the rainfall forecast, and rare high-water events were sparsely represented in the training data.

<figure>
  <a href="{{ '/assets/images/Layout_komprimiert.png' | relative_url }}"><img src="{{ '/assets/images/Layout_komprimiert.png' | relative_url }}" alt="Modelled inundation at 438 cm, with mostly shallow water across the flood retention areas." width="5893" height="3429" loading="lazy" decoding="async" style="max-width: 100%; height: auto;"></a>
  <figcaption>Modelled flood extent and water depth at a gauge level of 438 cm.</figcaption>
</figure>

<figure>
  <a href="{{ '/assets/images/Layout1.png' | relative_url }}"><img src="{{ '/assets/images/Layout1.png' | relative_url }}" alt="Modelled inundation at 503.8 cm, with deeper water across the floodplain and a wider extent reaching Einen." width="1275" height="748" loading="lazy" decoding="async" style="max-width: 100%; height: auto;"></a>
  <figcaption>Modelled flood extent and water depth at a gauge level of 503.8 cm.</figcaption>
</figure>

## GIS workflow

In ArcGIS Pro, the workflow uses a digital elevation model (DEM) from OpenGeodata.NRW. Euclidean Allocation assigns each raster cell the elevation of the nearest river cell. The difference between the scenario gauge level and the gauge level on the DEM acquisition date is added to estimate the water-surface elevation. Cells at or below that surface are grouped to retain inundated areas connected to the river. Subtracting terrain elevation from the water-surface elevation gives the estimated water depth.

<figure>
  <a href="{{ '/assets/images/ems-flood-workflow-en.svg' | relative_url }}"><img src="{{ '/assets/images/ems-flood-workflow-en.svg' | relative_url }}" alt="Four stages of the ArcGIS Pro workflow, from preparing the terrain and river raster to calculating water depths." width="840" height="676" loading="lazy" decoding="async" style="max-width: 100%; height: auto;"></a>
  <figcaption>ArcGIS Pro workflow for mapping inundation and water depth, translated from the project paper.</figcaption>
</figure>

<details>
  <summary>Original ArcGIS Pro workflow (German)</summary>
  <figure>
    <a href="{{ '/assets/images/Workflow_GIS_Ems.png' | relative_url }}"><img src="{{ '/assets/images/Workflow_GIS_Ems.png' | relative_url }}" alt="Original ArcGIS Pro flowchart showing the GIS steps and raster calculations used to map flooding." width="2945" height="5432" loading="lazy" decoding="async" style="max-width: 100%; height: auto; background: white;"></a>
    <figcaption>Original ArcGIS Pro workflow for mapping inundation and water depth (German).</figcaption>
  </figure>
</details>

## Study area

<figure>
  <a href="{{ '/assets/images/Layout3.png' | relative_url }}"><img src="{{ '/assets/images/Layout3.png' | relative_url }}" alt="Ems catchment upstream of the Einen water-level gauge, with the river network and Versmold precipitation station." width="6773" height="4329" loading="lazy" decoding="async" style="max-width: 100%; height: auto;"></a>
  <figcaption>Ems catchment upstream of the Einen gauge and the precipitation measuring station at Versmold.</figcaption>
</figure>

[← Back to projects]({{ '/projects/' | relative_url }})
