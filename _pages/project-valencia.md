---
layout: single
title: "Mapping the October 2024 Valencia Flood with Optical and Radar Imagery"
description: "Tommi Haberstock maps the October 2024 Valencia flood using Sentinel-1, Sentinel-2 and Landsat 8 imagery."
permalink: /projects/valencia/
locale: en
portfolio_route: projects
author_profile: true
classes: project-detail
---

I mapped flooding around Catarroja and the Albufera lagoon after extreme rainfall struck the Valencia region, Spain, on 29 October 2024. I used Sentinel-2 and Landsat 8 optical imagery to identify possible inundation and compared the results with Sentinel-1 radar. The study also examined how acquisition timing, cloud cover and spatial resolution affect which areas can be mapped.

## Sentinel-2 imagery and water classification

I compared Sentinel-2 Level-2A imagery from **26 October 2024** and **31 October 2024**. A false-colour view helped me see where clouds obscured the post-flood scene. I applied the pretrained ML4Floods model (`WF2_unetv2_bgriswirs`) to classify pixels as land, water or cloud. It mapped the lagoon, the sea and the main river channel clearly, along with patches of water over farmland north and northwest of the lagoon. I excluded pixels flagged as cloud when interpreting the results, which left gaps in the western and southern parts of the study area.

<figure style="max-width: 33rem;">
  <a href="{{ '/assets/images/False_Colour_Sentinel2.png' | relative_url }}"><img src="{{ '/assets/images/False_Colour_Sentinel2.png' | relative_url }}" alt="False-colour Sentinel-2 image of southern Valencia with red vegetation and scattered bright clouds around Albufera." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>False-colour Sentinel-2 view of Valencia and the Albufera area after the flood on 31 October 2024.</figcaption>
</figure>

<figure>
  <a href="{{ '/assets/images/ML4Floods classification_Sentinel2.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/ML4Floods classification_Sentinel2.png' | relative_url | replace: ' ', '%20' }}" alt="Post-flood Sentinel-2 RGB image beside a classification mask showing land, water and cloud." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>Sentinel-2 image from 31 October 2024 and the corresponding ML4Floods classification. The water class includes both floodwater and water already present before the event.</figcaption>
</figure>

## Identifying newly detected water

I removed areas already classified as water in the 26 October image from the 31 October water mask. This comparison isolated pixels where the model detected water only after the flood. The largest connected area of newly detected water lay across agricultural fields north of the lagoon. Smaller patches followed channels or appeared near the port, where differences in classification between the two dates could also explain some detections.

<figure>
  <a href="{{ '/assets/images/Post_pre_difference_Sentinel2.png' | relative_url }}"><img src="{{ '/assets/images/Post_pre_difference_Sentinel2.png' | relative_url }}" alt="Three panels show the 31 October post-flood image, the 26 October pre-flood image and newly detected water concentrated north of the Albufera lagoon." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>Sentinel-2 images before and after the flood, followed by the water-mask difference. Dark blue shows water detected on 31 October that was absent from the 26 October water mask.</figcaption>
</figure>

## Cross-checking with Sentinel-1 radar and NDWI

I used Maryam Salehi’s Sentinel-1 flood mapping script in the Copernicus Browser to compare VV radar backscatter on **19 and 31 October 2024**. In the composite, red marks areas where backscatter fell after the flood, while the lagoon and river channels stayed dark because both dates had weak returns there. Red patches across fields north and south of the lagoon broadly agreed with the Sentinel-2 Normalised Difference Water Index (NDWI) map. The NDWI map captured rivers less clearly than ML4Floods in this scene. The radar comparison helped check areas obscured by clouds in the optical image.

## Adapting ML4Floods to Landsat 8

I used a comparatively clear Landsat 8 Collection 2 Level-2 scene from **30 October 2024**, sourced from Microsoft Planetary Computer. I aligned bands B2–B7 to a 30 m grid and converted the masked pixel values to surface reflectance at the model’s expected scale. I kept the original model weights and normalisation and compared two sets of classification settings.

| Landsat 8 run | Water threshold | Cloud threshold | Brightness threshold |
| --- | ---: | ---: | ---: |
| Lower water threshold | 0.50 | 0.50 | 3,500 |
| Higher water threshold | 0.80 | 0.20 | 2,500 |

The second run mapped less area as water. All three settings changed between the runs, so the comparison shows the effect of the combined settings.

<figure style="max-width: 746px;">
  <a style="display: block; width: 100%;" href="{{ '/assets/images/Landat8 ML4Floods classification _high_TH.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/Landat8 ML4Floods classification _high_TH.png' | relative_url | replace: ' ', '%20' }}" alt="Post-flood Landsat 8 RGB image and ML4Floods mask at the lower threshold, showing a broad extent of classified water." width="863" height="440" loading="lazy" decoding="async" style="display: block; width: 100%; height: auto;"></a>
  <figcaption>Landsat 8 classification at a water threshold of 0.50.</figcaption>
</figure>

<figure style="max-width: 746px;">
  <a style="display: block; width: 100%;" href="{{ '/assets/images/Landat8 ML4Floods classification _low_TH.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/Landat8 ML4Floods classification _low_TH.png' | relative_url | replace: ' ', '%20' }}" alt="The same Landsat 8 image classified at a higher threshold, with less area labelled water." width="630" height="321" loading="lazy" decoding="async" style="display: block; width: 100%; height: auto;"></a>
  <figcaption>Landsat 8 classification with the higher water threshold of 0.80 and the revised cloud and brightness settings.</figcaption>
</figure>

## What the maps show

Using the Copernicus Emergency Management Service event time as a reference, Landsat 8 passed over about **20 hours** later and Sentinel-2 about **44 hours** later. Some water may already have drained by either overpass. Sentinel-2’s 10 m visible and near-infrared bands showed more spatial detail than the 30 m Landsat 8 imagery, though narrow canals, flooded streets and small pockets of water between buildings remained hard to resolve. Together, the optical and radar observations show likely inundation, with the strongest agreement across farmland around Albufera.

[← Back to projects]({{ '/projects/' | relative_url }})
