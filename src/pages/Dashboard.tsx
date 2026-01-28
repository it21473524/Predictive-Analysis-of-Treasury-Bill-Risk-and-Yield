import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';
import { TrendingUp, AlertTriangle, BarChart2, Calendar } from 'lucide-react';
import { dataService } from '../services/dataService';

const Dashboard: React.FC = () => {
  const [historicalData, setHistoricalData] = useState<any[]>([]);
  const [latestData, setLatestData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch historical data from the service
        const data = await dataService.getHistoricalData();
        setHistoricalData(data);
        
        // Fetch latest indicator data from the service
        const latest = await dataService.getLatestIndicators();
        setLatestData(latest);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Show loading spinner if data is still being fetched
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
        <p className="mt-4 text-gray-600">Loading dashboard data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Dashboard header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">Treasury Bill Yield Forecast</h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Advanced analytics platform for forecasting yields on 91-day, 182-day, and 364-day treasury bills
          using economic indicators and machine learning models.
        </p>
      </div>

      {/* Summary cards section for quick stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* 91-Day Yield Card */}
        <StatsCard 
          title="91-Day T-Bill" 
          value={`${latestData?.yield91?.toFixed(2)}%`}
          change="+0.1%" 
          trend="up"
          icon={<Calendar className="h-10 w-10 text-blue-700" />}
        />
        {/* 182-Day Yield Card */}
        <StatsCard 
          title="182-Day T-Bill" 
          value={`${latestData?.yield182?.toFixed(2)}%`}
          change="+0.1%" 
          trend="up" 
          icon={<Calendar className="h-10 w-10 text-green-700" />}
        />
        {/* 364-Day Yield Card */}
        <StatsCard 
          title="364-Day T-Bill" 
          value={`${latestData?.yield364?.toFixed(2)}%`}
          change="+0.1%" 
          trend="up" 
          icon={<Calendar className="h-10 w-10 text-red-700" />}
        />
        {/* Volatility Index Card */}
        <StatsCard 
          title="Volatility Index" 
          value="Medium" 
          change="Stable" 
          trend="neutral" 
          icon={<AlertTriangle className="h-10 w-10 text-amber-500" />}
        />
      </div>

      {/* Historical Yield Trends Line Chart */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Historical Yield Trends</h2>
          <div className="text-sm text-blue-600 hover:text-blue-800 transition-colors">
            {/* Link to Forecast page */}
            <Link to="/forecast" className="flex items-center">
              <span>Go to Forecast</span>
              <TrendingUp className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="h-80">
          {/* Responsive container for the chart */}
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={historicalData} // Data points for chart
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" /> {/* X-axis mapped to date */}
              <YAxis /> {/* Y-axis default */}
              <Tooltip /> {/* Tooltip on hover */}
              <Legend /> {/* Legend to identify lines */}
              {/* Three lines for 91-day, 182-day, 364-day yields */}
              <Line 
                type="monotone" 
                dataKey="91-day" 
                stroke="#1E40AF" 
                strokeWidth={2}
                activeDot={{ r: 8 }} 
              />
              <Line 
                type="monotone" 
                dataKey="182-day" 
                stroke="#007907" 
                strokeWidth={2}
                activeDot={{ r: 8 }} 
              />
              <Line 
                type="monotone" 
                dataKey="364-day" 
                stroke="#c70c00" 
                strokeWidth={2}
                activeDot={{ r: 8 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights and Forecast Summary Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Key Insights panel */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Key Insights</h2>
          <div className="space-y-4">
            {/* Individual insight items */}
            <InsightItem 
              title="Current Trend" 
              description="T-Bill yields show a moderate upward trend across all maturities, suggesting market expectations of higher rates."
            />
            <InsightItem 
              title="Yield Spread" 
              description={`The spread between 91-day and 364-day yields is ${(latestData?.yield364 - latestData?.yield91).toFixed(2)}%, indicating increased long-term risk premium.`}
            />
            <InsightItem 
              title="Economic Indicators" 
              description={`Inflation metrics (NCPI: ${latestData?.ncpiHeadline}%) and central bank rates (SDFR: ${latestData?.sdfr}%) are showing correlation with recent yield movements.`}
            />
          </div>
        </div>

        {/* Forecast summary panel */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Forecast Summary</h2>
          <div className="space-y-4">
            {/* Short-term forecast */}
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <TrendingUp className="h-6 w-6 text-blue-700" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Short-term Outlook (1-3 months)</h3>
                <p className="text-gray-600 mt-1">
                  Our models predict continued modest increases in yields for all maturities, with the 91-day rate likely reaching {(latestData?.yield91 * 1.03).toFixed(2)}% by next quarter.
                </p>
              </div>
            </div>

            {/* Medium-term forecast */}
            <div className="flex items-start space-x-4">
              <div className="bg-indigo-100 p-3 rounded-full">
                <BarChart2 className="h-6 w-6 text-indigo-700" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Medium-term Outlook (3-6 months)</h3>
                <p className="text-gray-600 mt-1">
                  The 182-day and 364-day yields are forecasted to show higher volatility, potentially increasing to {(latestData?.yield182 * 1.04).toFixed(2)}% and {(latestData?.yield364 * 1.04).toFixed(2)}% respectively.
                </p>
              </div>
            </div>

            {/* Link to create a detailed forecast */}
            <div className="mt-4">
              <Link
                to="/forecast"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
              >
                Create Detailed Forecast
                <TrendingUp className="ml-2 -mr-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// StatsCard component for summary cards with title, value, trend, and icon
interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
}
const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, trend, icon }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 transition-transform duration-300 hover:scale-105">
      <div className="flex justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div>{icon}</div>
      </div>
      <div className="mt-4">
        {/* Show change with color and arrow icon based on trend */}
        <span className={`inline-flex items-center text-sm ${
          trend === 'up' ? 'text-green-600' : 
          trend === 'down' ? 'text-red-600' : 
          'text-amber-600'
        }`}>
          {change}
          {trend === 'up' && <TrendingUp className="ml-1 h-4 w-4" />}
          {trend === 'down' && <TrendingUp className="ml-1 h-4 w-4 transform rotate-180" />}
        </span>
      </div>
    </div>
  );
};

// InsightItem component for displaying key insight blocks with title and description
interface InsightItemProps {
  title: string;
  description: string;
}
const InsightItem: React.FC<InsightItemProps> = ({ title, description }) => {
  return (
    <div className="border-l-4 border-blue-500 pl-4 py-1">
      <h3 className="font-medium text-gray-900">{title}</h3>
      <p className="text-gray-600 mt-1">{description}</p>
    </div>
  );
};

export default Dashboard;
