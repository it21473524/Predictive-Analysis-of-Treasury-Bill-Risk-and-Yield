interface HistoricalDataPoint {
  date: string;
  '91-day': number;
  '182-day': number;
  '364-day': number;
}

// In production, this would connect to a backend API
export const dataService = {
  // Get historical T-Bill yields
  getHistoricalData: async (): Promise<HistoricalDataPoint[]> => {
 
    const historicalData = [
      { date: '2024-10-16', '91-day': 9.32, '182-day': 9.65, '364-day': 9.95 },
      { date: '2024-10-23', '91-day': 9.32, '182-day': 9.65, '364-day': 9.95 },
      { date: '2024-10-30', '91-day': 9.35, '182-day': 9.68, '364-day': 9.95 },
      { date: '2024-11-06', '91-day': 9.37, '182-day': 9.70, '364-day': 9.95 },
      { date: '2024-11-13', '91-day': 9.35, '182-day': 9.64, '364-day': 9.88 },
      { date: '2024-11-20', '91-day': 9.30, '182-day': 9.60, '364-day': 9.78 },
      { date: '2024-11-27', '91-day': 8.73, '182-day': 8.97, '364-day': 9.08 },
      { date: '2024-12-04', '91-day': 8.73, '182-day': 8.94, '364-day': 9.08 },
      { date: '2024-12-11', '91-day': 8.69, '182-day': 8.88, '364-day': 9.07 },
      { date: '2024-12-18', '91-day': 8.66, '182-day': 8.81, '364-day': 9.02 },
      { date: '2024-12-25', '91-day': 8.62, '182-day': 8.77, '364-day': 8.96 },
      { date: '2025-01-01', '91-day': 8.62, '182-day': 8.77, '364-day': 8.96 },
      { date: '2025-01-08', '91-day': 8.56, '182-day': 8.72, '364-day': 8.94 },
      { date: '2025-01-15', '91-day': 8.47, '182-day': 8.60, '364-day': 8.90 },
      { date: '2025-01-22', '91-day': 8.33, '182-day': 8.44, '364-day': 8.80 },
      { date: '2025-01-29', '91-day': 8.62, '182-day': 8.77, '364-day': 8.96 },
      { date: '2025-02-05', '91-day': 7.93, '182-day': 8.09, '364-day': 8.47 },
      { date: '2025-02-12', '91-day': 7.79, '182-day': 8.00, '364-day': 8.43 },
      { date: '2025-02-19', '91-day': 7.69, '182-day': 7.94, '364-day': 8.42 },
      { date: '2025-02-26', '91-day': 7.61, '182-day': 7.90, '364-day': 8.36 },
      { date: '2025-03-05', '91-day': 7.57, '182-day': 7.87, '364-day': 8.35 },
      { date: '2025-03-12', '91-day': 7.53, '182-day': 7.86, '364-day': 8.34 },
      { date: '2025-03-19', '91-day': 7.50, '182-day': 7.84, '364-day': 8.25 },
      { date: '2025-03-26', '91-day': 7.50, '182-day': 7.84, '364-day': 8.25 },
      { date: '2025-04-02', '91-day': 7.59, '182-day': 7.91, '364-day': 8.31 },
      { date: '2025-04-09', '91-day': 7.59, '182-day': 7.91, '364-day': 8.31 },
      { date: '2025-04-16', '91-day': 7.59, '182-day': 7.96, '364-day': 8.31 },
      { date: '2025-04-23', '91-day': 7.59, '182-day': 7.96, '364-day': 8.31 },
      { date: '2025-04-30', '91-day': 7.62, '182-day': 7.98, '364-day': 8.29 },
      { date: '2025-05-07', '91-day': 7.65, '182-day': 7.97, '364-day': 8.30 },
      { date: '2025-05-14', '91-day': 7.65, '182-day': 7.98, '364-day': 8.30 },
      { date: '2025-05-21', '91-day': 7.65, '182-day': 7.97, '364-day': 8.29 }
    ];
    
    return historicalData;
  },
  
  // Get the latest economic indicators
  getLatestIndicators: async () => {
    // This would fetch the latest data from an API
    
    return {
      yield91: 7.65,
      yield182: 7.97,
      yield364: 8.29,
      ncpiHeadline: 2.40,
      ncpiCore: 0.50,
      ccpiHeadline: 0.90, 
      ccpiCore: 0.50,
      awdr: 7.10,
      awfdr: 8.63,
      awndr: 6.33,
      awnfdr: 6.82,
      awlr: 11.74,
      awnlr: 10.04,
      awpr: 8.47,
      awcmr: 7.75,
      sdfr: 7.25,
      slfr: 8.25,
      exchangeRate: 299.38,
      growthRate: 5.40
    };
  }
};