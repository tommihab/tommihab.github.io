---
layout: single
title: "CNN-LSTM discharge forecasting of the Darling River, Australia, using gridded hydrometeorological data"
permalink: /projects/darling/
locale: en
portfolio_route: projects
author_profile: true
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

The model achieved Nash–Sutcliffe efficiency (NSE) values of 0.986, 0.982, 0.876 and 0.641 at lead times of 3, 5, 10 and 15 days, respectively. It outperformed persistence on NSE through 10 days. At 15 days, the persistence baseline achieved a higher NSE of 0.689.

At the 5-day lead time, the forecasts generally followed the timing and shape of the observed discharge hydrograph. The model underestimated the highest peak and overestimated the second-highest peak.

<figure>
  <a href="{{ '/assets/images/Figure_6.png' | relative_url }}"><img src="{{ '/assets/images/Figure_6.png' | relative_url }}" alt="Observed and predicted discharge in the test period, with an enlarged view of the main peaks." loading="lazy" decoding="async"></a>
  <figcaption>Observed and predicted discharge over the test period for the 5-day lead time. The lower panel shows the main peaks in more detail.</figcaption>
</figure>

[← Back to projects]({{ '/projects/' | relative_url }})
