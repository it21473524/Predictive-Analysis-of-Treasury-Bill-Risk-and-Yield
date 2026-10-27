# Sri Lankan Treasury Bill Yield Forecasting Using Hybrid Machine Learning Models

## Project Overview

This project develops a hybrid predictive framework to forecast Sri Lankan Treasury Bill (T-Bill) yields for **91-day, 182-day, and 364-day maturities** using macroeconomic and market-related indicators.

The system combines econometric techniques, machine learning, deep learning, and ensemble learning to predict yields, analyze market volatility, and assess financial risk. An interactive web dashboard enables users to explore yield predictions, visualize yield curves, and examine economic indicators.

The project aims to support data-driven financial analysis and investment planning by investigating the relationships between economic conditions and government securities yields.

## Key Features

- **Multi-Maturity Yield Forecasting:** Predicts 91-day, 182-day, and 364-day Treasury Bill yields.
- **Machine Learning Models:** Implements Linear Regression, Random Forest, and XGBoost.
- **Deep Learning:** Uses Long Short-Term Memory (LSTM) networks to model temporal dependencies.
- **Stacking Ensemble:** Combines multiple predictive models to improve forecasting performance.
- **Feature Selection:** Applies LassoCV to identify relevant predictors and reduce unnecessary features.
- **Yield Curve Visualization:** Generates yield curves to compare yields across maturities.
- **Volatility and Risk Analysis:** Uses GARCH and Value-at-Risk (VaR) techniques to investigate market volatility and potential losses.
- **Interactive Dashboard:** Provides visualizations of predictions, economic indicators, and market trends.
- **CSV Export:** Supports exporting analysis results for further investigation.

## Dataset and Data Sources

The project uses historical financial and economic data covering **August 2020 to November 2024**.

### Data Sources
- Central Bank of Sri Lanka (CBSL)
- Department of Census and Statistics, Sri Lanka (DCS)
- International financial and economic datasets

### Variables

**Macroeconomic Indicators**
- Colombo Consumer Price Index (CCPI)
- National Consumer Price Index (NCPI)
- GDP growth
- Interest rates, including SLFR, SDFR, and AWDR
- Exchange rates

**Market-Related Indicators**
- Market liquidity
- Investor behavior
- Treasury Bill demand

### Data Preprocessing and Feature Engineering

The preprocessing pipeline includes:

- Handling missing values using forward and backward filling.
- Creating lagged variables to capture historical relationships.
- Calculating rolling averages to identify underlying trends.
- Engineering interaction features to capture relationships between variables.
- Resampling observations to daily frequency for consistent temporal analysis.

These steps prepare the dataset for econometric analysis and machine learning model development.

## Modeling Methodology

The project evaluates several forecasting approaches.

| Model | Purpose |
|---|---|
| Linear Regression | Baseline forecasting and interpretable relationships |
| Random Forest | Captures nonlinear relationships between economic indicators and yields |
| XGBoost | Gradient-boosted prediction using structured economic data |
| LSTM | Models sequential dependencies in time-series data |
| Stacking Ensemble | Combines predictions from multiple models using a Linear Regression meta-learner |
| ARIMA | Provides a univariate time-series benchmark |
| LassoCV | Performs feature selection and regularization |

### Hybrid Stacking Architecture

The stacking ensemble combines predictions from:

1. Linear Regression
2. Random Forest
3. XGBoost

A Linear Regression meta-learner combines the base-model predictions to produce the final forecast. This approach was applied to the 182-day and 364-day maturity forecasting tasks.

## Model Evaluation

The models are evaluated using the following metrics:

- **Mean Absolute Error (MAE):** Measures the average absolute prediction error.
- **Root Mean Squared Error (RMSE):** Penalizes larger prediction errors.
- **R-squared (R²):** Measures the proportion of target variance explained by the model.

### Key Results

- **91-day maturity:** Linear Regression achieved an R² score of 1.0000 in the reported evaluation.
- **182-day maturity:** The Stacking Ensemble was identified as the best-performing model.
- **364-day maturity:** The Stacking Ensemble was identified as the best-performing model.
- **ARIMA benchmark:** Underperformed compared with the multivariate approaches in the reported experiments.

*Note: The reported R² of 1.0000 should be interpreted in the context of the evaluation methodology. Confirm that the test data was separated chronologically and that no target leakage occurred before presenting this result as evidence of predictive performance.*

## Financial Insights and Risk Analysis

The analysis explores historical yield behavior and its relationship with macroeconomic conditions.

Key observations include:

- Treasury Bill yields increased significantly during 2022 amid elevated inflation and challenging economic conditions.
- Yields showed greater stabilization toward 2024.
- Average exchange rates, the Standing Lending Facility Rate (SLFR), and the Standing Deposit Facility Rate (SDFR) were identified as influential predictors.
- Volatility analysis and stress-testing scenarios were used to investigate periods of increased market risk.
- Yield curve visualizations provide a comparative view of short-, medium-, and longer-maturity Treasury Bills.

The GARCH and Value-at-Risk components extend the project beyond point forecasting by examining volatility and potential financial risk.

## Technology Stack

**Programming Language**
- Python

**Data Processing and Analysis**
- Pandas
- NumPy

**Machine Learning and Deep Learning**
- Scikit-learn
- XGBoost
- TensorFlow/Keras (if used for the LSTM implementation)

**Statistical and Risk Analysis**
- GARCH
- Value-at-Risk (VaR)

**Visualization**
- Matplotlib
- Seaborn
- Plotly

**Web Application**
- Flask
- HTML
- CSS
- JavaScript

**Data Sources**
- Central Bank of Sri Lanka
- Department of Census and Statistics
- International financial datasets

## Application and Dashboard

The project includes a Flask-based web application with an HTML, CSS, and JavaScript frontend.

The dashboard is designed to provide:

- Treasury Bill yield predictions by maturity.
- Interactive yield curve visualizations.
- Comparisons between predicted and actual yields.
- Economic indicator and historical trend analysis.
- Volatility and financial risk visualizations.
- CSV export functionality for analysis results.

*Dashboard screenshots can be added here once available.*

## Project Structure

The following is a suggested repository structure. Adjust the filenames to match the actual project files.

```text
sri-lankan-tbill-yield-forecasting/
│
├── app.py
├── models/
│   ├── linear_regression
│   ├── random_forest
│   ├── xgboost
│   ├── lstm
│   └── stacking_ensemble
│
├── data/
│   └── README.md
│
├── notebooks/
│   └── exploratory_data_analysis.ipynb
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   ├── js/
│   └── images/
│
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd sri-lankan-tbill-yield-forecasting
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
```

Activate the environment:

**Windows**
```bash
venv\Scripts\activate
```

**macOS / Linux**
```bash
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Application

```bash
python app.py
```

Open the local URL displayed in the terminal, commonly `http://127.0.0.1:5000/`, to access the dashboard.

*The commands above assume the repository includes `app.py`, `requirements.txt`, and the required application assets.*

## Future Improvements

- Integrate updated economic and financial data for ongoing forecasting.
- Evaluate models using walk-forward validation and additional out-of-sample periods.
- Improve hyperparameter optimization and model interpretability.
- Add confidence intervals and prediction uncertainty estimates.
- Expand risk analysis with alternative VaR methods and stress scenarios.
- Deploy the dashboard to a cloud hosting platform.
- Investigate additional economic indicators that may influence Treasury Bill yields.

## Disclaimer

This project is intended for educational, research, and analytical purposes. Forecasts and risk estimates are subject to data quality, model assumptions, and market uncertainty. They should not be interpreted as guaranteed outcomes or personalized financial advice.

## Acknowledgements

Data sources include the Central Bank of Sri Lanka, the Department of Census and Statistics, and relevant international financial datasets.


