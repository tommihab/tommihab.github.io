---
layout: single
title: "Valencia flood analysis"
permalink: /projects/valencia/
locale: en
portfolio_route: projects
author_profile: true
---

I mapped surface water around the Albufera lagoon after the 29 October 2024 flood in Valencia, Spain. My aim was to identify areas where water appeared after the event and assess how cloud cover and model settings affected the mapped extent.

## Sentinel-2 imagery and water classification

I compared Sentinel-2 Level-2A imagery from **26 October 2024** and **31 October 2024**. A false-colour view helped me inspect the landscape and see where clouds obscured the post-flood scene. I applied the pretrained ML4Floods model (`WF2_unetv2_bgriswirs`) to classify pixels as land, water or cloud.

<figure style="max-width: 38rem;">
  <a href="{{ '/assets/images/False_Colour_Sentinel2.png' | relative_url }}"><img src="{{ '/assets/images/False_Colour_Sentinel2.png' | relative_url }}" alt="False-colour Sentinel-2 image of southern Valencia with red vegetation and scattered bright clouds around Albufera." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>False-colour Sentinel-2 view of Valencia and the Albufera area after the flood on 31 October 2024.</figcaption>
</figure>

<figure>
  <a href="{{ '/assets/images/ML4Floods classification_Sentinel2.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/ML4Floods classification_Sentinel2.png' | relative_url | replace: ' ', '%20' }}" alt="Post-flood Sentinel-2 RGB image beside a classification mask showing land, water and cloud." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>Sentinel-2 image from 31 October 2024 and the corresponding ML4Floods classification. The water class includes both floodwater and water already present before the event.</figcaption>
</figure>

## Identifying newly detected water

I removed areas already classified as water in the 26 October image from the 31 October water mask. This comparison isolated pixels where the model detected water only after the flood. The largest connected area of newly detected water lay in the lowlands north of the Albufera lagoon. The difference map helps distinguish possible inundation from the lagoon and sea, while cloud cover and inconsistencies between the two classifications can leave gaps or create false detections near water boundaries.

<figure>
  <a href="{{ '/assets/images/Post_pre_difference_Sentinel2.png' | relative_url }}"><img src="{{ '/assets/images/Post_pre_difference_Sentinel2.png' | relative_url }}" alt="Three panels show the 31 October post-flood image, the 26 October pre-flood image and newly detected water concentrated north of the Albufera lagoon." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>Sentinel-2 images before and after the flood, followed by the water-mask difference. Dark blue shows water detected on 31 October that was absent from the 26 October water mask.</figcaption>
</figure>

## Testing the model on Landsat 8

I also applied the model to the post-flood Landsat 8 scene from **30 October 2024** and tested two water-probability thresholds. At **0.50**, the output labelled broad areas as water. Raising the threshold to **0.70** made the mask more selective and reduced the mapped water extent. This comparison shows how strongly the choice of threshold can affect the result when using the model with a different sensor.

<figure>
  <a href="{{ '/assets/images/Landat8 ML4Floods classification _low_TH.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/Landat8 ML4Floods classification _low_TH.png' | relative_url | replace: ' ', '%20' }}" alt="Post-flood Landsat 8 RGB image and ML4Floods mask at the lower threshold, showing a broad extent of classified water." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>Landsat 8 classification at a water threshold of 0.50.</figcaption>
</figure>

<figure>
  <a href="{{ '/assets/images/Landat8 ML4Floods classification _high_TH.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/Landat8 ML4Floods classification _high_TH.png' | relative_url | replace: ' ', '%20' }}" alt="The same Landsat 8 image classified at a higher threshold, with less area labelled water." loading="lazy" decoding="async" style="width: 100%; height: auto;"></a>
  <figcaption>Landsat 8 classification at a water threshold of 0.70.</figcaption>
</figure>

## What the maps show

The Sentinel-2 comparison shows the broad pattern of possible inundation around Albufera where the surface was visible. The Landsat 8 test shows how much the mapped extent depends on the water threshold. Clouds and shadows limit both optical products, and the post-flood scenes were acquired on different days, when the water extent may already have changed. Sentinel-1 radar offers a complementary view through clouds and can help check areas that are obscured in the optical images.

[← Back to projects]({{ '/projects/' | relative_url }})
