**1. Project Overview**
This project presents a hybrid predictive model to forecast Treasury Bill (T-Bill) yields for 91-day, 182-day, and 364-day maturities in Sri Lanka. It combines macroeconomic and microeconomic indicators with machine learning and econometric models, including Linear Regression, Random Forest, XGBoost, LSTM, and Stacking Ensembles, for accurate yield prediction and risk assessment.

**Features**
Forecast T-Bill yields across multiple maturities

Construct dynamic yield curves for investment planning

Analyze yield volatility and risk using GARCH and Value-at-Risk (VaR)

Interactive dashboard for real-time visualization of predictions and economic indicators

Supports exporting results as CSV

**2. Data**

Sources: Central Bank of Sri Lanka, Department of Census and Statistics, international financial datasets.

Timeframe: Aug 2020 – Nov 2024.

Variables:

  Macroeconomic: Inflation (CCPI, NCPI), GDP growth, interest rates (SLFR, SDFR, AWDR, etc.), exchange rates.
  
  Microeconomic: Market liquidity, investor behavior, T-Bill demand.

Preprocessing:

  Handled missing values with forward/backward filling.
  
  Created lag features, rolling averages, and interaction terms.
  
  Resampled to daily frequency for consistency.

Key Point: “I ensured clean, high-quality data suitable for both econometric and ML modeling.”

**3. Modeling Approach**
Baseline: Linear Regression (LR) for interpretability.

Machine Learning: Random Forest (RF), XGBoost.

Deep Learning: LSTM for capturing sequential dependencies.

Hybrid: Stacking ensemble (LR + RF + XGBoost with LR meta-learner) for 182- and 364-day yields.

Feature Selection: LassoCV to reduce noise and improve interpretability.


**4. Evaluation**
Metrics: MAE, RMSE, R².

Results:

LR excelled for 91-day yields (R² = 1.0000).

Stacking model best for 182-day and 364-day yields.

ARIMA underperformed, showing the limitation of univariate models for multivariate data.

Visualization: Yield curves, residual plots, volatility trends, and stress tests.


**5. Insights**
Yields peaked in 2022 due to inflation and GDP decline, then stabilized by 2024.

Most influential factors: Average Exchange Rate, SLFR, SDFR.

Volatility analysis and stress tests helped identify market risk periods.

Key Point: “The project links macroeconomic events to yield behavior, helping anticipate market risks.”

**6. Tools & Deployment**
Languages: Python (Pandas, NumPy, Scikit-learn, XGBoost, Matplotlib, Seaborn, Plotly)

Web App: Flask backend + HTML/CSS/JS frontend.

Interactive Dashboard: For real-time predictions and yield visualization.

