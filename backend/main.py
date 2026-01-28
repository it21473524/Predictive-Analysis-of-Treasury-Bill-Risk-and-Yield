from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict
import joblib
import numpy as np
import pandas as pd
from pathlib import Path

app = FastAPI()

# Enable CORS (Cross-Origin Resource Sharing) to allow requests from any origin
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods
    allow_headers=["*"],  # Allow all headers
)

# Define path to the folder containing the saved machine learning models
MODEL_PATH = Path(__file__).resolve().parent / "models"

# Load the pre-trained models for 91, 182, and 364-day Treasury Bill yields
try:
    model_91 = joblib.load(MODEL_PATH / "lr_model_91.joblib")
    model_182 = joblib.load(MODEL_PATH / "stacking_model_182.joblib")
    model_364 = joblib.load(MODEL_PATH / "stacking_model_364.joblib")
except FileNotFoundError as e:
    # If any model file is missing, log the error and raise HTTP 500
    print(f"Error loading models: {e}")
    raise HTTPException(status_code=500, detail="Models not found")

# Define the expected input JSON schema for the forecast API endpoint
class ForecastInput(BaseModel):
    yield91: float           # Current 91-day yield
    yield182: float          # Current 182-day yield
    yield364: float          # Current 364-day yield
    ncpiHeadline: float      # National CPI Headline inflation rate
    ncpiCore: float          # National CPI Core inflation rate
    ccpiHeadline: float      # Consumer CPI Headline inflation rate
    ccpiCore: float          # Consumer CPI Core inflation rate
    awdr: float              # Average Weighted Deposit Rate
    awfdr: float             # Average Weighted Fixed Deposit Rate
    awndr: float             # Average Weighted New Deposit Rate
    awnfdr: float            # Average Weighted New Fixed Deposit Rate
    awlr: float              # Average Weighted Lending Rate
    awnlr: float             # Average Weighted New Lending Rate
    awpr: float              # Monthly Average Weighted Prime Lending Rate
    awcmr: float             # Average Weighted Call Money Rate
    sdfr: float              # Standing Deposit Facility Rate
    slfr: float              # Standing Lending Facility Rate
    exchangeRate: float      # Average Exchange Rate
    growthRate: float        # GDP growth rate (%)
    forecastHorizon: int     # Forecast horizon (not used explicitly here, but part of input)

def engineer_features(data: Dict) -> pd.DataFrame:
    """
    Engineer additional features needed by the models based on the input data.

    Parameters:
    - data: Dictionary of input features.

    Returns:
    - DataFrame with original and engineered features.
    """
    df = pd.DataFrame([data])  # Convert input dictionary to single-row DataFrame
    
    # Calculate percentage changes of yields - placeholders currently set to 0
    # (In production, should calculate from historical data)
    df['yield91_pct_change'] = 0
    df['yield182_pct_change'] = 0
    df['yield364_pct_change'] = 0
    
    # Lag features: previous period yield values (here just current yield repeated)
    df['yield91_lag1'] = df['yield91']
    df['yield182_lag1'] = df['yield182']
    df['yield364_lag1'] = df['yield364']
    
    # Inflation-adjusted yields: subtract headline inflation from yields
    df['yield91_inflation'] = df['yield91'] - df['ncpiHeadline']
    df['yield182_inflation'] = df['yield182'] - df['ncpiHeadline']
    df['yield364_inflation'] = df['yield364'] - df['ncpiHeadline']
    
    return df

def prepare_features(df: pd.DataFrame, maturity: str) -> pd.DataFrame:
    """
    Select and return the set of features needed for the specified maturity model.

    Parameters:
    - df: DataFrame containing engineered features.
    - maturity: One of '91', '182', or '364' indicating the model to prepare features for.

    Returns:
    - DataFrame with the selected features.
    """
    # Define feature sets for each maturity model
    feature_sets = {
        '91': [
            'yield91', 'yield182', 'yield364', 'ncpiHeadline', 
            'awndr', 'sdfr', 'exchangeRate', 'yield91_pct_change',
            'yield364_inflation'
        ],
        '182': [
            'yield91', 'yield182', 'yield364', 'awndr',
            'exchangeRate', 'yield91_pct_change', 'yield182_lag1',
            'yield182_pct_change', 'yield182_inflation'
        ],
        '364': [
            'yield182', 'yield364', 'ncpiHeadline', 'slfr',
            'exchangeRate', 'yield91_pct_change', 'yield364_lag1',
            'yield364_pct_change', 'yield364_inflation'
        ]
    }
    
    return df[feature_sets[maturity]]

@app.post("/api/forecast")
async def generate_forecast(data: ForecastInput):
    """
    API endpoint to generate Treasury Bill yield forecasts.

    Parameters:
    - data: Input data validated against ForecastInput schema.

    Returns:
    - JSON containing predictions and confidence scores for 91, 182, and 364-day yields.
    """
    try:
        # Engineer features from the input data
        df = engineer_features(data.dict())
        
        # Prepare feature sets for each maturity's model
        features_91 = prepare_features(df, '91')
        features_182 = prepare_features(df, '182')
        features_364 = prepare_features(df, '364')
        
        # Generate predictions using the loaded models
        pred_91 = model_91.predict(features_91)[0]
        pred_182 = model_182.predict(features_182)[0]
        pred_364 = model_364.predict(features_364)[0]
        
        # Calculate simplified confidence scores by penalizing prediction errors
        confidence_91 = 95 - abs(pred_91 - data.yield91) * 5
        confidence_182 = 93 - abs(pred_182 - data.yield182) * 5
        confidence_364 = 90 - abs(pred_364 - data.yield364) * 5
        
        # Return predictions and confidence scores as JSON response
        return {
            "predictions": {
                "91-day": float(pred_91),
                "182-day": float(pred_182),
                "364-day": float(pred_364)
            },
            "confidence": {
                "91-day": float(confidence_91),
                "182-day": float(confidence_182),
                "364-day": float(confidence_364)
            }
        }
    except Exception as e:
        # Handle unexpected errors by returning HTTP 500 with error details
        raise HTTPException(status_code=500, detail=str(e))
