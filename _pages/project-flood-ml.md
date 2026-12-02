---
layout: single
title: "Flood mapping at Einen (Ems)"
permalink: /projects/flood-ml/
locale: en
portfolio_route: projects
author_profile: true
---

This project maps potential flood extent and water depth along the Ems near Einen, North Rhine-Westphalia. An LSTM provides next-day water levels at the Einen gauge as inputs to the GIS workflow. The [Ems thesis]({{ '/projects/ems/' | relative_url }}) uses the same gauge to compare models for forecasting river discharge.

## Flood extent and water depth

At a gauge level of **438 cm**, large parts of the flood retention areas are modelled to be inundated by up to 0.5 m. At **503.8 cm**, the modelled flood extent spreads farther north and south, reaches the village of Einen, and reaches depths of 1–3 m in parts of the retention areas. Both maps show example scenarios based on illustrative rainfall and water-level inputs.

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
  </figure>
</details>

## Study area

<figure>
  <a href="{{ '/assets/images/Layout3.png' | relative_url }}"><img src="{{ '/assets/images/Layout3.png' | relative_url }}" alt="Ems catchment upstream of the Einen water-level gauge, with the river network and Versmold precipitation station." width="6773" height="4329" loading="lazy" decoding="async" style="max-width: 100%; height: auto;"></a>
  <figcaption>Ems catchment upstream of the Einen gauge and the precipitation measuring station at Versmold.</figcaption>
</figure>

[← Back to projects]({{ '/projects/' | relative_url }})
