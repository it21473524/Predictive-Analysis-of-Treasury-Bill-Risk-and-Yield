import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: any) => void;
  isLoading: boolean;
  latestData?: any;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading, latestData }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>('yields');
  const [formData, setFormData] = useState({
    // Basic yield inputs
    yield91: '',
    yield182: '',
    yield364: '',
    
    // Economic indicators
    ncpiHeadline: '',
    ncpiCore: '',
    ccpiHeadline: '',
    ccpiCore: '',
    
    // Interest rates
    awdr: '',
    awfdr: '',
    awndr: '',
    awnfdr: '',
    awlr: '',
    awnlr: '',
    awpr: '',
    awcmr: '',
    sdfr: '',
    slfr: '',
    
    // Other indicators
    exchangeRate: '',
    growthRate: '',
    
    // Forecast horizon (in months)
    forecastHorizon: '3'
  });

  useEffect(() => {
    if (latestData) {
      // Prepopulate form with latest data if available
      setFormData(prevData => ({
        ...prevData,
        yield91: latestData.yield91?.toString() || '',
        yield182: latestData.yield182?.toString() || '',
        yield364: latestData.yield364?.toString() || '',
        ncpiHeadline: latestData.ncpiHeadline?.toString() || '',
        ncpiCore: latestData.ncpiCore?.toString() || '',
        ccpiHeadline: latestData.ccpiHeadline?.toString() || '',
        ccpiCore: latestData.ccpiCore?.toString() || '',
        awdr: latestData.awdr?.toString() || '',
        awfdr: latestData.awfdr?.toString() || '',
        awndr: latestData.awndr?.toString() || '',
        awnfdr: latestData.awnfdr?.toString() || '',
        awlr: latestData.awlr?.toString() || '',
        awnlr: latestData.awnlr?.toString() || '',
        awpr: latestData.awpr?.toString() || '',
        awcmr: latestData.awcmr?.toString() || '',
        sdfr: latestData.sdfr?.toString() || '',
        slfr: latestData.slfr?.toString() || '',
        exchangeRate: latestData.exchangeRate?.toString() || '',
        growthRate: latestData.growthRate?.toString() || ''
      }));
    }
  }, [latestData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Convert string values to numbers before submitting
    const numericFormData = Object.entries(formData).reduce((acc, [key, value]) => {
      acc[key] = key === 'forecastHorizon' ? parseInt(value || '3', 10) : value === '' ? null : parseFloat(value);
      return acc;
    }, {} as Record<string, number | null>);
    
    onSubmit(numericFormData);
  };

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Current Yields Section */}
      <div className="border border-blue-200 rounded-md overflow-hidden bg-white">
        <button 
          type="button"
          onClick={() => toggleSection('yields')}
          className="w-full px-4 py-3 flex justify-between items-center bg-blue-50 hover:bg-blue-100 transition-colors"
        >
          <h3 className="font-medium text-blue-900">Current T-Bill Yields</h3>
          {expandedSection === 'yields' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        {expandedSection === 'yields' && (
          <div className="p-4 space-y-3">
            <div>
              <label htmlFor="yield91" className="block text-sm font-medium text-gray-700">
                91-Day Yield (%)
              </label>
              <input
                type="number"
                step="0.01"
                id="yield91"
                name="yield91"
                value={formData.yield91}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                placeholder="e.g., 7.65"
              />
            </div>
            <div>
              <label htmlFor="yield182" className="block text-sm font-medium text-gray-700">
                182-Day Yield (%)
              </label>
              <input
                type="number"
                step="0.01"
                id="yield182"
                name="yield182"
                value={formData.yield182}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                placeholder="e.g., 7.97"
              />
            </div>
            <div>
              <label htmlFor="yield364" className="block text-sm font-medium text-gray-700">
                364-Day Yield (%)
              </label>
              <input
                type="number"
                step="0.01"
                id="yield364"
                name="yield364"
                value={formData.yield364}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                placeholder="e.g., 8.29"
              />
            </div>
          </div>
        )}
      </div>

      {/* Price Indices Section */}
      <div className="border border-blue-200 rounded-md overflow-hidden bg-white">
        <button 
          type="button"
          onClick={() => toggleSection('indices')}
          className="w-full px-4 py-3 flex justify-between items-center bg-blue-50 hover:bg-blue-100 transition-colors"
        >
          <h3 className="font-medium text-blue-900">Price Indices</h3>
          {expandedSection === 'indices' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        {expandedSection === 'indices' && (
          <div className="p-4 space-y-3">
            <div>
              <label htmlFor="ncpiHeadline" className="block text-sm font-medium text-gray-700 flex items-center">
                NCPI Headline
                <span className="ml-1 text-gray-500 inline-flex items-center" title="National Consumer Price Index">
                  <Info size={14} />
                </span>
              </label>
              <input
                type="number"
                step="0.01"
                id="ncpiHeadline"
                name="ncpiHeadline"
                value={formData.ncpiHeadline}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                placeholder="e.g., 2.4"
              />
            </div>
            <div>
              <label htmlFor="ncpiCore" className="block text-sm font-medium text-gray-700">
                NCPI Core
              </label>
              <input
                type="number"
                step="0.01"
                id="ncpiCore"
                name="ncpiCore"
                value={formData.ncpiCore}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                placeholder="e.g., 0.5"
              />
            </div>
            <div>
              <label htmlFor="ccpiHeadline" className="block text-sm font-medium text-gray-700 flex items-center">
                CCPI Headline
                <span className="ml-1 text-gray-500 inline-flex items-center" title="Colombo Consumer Price Index">
                  <Info size={14} />
                </span>
              </label>
              <input
                type="number"
                step="0.01"
                id="ccpiHeadline"
                name="ccpiHeadline"
                value={formData.ccpiHeadline}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                placeholder="e.g., 0.9"
              />
            </div>
            <div>
              <label htmlFor="ccpiCore" className="block text-sm font-medium text-gray-700">
                CCPI Core
              </label>
              <input
                type="number"
                step="0.01"
                id="ccpiCore"
                name="ccpiCore"
                value={formData.ccpiCore}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                placeholder="e.g., 0.5"
              />
            </div>
          </div>
        )}
      </div>

      {/* Interest Rates Section */}
      <div className="border border-blue-200 rounded-md overflow-hidden bg-white">
        <button 
          type="button"
          onClick={() => toggleSection('rates')}
          className="w-full px-4 py-3 flex justify-between items-center bg-blue-50 hover:bg-blue-100 transition-colors"
        >
          <h3 className="font-medium text-blue-900">Interest Rates</h3>
          {expandedSection === 'rates' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        {expandedSection === 'rates' && (
          <div className="p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="awndr" className="block text-sm font-medium text-gray-700">
                  AWNDR (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="awndr"
                  name="awndr"
                  value={formData.awndr}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                  placeholder="e.g., 6.33"
                />
              </div>
              <div>
                <label htmlFor="sdfr" className="block text-sm font-medium text-gray-700">
                  SDFR (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="sdfr"
                  name="sdfr"
                  value={formData.sdfr}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                  placeholder="e.g., 7.25"
                />
              </div>
              <div>
                <label htmlFor="slfr" className="block text-sm font-medium text-gray-700">
                  SLFR (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="slfr"
                  name="slfr"
                  value={formData.slfr}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                  placeholder="e.g., 8.25"
                />
              </div>
              <div>
                <label htmlFor="awdr" className="block text-sm font-medium text-gray-700">
                  AWDR (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="awdr"
                  name="awdr"
                  value={formData.awdr}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                  placeholder="e.g., 7.10"
                />
              </div>
              <div>
                <label htmlFor="awfdr" className="block text-sm font-medium text-gray-700">
                  AWFDR (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="awfdr"
                  name="awfdr"
                  value={formData.awfdr}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                  placeholder="e.g., 8.63"
                />
              </div>
              <div>
                <label htmlFor="awnfdr" className="block text-sm font-medium text-gray-700">
                  AWNFDR (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="awnfdr"
                  name="awnfdr"
                  value={formData.awnfdr}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                  placeholder="e.g., 6.82"
                />
              </div>
              <div>
                <label htmlFor="awlr" className="block text-sm font-medium text-gray-700">
                  AWLR (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="awlr"
                  name="awlr"
                  value={formData.awlr}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                  placeholder="e.g., 11.74"
                />
              </div>
              <div>
                <label htmlFor="awnlr" className="block text-sm font-medium text-gray-700">
                  AWNLR (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="awnlr"
                  name="awnlr"
                  value={formData.awnlr}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                  placeholder="e.g., 10.04"
                />
              </div>
              <div>
                <label htmlFor="awpr" className="block text-sm font-medium text-gray-700">
                  AWPR (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="awpr"
                  name="awpr"
                  value={formData.awpr}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                  placeholder="e.g., 8.47"
                />
              </div>
              <div>
                <label htmlFor="awcmr" className="block text-sm font-medium text-gray-700">
                  AWCMR (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="awcmr"
                  name="awcmr"
                  value={formData.awcmr}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                  placeholder="e.g., 7.75"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Other Indicators Section */}
      <div className="border border-blue-200 rounded-md overflow-hidden bg-white">
        <button 
          type="button"
          onClick={() => toggleSection('other')}
          className="w-full px-4 py-3 flex justify-between items-center bg-blue-50 hover:bg-blue-100 transition-colors"
        >
          <h3 className="font-medium text-blue-900">Other Indicators</h3>
          {expandedSection === 'other' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        {expandedSection === 'other' && (
          <div className="p-4 space-y-3">
            <div>
              <label htmlFor="exchangeRate" className="block text-sm font-medium text-gray-700">
                Average Exchange Rate (LKR/USD)
              </label>
              <input
                type="number"
                step="0.01"
                id="exchangeRate"
                name="exchangeRate"
                value={formData.exchangeRate}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                placeholder="e.g., 299.38"
              />
            </div>
            <div>
              <label htmlFor="growthRate" className="block text-sm font-medium text-gray-700">
                Growth Rate (%)
              </label>
              <input
                type="number"
                step="0.01"
                id="growthRate"
                name="growthRate"
                value={formData.growthRate}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                placeholder="e.g., 5.4"
              />
            </div>
          </div>
        )}
      </div>

      {/* Forecast Settings Section */}
      <div className="border border-blue-200 rounded-md overflow-hidden bg-white">
        <button 
          type="button"
          onClick={() => toggleSection('settings')}
          className="w-full px-4 py-3 flex justify-between items-center bg-blue-50 hover:bg-blue-100 transition-colors"
        >
          <h3 className="font-medium text-blue-900">Forecast Settings</h3>
          {expandedSection === 'settings' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        {expandedSection === 'settings' && (
          <div className="p-4 space-y-3">
            <div>
              <label htmlFor="forecastHorizon" className="block text-sm font-medium text-gray-700">
                Forecast Horizon (months)
              </label>
              <select
                id="forecastHorizon"
                name="forecastHorizon"
                value={formData.forecastHorizon}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
              >
                <option value="1">1 month</option>
                <option value="3">3 months</option>
                <option value="6">6 months</option>
                <option value="12">12 months</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full inline-flex justify-center items-center px-4 py-3 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
            isLoading 
              ? 'bg-blue-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
          } transition-colors duration-200`}
        >
          {isLoading ? (
            <>
              <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
              Generating Forecast...
            </>
          ) : (
            'Generate Forecast'
          )}
        </button>
      </div>
    </form>
  );
};

export default InputForm;