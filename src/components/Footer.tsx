import React from 'react';
import { TrendingUp } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-900 text-white mt-auto py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <TrendingUp className="h-6 w-6 mr-2" />
            <span className="font-semibold text-lg">T-Bill Forecast</span>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm text-blue-200">
              Advanced Treasury Bill Yield Forecasting Tool
            </p>
            <p className="text-xs text-blue-300 mt-1">
              &copy; {currentYear} Treasury Analytics. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;