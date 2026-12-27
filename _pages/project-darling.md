---
layout: single
title: "CNN-LSTM discharge forecasting of the Darling River, Australia, using gridded hydrometeorological data"
description: "Tommi Haberstock compares CNN-LSTM discharge forecasts on the Darling River in Australia using gridded hydrometeorological data."
permalink: /projects/darling/
locale: en
portfolio_route: projects
author_profile: true
classes: project-detail
---

## Overview

This study develops a dual-input CNN–LSTM to forecast daily maximum discharge on the Darling River at Bourke, New South Wales, Australia.

## Data and methods

The model uses 80-day sequences of gridded precipitation and actual evapotranspiration at 5 km resolution, together with antecedent discharge. The dataset covers 1972–2025. Forecasts at lead times of 3, 5, 10 and 15 days were evaluated against a persistence baseline.

<figure>
  <a href="{{ '/assets/images/Figure_2.png' | relative_url }}"><img src="{{ '/assets/images/Figure_2.png' | relative_url }}" alt="Map of the Darling River catchment upstream of Bourke alongside daily precipitation and evapotranspiration rasters." loading="lazy" decoding="async"></a>
  <figcaption>Darling River catchment upstream of Bourke and examples of gridded precipitation and actual evapotranspiration clipped to the catchment boundary.</figcaption>
</figure>

Convolutional layers extract spatial features from the gridded data. LSTM layers capture temporal dependencies in the gridded inputs and antecedent discharge. The two streams are combined to generate a discharge forecast.

<figure>
  <a href="{{ '/assets/images/Figure_3.png' | relative_url }}"><img src="{{ '/assets/images/Figure_3.png' | relative_url }}" alt="Two model branches process gridded precipitation and evapotranspiration and historical discharge, then combine their features for forecasting." loading="lazy" decoding="async"></a>
  <figcaption>Architecture of the dual-input CNN–LSTM model.</figcaption>
</figure>

## Results

The CNN–LSTM achieved its highest Nash–Sutcliffe efficiency (NSE) at 3 days. Its largest gain over persistence, which carries the latest observed discharge forward, came at 10 days. At 15 days, persistence performed better on all three reported metrics.

| Lead time | CNN–LSTM NSE | Persistence NSE |
| --- | ---: | ---: |
| 3 days | 0.986 | 0.983 |
| 5 days | 0.982 | 0.954 |
| 10 days | 0.876 | 0.840 |
| 15 days | 0.641 | 0.689 |

At 5 days, the CNN–LSTM reduced root mean square error (RMSE) from 50.32 to 31.82 m³/s and also reduced mean absolute error (MAE). At 3 and 10 days, the CNN–LSTM had lower RMSE, while persistence had lower MAE. Observed discharge remained correlated with its past values even at a 30-day lag (autocorrelation of about 0.59), which helps explain why persistence was a strong benchmark.

At the 5-day lead time, the forecasts generally followed the timing and shape of the observed discharge hydrograph. The model underestimated the highest peak and overestimated the second-highest peak.

<figure>
  <a href="{{ '/assets/images/Figure_6.png' | relative_url }}"><img src="{{ '/assets/images/Figure_6.png' | relative_url }}" alt="Observed and predicted discharge in the test period, with an enlarged view of the main peaks." loading="lazy" decoding="async"></a>
  <figcaption>Observed and predicted discharge over the test period for the 5-day lead time. The lower panel shows the main peaks in more detail.</figcaption>
</figure>

The study selected the model configuration based on its performance at the 5-day lead time. Soil moisture reduced performance in the tested setup, so the final model used precipitation, actual evapotranspiration and antecedent discharge.

[← Back to projects]({{ '/projects/' | relative_url }})
