import React from 'react';
// Importing icons from lucide-react for UI visuals
import { FileSpreadsheet, Calculator, TrendingUp, BookOpen, Database, Lightbulb } from 'lucide-react';

// Main AboutPage component displaying information about the project
const AboutPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header section with title and description */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">About This Project</h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          A cutting-edge treasury bill yield forecasting application designed to predict yields
          for 91-day, 182-day, and 364-day maturities using advanced machine learning models.
        </p>
      </div>

      {/* Project overview card */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Project Overview</h2>
        <p className="text-gray-600 mb-4">
          This application uses sophisticated machine learning models to forecast treasury bill yields
          based on current economic indicators. It helps investors, economists, and policymakers make
          informed decisions by providing accurate yield predictions across different maturities.
        </p>
        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <FeatureCard
            icon={<TrendingUp className="h-8 w-8 text-blue-600" />}
            title="Yield Forecasting"
            description="Predicts future T-Bill yields using current economic indicators and market data."
          />
          <FeatureCard
            icon={<Calculator className="h-8 w-8 text-blue-600" />}
            title="Risk Analysis"
            description="Performs comprehensive risk assessment to evaluate potential yield volatility."
          />
          <FeatureCard
            icon={<FileSpreadsheet className="h-8 w-8 text-blue-600" />}
            title="Yield Curves"
            description="Generates detailed yield curves to visualize the term structure of interest rates."
          />
        </div>
      </div>

      {/* Model Information section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Model Information</h2>
        <p className="text-gray-600 mb-4">
          The application employs three distinct models for each maturity, each trained on specific
          features selected to maximize prediction accuracy for that particular timeframe.
        </p>

        {/* Details of each model used in the application */}
        <div className="mt-6 space-y-6">
          <ModelSection
            title="91-Day T-Bill Model"
            modelType="Linear Regression (LR)"
            modelPath="/models/lr_model_91.joblib"
            features={[
              'Yield for maturity :91 Days',
              'Yield for maturity :182 Days',
              'Yield for maturity :364 Days',
              'NCPI Headline',
              'Average Weighted New Deposit Rate(AWNDR)',
              'Standing Deposit Facility Rate(SDFR)',
              'Average Exchange Rate',
              'Yield for maturity :91 Days_pct_change',
              'Yield for maturity :364 Days_Inflation'
            ]}
          />

          <ModelSection
            title="182-Day T-Bill Model"
            modelType="Stacking Ensemble"
            modelPath="/models/stacking_model_182.joblib"
            features={[
              'Yield for maturity :91 Days',
              'Yield for maturity :182 Days',
              'Yield for maturity :364 Days',
              'Average Weighted New Deposit Rate(AWNDR)',
              'Average Exchange Rate',
              'Yield for maturity :91 Days_pct_change',
              'Yield for maturity :182 Days_lag1',
              'Yield for maturity :182 Days_pct_change',
              'Yield for maturity :182 Days_Inflation'
            ]}
          />

          <ModelSection
            title="364-Day T-Bill Model"
            modelType="Stacking Ensemble"
            modelPath="/models/stacking_model_364.joblib"
            features={[
              'Yield for maturity :182 Days',
              'Yield for maturity :364 Days',
              'NCPI Headline',
              'Standing Lending Facility Rate(SLFR)',
              'Average Exchange Rate',
              'Yield for maturity :91 Days_pct_change',
              'Yield for maturity :364 Days_lag1',
              'Yield for maturity :364 Days_pct_change',
              'Yield for maturity :364 Days_Inflation'
            ]}
          />
        </div>

        {/* Explanation of derived features used in the models */}
        <div className="mt-6">
          <h3 className="font-medium text-gray-800 mb-2">Derived Features</h3>
          <p className="text-gray-600 mb-4">
            The application automatically calculates several derived features from your inputs:
          </p>
          <ul className="list-disc pl-5 text-gray-600 space-y-1">
            <li><span className="font-medium">Percentage Change Features</span>: Measures the rate of change in yields over time</li>
            <li><span className="font-medium">Lag Features</span>: Uses previous period values to capture time-dependent patterns</li>
            <li><span className="font-medium">Inflation Adjustments</span>: Calculates real yields by adjusting for inflation</li>
          </ul>
        </div>
      </div>

      {/* Objectives section listing project goals */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Objectives</h2>
        <div className="space-y-4">
          <ObjectiveItem
            icon={<Database className="h-6 w-6 text-indigo-600" />}
            title="Integrate Economic Indicators"
            description="Combine macroeconomic and microeconomic indicators to create a comprehensive forecasting model."
          />
          <ObjectiveItem
            icon={<TrendingUp className="h-6 w-6 text-indigo-600" />}
            title="Construct Detailed Yield Curves"
            description="Create yield curves for T-Bills of various maturities, providing insights into the term structure of interest rates."
          />
          <ObjectiveItem
            icon={<Calculator className="h-6 w-6 text-indigo-600" />}
            title="Conduct Risk Analysis"
            description="Perform in-depth risk analysis of T-Bill yields, considering the volatility of economic conditions."
          />
          <ObjectiveItem
            icon={<FileSpreadsheet className="h-6 w-6 text-indigo-600" />}
            title="Develop Interactive Dashboard"
            description="Create a user-friendly, real-time interactive dashboard for visualizing and analyzing predictive model results."
          />
          <ObjectiveItem
            icon={<Lightbulb className="h-6 w-6 text-indigo-600" />}
            title="Evaluate Model Performance"
            description="Assess the performance of the hybrid model compared to existing predictive models, ensuring significant improvements."
          />
          <ObjectiveItem
            icon={<BookOpen className="h-6 w-6 text-indigo-600" />}
            title="Apply to Real-Time Data"
            description="Test the hybrid model using real-time economic data, validating its effectiveness in predicting T-Bill yields."
          />
        </div>
      </div>
    </div>
  );
};

// Props interface for FeatureCard component
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

// FeatureCard component displays a single feature with icon, title, and description
const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-blue-50 rounded-lg p-5 border border-blue-100 transition-transform duration-300 hover:scale-105">
      <div className="flex flex-col items-center text-center">
        {/* Icon for the feature */}
        <div className="mb-3">{icon}</div>
        {/* Title of the feature */}
        <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
        {/* Description of the feature */}
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

// Props interface for ModelSection component
interface ModelSectionProps {
  title: string;
  modelType: string;
  modelPath: string;
  features: string[];
}

// ModelSection component displays details about each predictive model
const ModelSection: React.FC<ModelSectionProps> = ({ title, modelType, modelPath, features }) => {
  return (
    <div className="border-l-4 border-blue-500 pl-4 py-2">
      {/* Model title */}
      <h3 className="font-medium text-gray-900">{title}</h3>
      <div className="mt-2 space-y-1 text-sm">
        {/* Model type */}
        <p><span className="text-gray-600">Model Type:</span> <span className="font-medium">{modelType}</span></p>
        {/* Path to the model file */}
        <p><span className="text-gray-600">Model Path:</span> <span className="font-medium text-blue-600">{modelPath}</span></p>
        {/* List of features used by the model */}
        <div>
          <p className="text-gray-600 mb-1">Features Used:</p>
          <ul className="list-disc pl-5 text-gray-700 text-sm">
            {features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

// Props interface for ObjectiveItem component
interface ObjectiveItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

// ObjectiveItem component displays a single objective with icon, title, and description
const ObjectiveItem: React.FC<ObjectiveItemProps> = ({ icon, title, description }) => {
  return (
    <div className="flex items-start space-x-4">
      {/* Icon container with background */}
      <div className="flex-shrink-0 bg-indigo-100 p-3 rounded-full">
        {icon}
      </div>
      {/* Objective text content */}
      <div>
        <h3 className="font-medium text-gray-900">{title}</h3>
        <p className="text-gray-600 mt-1">{description}</p>
      </div>
    </div>
  );
};

export default AboutPage;
