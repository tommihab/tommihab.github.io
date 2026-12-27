---
layout: single
title: "Machine-Learning-Based Discharge Forecasting of the Ems River: A Model Comparison"
description: "Tommi Haberstock compares machine learning models for river discharge forecasting at Einen on the Ems in North Rhine-Westphalia."
permalink: /projects/ems/
locale: en
portfolio_route: projects
author_profile: true
classes: project-detail
---

## Overview

My bachelor's thesis compares Long Short-Term Memory (LSTM) and Random Forest (RF) models for discharge forecasting at the Einen gauging station on the Ems River in North Rhine-Westphalia, Germany.

<figure>
  <a href="{{ '/assets/images/Haberstock_Graphical Abstract.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/Haberstock_Graphical Abstract.png' | relative_url | replace: ' ', '%20' }}" alt="Workflow from data collection in the Ems catchment to model training, evaluation and comparison"  decoding="async" loading="lazy"></a>
  <figcaption>Graphical abstract showing the study area, data inputs and modelling workflow.</figcaption>
</figure>

## Data and methods

The models use hourly discharge and precipitation data from seven stations, together with seasonal information. They use the previous 96 hours to forecast discharge at lead times of 3, 6, 12, 24 and 72 hours. Missing precipitation values were estimated using inverse distance weighting. Performance was assessed using NSE, KGE, RMSE and MAE.

<figure>
  <a href="{{ '/assets/images/Figure_1.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/Figure_1.png' | relative_url | replace: ' ', '%20' }}" alt="Map showing the Ems catchment upstream of Einen and the seven precipitation stations"  decoding="async" loading="lazy"></a>
  <figcaption>Ems River catchment upstream of the Einen gauging station. The map shows the gauge and the seven precipitation stations.</figcaption>
</figure>

## Results

The LSTM had a higher Nash–Sutcliffe efficiency (NSE) than Random Forest at all five lead times. The gap was largest at 24 hours (0.901 versus 0.831). At 72 hours, the models were closer, and Random Forest had the higher Kling–Gupta efficiency (KGE), at 0.638 versus 0.589.

| Lead time | LSTM NSE | Random Forest NSE | Persistence NSE |
| --- | ---: | ---: | ---: |
| 3 hours | 0.996 | 0.977 | 0.995 |
| 6 hours | 0.992 | 0.961 | 0.984 |
| 12 hours | 0.976 | 0.929 | 0.950 |
| 24 hours | 0.901 | 0.831 | 0.864 |
| 72 hours | 0.589 | 0.571 | 0.613 |

Persistence, which uses the latest observed discharge as the forecast, nearly matched the LSTM at 3 hours and had the highest NSE at 72 hours. Its scores were calculated over the final 25% of the record, the period used for the LSTM test set.

<figure>
  <a href="{{ '/assets/images/Figure_4.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/Figure_4.png' | relative_url | replace: ' ', '%20' }}" alt="Bar charts comparing RMSE, MAE, NSE and KGE for LSTM and RF across five forecast horizons"  decoding="async" loading="lazy"></a>
  <figcaption>LSTM and RF performance across the five forecast horizons.</figcaption>
</figure>

### Flood peaks

The LSTM matched all 16 observed peaks in the high-flow analysis at lead times of 3, 6 and 12 hours. The match rate fell to 87% at 24 hours, when only about 21% of matched peaks fell within three hours of the observed peak. At 72 hours, none fell within the study’s 24-hour matching window.

In the 12-hour forecast shown below, the LSTM followed the rise to around 150 m³/s during the largest event, while the Random Forest forecast levelled off at about 90 m³/s.

<figure>
  <a href="{{ '/assets/images/Figure_5_Verbessert.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/Figure_5_Verbessert.png' | relative_url | replace: ' ', '%20' }}" alt="Time series and scatterplots comparing observed and predicted discharge at low, medium and high flows" width="1670" height="1997" decoding="async" loading="lazy"></a>
  <figcaption>Observed and predicted discharge under low (A), medium (B) and high (C) flow conditions at the 12-hour forecast horizon.</figcaption>
</figure>

[← Back to projects]({{ '/projects/' | relative_url }})
