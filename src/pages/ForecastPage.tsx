import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp, AlertTriangle, ArrowRight, RefreshCw, FileDown } from 'lucide-react';

// Service imports
import { forecastService } from '../services/forecastService';
import { dataService } from '../services/dataService';
import InputForm from '../components/InputForm';



const ForecastPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [initialDataLoading, setInitialDataLoading] = useState(true);
  const [forecastData, setForecastData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [latestData, setLatestData] = useState<any>(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        // Fetch latest indicators to pre-populate the form
        const latest = await dataService.getLatestIndicators();
        setLatestData(latest);
      } catch (err) {
        console.error('Error fetching initial data:', err);
      } finally {
        setInitialDataLoading(false);
      }
    };
    
    fetchInitialData();
  }, []);

  const handleSubmit = async (formData: any) => {
    setLoading(true);
    setError(null);
    
    try {
      // Call the forecast service to get predictions
      const result = await forecastService.getForecast(formData);
      setForecastData(result);
    } catch (err) {
      setError('Error generating forecast. Please check your inputs and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForecastData(null);
    setError(null);
  };

  const handleExport = () => {
    if (!forecastData) return;

    // Format the data for export
    const exportData = {
      metadata: {
        generatedAt: new Date().toISOString(),
        forecastHorizon: '3 months',
      },
      currentValues: forecastData.currentValues,
      forecastValues: forecastData.forecastValues,
      changes: forecastData.changes,
      confidence: forecastData.confidence,
      chartData: forecastData.chartData
    };

    // Create JSON file for download
    const jsonString = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    // Create a download link
    const link = document.createElement('a');
    link.href = url;
    link.download = `tbill-forecast-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    
    // Clean up
    URL.revokeObjectURL(url);
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">Treasury Bill Yield Forecast</h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Enter the latest economic indicators to generate forecasts for 91-day, 182-day, and 364-day T-Bill yields.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Input Parameters</h2>
            {initialDataLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700"></div>
              </div>
            ) : (
              <InputForm 
                onSubmit={handleSubmit} 
                isLoading={loading} 
                latestData={latestData}
              />
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Forecast Results</h2>
              {forecastData && (
                <div className="flex space-x-2">
                  <button
                    onClick={handleExport}
                    className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <FileDown className="mr-1 h-4 w-4" />
                    Export
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <RefreshCw className="mr-1 h-4 w-4" />
                    Reset
                  </button>
                </div>
              )}
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {loading ? (
              <div className="flex flex-col items-center justify-center h-80">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
                <p className="mt-4 text-gray-600">Generating forecast...</p>
              </div>
            ) : forecastData ? (
              <div className="space-y-6">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={forecastData.chartData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" />
                      <YAxis domain={['auto', 'auto']} />
                      <Tooltip />
                      <Legend />
                      <ReferenceLine x={forecastData.forecastStartDate} stroke="#666" strokeDasharray="3 3" label={{ value: 'Forecast Start', position: 'insideTopRight' }} />
                      <Line 
                        type="monotone" 
                        dataKey="91-day-historical" 
                        name="91-day (Historical)" 
                        stroke="#1E40AF" 
                        strokeWidth={2}
                        dot={{ r: 1 }}
                        activeDot={{ r: 8 }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="182-day-historical" 
                        name="182-day (Historical)" 
                        stroke="#007907" 
                        strokeWidth={2}
                        dot={{ r: 1 }}
                        activeDot={{ r: 8 }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="364-day-historical" 
                        name="364-day (Historical)" 
                        stroke="#7C3AED" 
                        strokeWidth={2}
                        dot={{ r: 1 }}
                        activeDot={{ r: 8 }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="91-day-forecast" 
                        name="91-day (Forecast)" 
                        stroke="#1E40AF" 
                        strokeWidth={3}
                        strokeDasharray="5 5"
                        activeDot={{ r: 8 }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="182-day-forecast" 
                        name="182-day (Forecast)" 
                        stroke="#007907" 
                        strokeWidth={3}
                        strokeDasharray="5 5"
                        activeDot={{ r: 8 }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="364-day-forecast" 
                        name="364-day (Forecast)" 
                        stroke="#c70c00" 
                        strokeWidth={3}
                        strokeDasharray="5 5"
                        activeDot={{ r: 8 }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <ForecastCard 
                    title="91-Day T-Bill" 
                    currentValue={forecastData.currentValues['91-day']}
                    forecastValue={forecastData.forecastValues['91-day']}
                    change={forecastData.changes['91-day']}
                    confidence={forecastData.confidence['91-day']}
                    color="blue"
                  />
                  <ForecastCard 
                    title="182-Day T-Bill" 
                    currentValue={forecastData.currentValues['182-day']}
                    forecastValue={forecastData.forecastValues['182-day']}
                    change={forecastData.changes['182-day']}
                    confidence={forecastData.confidence['182-day']}
                    color="green"
                  />
                  <ForecastCard 
                    title="364-Day T-Bill" 
                    currentValue={forecastData.currentValues['364-day']}
                    forecastValue={forecastData.forecastValues['364-day']}
                    change={forecastData.changes['364-day']}
                    confidence={forecastData.confidence['364-day']}
                    color="red"
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <h3 className="font-medium text-blue-900 mb-2">Forecast Insights</h3>
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-700">
                      <span className="font-medium">Yield Curve Shape:</span> {' '}
                      {forecastData.forecastValues['364-day'] - forecastData.forecastValues['91-day'] > 0.5 
                        ? 'The yield curve maintains a normal upward slope, indicating market expectations of higher future interest rates.'
                        : 'The yield curve is relatively flat, suggesting uncertainty about future economic growth.'}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Volatility Assessment:</span> {' '}
                      {Math.max(
                        Math.abs(forecastData.changes['91-day'].value),
                        Math.abs(forecastData.changes['182-day'].value),
                        Math.abs(forecastData.changes['364-day'].value)
                      ) > 0.3
                        ? 'Forecasted yields show significant volatility, suggesting increased market uncertainty.'
                        : 'Yields are expected to remain relatively stable in the forecast period.'}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Risk Assessment:</span> {' '}
                      {Math.min(
                        forecastData.confidence['91-day'],
                        forecastData.confidence['182-day'],
                        forecastData.confidence['364-day']
                      ) < 80
                        ? 'Higher prediction uncertainty suggests increased investment risk.'
                        : 'Prediction confidence is high, indicating lower investment risk.'}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-80 text-gray-500">
                <TrendingUp className="h-16 w-16 mb-4 text-gray-300" />
                <p className="text-lg">Enter the economic indicators to generate your forecast</p>
                <p className="text-sm mt-2">Results will appear here</p>
                <div className="mt-8">
                  <ArrowRight className="h-8 w-8 text-blue-300 animate-pulse" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ForecastCardProps {
  title: string;
  currentValue: number;
  forecastValue: number;
  change: { value: number; direction: 'up' | 'down' | 'neutral' };
  confidence: number;
  color: 'blue' | 'green' | 'red';
}

const ForecastCard: React.FC<ForecastCardProps> = ({ 
  title, 
  currentValue, 
  forecastValue, 
  change, 
  confidence,
  color
}) => {
  const colorClasses = {
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      accent: 'text-blue-700',
      bar: 'bg-blue-600'
    },
    green: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      accent: 'text-green-700',
      bar: 'bg-green-600'
    },
    red: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      accent: 'text-red-700',
      bar: 'bg-red-600'
    }
  };
  
  const selectedColor = colorClasses[color];

  return (
    <div className={`${selectedColor.bg} border ${selectedColor.border} rounded-lg p-4`}>
      <h3 className={`font-semibold ${selectedColor.accent}`}>{title}</h3>
      
      <div className="mt-2 flex justify-between items-baseline">
        <div className="text-sm text-gray-500">Current</div>
        <div className="text-lg font-bold">{currentValue.toFixed(2)}%</div>
      </div>
      
      <div className="mt-1 flex justify-between items-baseline">
        <div className="text-sm text-gray-500">Forecast</div>
        <div className="text-xl font-bold">{forecastValue.toFixed(2)}%</div>
      </div>
      
      <div className="mt-2 flex items-center">
        <span className={`text-sm ${
          change.direction === 'up' ? 'text-red-600' : 
          change.direction === 'down' ? 'text-green-600' : 
          'text-gray-600'
        } flex items-center`}>
          {change.value > 0 ? '+' : ''}{change.value.toFixed(2)}%
          {change.direction === 'up' && <TrendingUp className="ml-1 h-3 w-3" />}
          {change.direction === 'down' && <TrendingUp className="ml-1 h-3 w-3 transform rotate-180" />}
        </span>
        <span className="text-xs text-gray-500 ml-auto">
          Confidence: {confidence.toFixed(0)}%
        </span>
      </div>
      
      <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
        <div 
          className={`h-1.5 rounded-full ${selectedColor.bar}`}
          style={{ width: `${confidence}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ForecastPage;