import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { TrendingUp } from 'lucide-react';

// Mock data for the model performance charts
const modelPerformanceData = [
  { 
    model: '91-day LR', 
    mae: 0.0332, 
    rmse: 0.0656, 
    r2: 1.0000, 
    accuracy: 92 
  },
  { 
    model: '182-day Stacking', 
    mae: 0.0155, 
    rmse: 0.0436, 
    r2:1.0000, 
    accuracy: 88 
  },
  { 
    model: '364-day Stacking', 
    mae: 0.0115, 
    rmse: 0.0332, 
    r2: 1.0000, 
    accuracy: 85 
  }
];

// Mock data for feature importance
const featureImportance91 = [
  { name: 'Yield91', importance: 0.35 },
  { name: 'Yield182', importance: 0.18 },
  { name: 'AWNDR', importance: 0.15 },
  { name: 'SDFR', importance: 0.12 },
  { name: 'ExchangeRate', importance: 0.08 },
  { name: 'NCPI', importance: 0.07 },
  { name: 'Yield91_PctChange', importance: 0.05 }
];

const featureImportance182 = [
  { name: 'Yield182', importance: 0.32 },
  { name: 'Yield91', importance: 0.20 },
  { name: 'Yield182_lag1', importance: 0.15 },
  { name: 'AWNDR', importance: 0.12 },
  { name: 'ExchangeRate', importance: 0.09 },
  { name: 'Yield182_PctChange', importance: 0.07 },
  { name: 'Yield182_Inflation', importance: 0.05 }
];

const featureImportance364 = [
  { name: 'Yield364', importance: 0.30 },
  { name: 'Yield182', importance: 0.22 },
  { name: 'Yield364_lag1', importance: 0.16 },
  { name: 'SLFR', importance: 0.11 },
  { name: 'ExchangeRate', importance: 0.09 },
  { name: 'NCPI', importance: 0.07 },
  { name: 'Yield364_PctChange', importance: 0.05 }
];

// Mock historical prediction accuracy data
const predictionAccuracyData = [
  { month: 'Jan', actual91: 7.65, predicted91: 7.75, actual182: 8.15, predicted182: 8.28, actual364: 8.45, predicted364: 8.59 },
  { month: 'Feb', actual91: 7.72, predicted91: 7.68, actual182: 8.22, predicted182: 8.18, actual364: 8.52, predicted364: 8.48 },
  { month: 'Mar', actual91: 7.81, predicted91: 7.89, actual182: 8.30, predicted182: 8.39, actual364: 8.60, predicted364: 8.71 },
  { month: 'Apr', actual91: 7.95, predicted91: 8.02, actual182: 8.45, predicted182: 8.56, actual364: 8.75, predicted364: 8.85 },
  { month: 'May', actual91: 8.10, predicted91: 8.21, actual182: 8.62, predicted182: 8.70, actual364: 8.92, predicted364: 9.02 },
  { month: 'Jun', actual91: 8.25, predicted91: 8.18, actual182: 8.78, predicted182: 8.65, actual364: 9.10, predicted364: 9.00 }
];

// ModelCard component to display individual model details
type ModelCardProps = {
  title: string;
  modelType: string;
  icon: React.ReactNode;
  metrics: {
    mae: number;
    rmse: number;
    r2: number;
  };
  color: string;
};

const ModelCard: React.FC<ModelCardProps> = ({ title, modelType, icon, metrics, color }) => {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 border-t-4 border-${color}-500`}>
      <div className="flex items-center space-x-4 mb-4">
        <div>{icon}</div>
        <h3 className={`text-xl font-semibold text-${color}-700`}>{title}</h3>
      </div>
      <p className="text-gray-700 mb-2 font-medium">{modelType}</p>
      <ul className="text-gray-600 space-y-1">
        <li><strong>MAE:</strong> {metrics.mae.toFixed(4)}</li>
        <li><strong>RMSE:</strong> {metrics.rmse.toFixed(4)}</li>
        <li><strong>R² Score:</strong> {metrics.r2.toFixed(4)}</li>
      </ul>
    </div>
  );
};

const ModelInfoPage: React.FC = () => {
  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto animate-fadeIn">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">Model Information</h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Detailed information about the machine learning models used to forecast treasury bill yields
          and their performance metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ModelCard 
          title="91-Day T-Bill Model" 
          modelType="Linear Regression"
          icon={<TrendingUp className="h-8 w-8 text-blue-600" />}
          metrics={{
           mae: 0.0332, 
           rmse: 0.0656, 
           r2: 1.0000
          }}
          color="blue"
        />
        <ModelCard 
          title="182-Day T-Bill Model" 
          modelType="Stacking Ensemble"
          icon={<TrendingUp className="h-8 w-8 text-green-600" />}
          metrics={{
             mae: 0.0155, 
             rmse: 0.0436, 
             r2:1.0000  
          }}
          color="green"
        />
        <ModelCard 
          title="364-Day T-Bill Model" 
          modelType="Stacking Ensemble"
          icon={<TrendingUp className="h-8 w-8 text-red-600" />}
          metrics={{
             mae: 0.0115, 
             rmse: 0.0332, 
             r2: 1.0000 
          }}
          color="red"
        />
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Model Performance Comparison</h2>
        <p className="text-gray-600 mb-6">
          Comparative analysis of model performance metrics across all three T-Bill maturity models.
        </p>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={modelPerformanceData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="model" />
              <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
              <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="mae" name="Mean Absolute Error" fill="#8884d8" />
              <Bar yAxisId="left" dataKey="rmse" name="Root Mean Square Error" fill="#82ca9d" />
              <Bar yAxisId="right" dataKey="r2" name="R² Score" fill="#ffc658" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Feature Importance</h2>
          <p className="text-gray-600 mb-6">
            Top features affecting the 91-day T-Bill yield prediction model.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={featureImportance91}
                layout="vertical"
                margin={{ top: 20, right: 30, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" />
                <Tooltip />
                <Bar dataKey="importance" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Feature Importance</h2>
          <p className="text-gray-600 mb-6">
            Top features affecting the 182-day T-Bill yield prediction model.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={featureImportance182}
                layout="vertical"
                margin={{ top: 20, right: 30, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" />
                <Tooltip />
                <Bar dataKey="importance" fill="#149E16" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 lg:col-span-2">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Feature Importance</h2>
          <p className="text-gray-600 mb-6">
            Top features affecting the 364-day T-Bill yield prediction model.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={featureImportance364}
                layout="vertical"
                margin={{ top: 20, right: 30, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" />
                <Tooltip />
                <Bar dataKey="importance" fill="#e0443c" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Prediction Accuracy Line Charts */}
      <div className="bg-white rounded-lg shadow-md p-6 space-y-10">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Prediction Accuracy Over Months</h2>

        {/* 91-Day T-Bill */}
        <div>
          <h3 className="font-medium text-blue-800 mb-2">91-Day T-Bill Predictions</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={predictionAccuracyData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" />
                <YAxis domain={['dataMin - 0.1', 'dataMax + 0.1']} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="actual91"
                  name="Actual 91-day"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="predicted91"
                  name="Predicted 91-day"
                  stroke="#93c5fd"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 182-Day T-Bill */}
        <div>
          <h3 className="font-medium text-green-800 mb-2">182-Day T-Bill Predictions</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={predictionAccuracyData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" />
                <YAxis domain={['dataMin - 0.1', 'dataMax + 0.1']} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="actual182"
                  name="Actual 182-day"
                  stroke="#007907"
                  strokeWidth={2}
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="predicted182"
                  name="Predicted 182-day"
                  stroke="#78ff81"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 364-Day T-Bill */}
        <div>
          <h3 className="font-medium text-red-800 mb-2">364-Day T-Bill Predictions</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={predictionAccuracyData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" />
                <YAxis domain={['dataMin - 0.1', 'dataMax + 0.1']} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="actual364"
                  name="Actual 364-day"
                  stroke="#c70c00"
                  strokeWidth={2}
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="predicted364"
                  name="Predicted 364-day"
                  stroke="#ffa6a0"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelInfoPage;
