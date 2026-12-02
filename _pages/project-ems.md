---
layout: single
title: "Machine-Learning-Based Discharge Forecasting of the Ems River: A Model Comparison"
permalink: /projects/ems/
locale: en
portfolio_route: projects
author_profile: true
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

The LSTM outperformed the RF overall. Across the forecast horizons, NSE ranged from 0.996 to 0.589 for the LSTM and from 0.977 to 0.571 for the RF. Forecast accuracy decreased as lead time increased. At 72 hours, the RF achieved a higher KGE, while the LSTM retained a higher NSE.

<figure>
  <a href="{{ '/assets/images/Figure_4.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/Figure_4.png' | relative_url | replace: ' ', '%20' }}" alt="Bar charts comparing RMSE, MAE, NSE and KGE for LSTM and RF across five forecast horizons"  decoding="async" loading="lazy"></a>
  <figcaption>LSTM and RF performance across the five forecast horizons.</figcaption>
</figure>

High flows were particularly difficult to predict. The LSTM captured the highest event more closely than the RF in the illustrated 12-hour forecast, while the RF substantially underestimated its peak. Strong short-term persistence also highlights the importance of comparing forecasts with a persistence baseline.

<figure>
  <a href="{{ '/assets/images/Figure_5_Verbessert.png' | relative_url | replace: ' ', '%20' }}"><img src="{{ '/assets/images/Figure_5_Verbessert.png' | relative_url | replace: ' ', '%20' }}" alt="Time series and scatterplots comparing observed and predicted discharge at low, medium and high flows" width="1670" height="1997" decoding="async" loading="lazy"></a>
  <figcaption>Observed and predicted discharge under low (A), medium (B) and high (C) flow conditions at the 12-hour forecast horizon.</figcaption>
</figure>

[← Back to projects]({{ '/projects/' | relative_url }})
