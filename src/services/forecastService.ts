import axios from 'axios';
import dayjs from 'dayjs';

const API_BASE_URL = 'http://localhost:8000';

interface ForecastInput {
  yield91: number | null;
  yield182: number | null;
  yield364: number | null;
  ncpiHeadline: number | null;
  ncpiCore: number | null;
  ccpiHeadline: number | null;
  ccpiCore: number | null;
  awdr: number | null;
  awfdr: number | null;
  awndr: number | null;
  awnfdr: number | null;
  awlr: number | null;
  awnlr: number | null;
  awpr: number | null;
  awcmr: number | null;
  sdfr: number | null;
  slfr: number | null;
  exchangeRate: number | null;
  growthRate: number | null;
  forecastHorizon: number;
}

interface ChartPoint {
  date: string;
  '91-day-historical'?: number;
  '182-day-historical'?: number;
  '364-day-historical'?: number;
  '91-day-forecast'?: number;
  '182-day-forecast'?: number;
  '364-day-forecast'?: number;
}

interface ForecastResult {
  chartData: ChartPoint[];
  forecastStartDate: string;
  currentValues: {
    '91-day': number;
    '182-day': number;
    '364-day': number;
  };
  forecastValues: {
    '91-day': number;
    '182-day': number;
    '364-day': number;
  };
  changes: {
    '91-day': { value: number; direction: 'up' | 'down' | 'neutral' };
    '182-day': { value: number; direction: 'up' | 'down' | 'neutral' };
    '364-day': { value: number; direction: 'up' | 'down' | 'neutral' };
  };
  confidence: {
    '91-day': number;
    '182-day': number;
    '364-day': number;
  };
}

// Helper function to get typed direction
type Direction = 'up' | 'down' | 'neutral';

const getDirection = (predicted: number, current: number): Direction => {
  if (predicted > current) return 'up';
  if (predicted < current) return 'down';
  return 'neutral';
};

export const forecastService = {
  getForecast: async (inputs: ForecastInput): Promise<ForecastResult> => {
    try {
      if (inputs.forecastHorizon <= 0) {
        throw new Error('Forecast horizon must be greater than 0');
      }

      const response = await axios.post<{
        predictions: {
          '91-day': number;
          '182-day': number;
          '364-day': number;
        };
        confidence: {
          '91-day': number;
          '182-day': number;
          '364-day': number;
        };
      }>(`${API_BASE_URL}/api/forecast`, inputs);

      const { predictions, confidence } = response.data;

      const currentValues = {
        '91-day': inputs.yield91 ?? 0,
        '182-day': inputs.yield182 ?? 0,
        '364-day': inputs.yield364 ?? 0,
      };

      const changes = {
        '91-day': {
          value: predictions['91-day'] - currentValues['91-day'],
          direction: getDirection(predictions['91-day'], currentValues['91-day']),
        },
        '182-day': {
          value: predictions['182-day'] - currentValues['182-day'],
          direction: getDirection(predictions['182-day'], currentValues['182-day']),
        },
        '364-day': {
          value: predictions['364-day'] - currentValues['364-day'],
          direction: getDirection(predictions['364-day'], currentValues['364-day']),
        },
      };

      const chartData: ChartPoint[] = [];
      const startDate = dayjs();

      chartData.push({
        date: startDate.format('YYYY-MM-DD'),
        '91-day-historical': currentValues['91-day'],
        '182-day-historical': currentValues['182-day'],
        '364-day-historical': currentValues['364-day'],
      });

      for (let i = 1; i <= inputs.forecastHorizon; i++) {
        const forecastDate = startDate.add(i, 'month').format('YYYY-MM-DD');
        const ratio = i / inputs.forecastHorizon;

        chartData.push({
          date: forecastDate,
          '91-day-forecast': currentValues['91-day'] + changes['91-day'].value * ratio,
          '182-day-forecast': currentValues['182-day'] + changes['182-day'].value * ratio,
          '364-day-forecast': currentValues['364-day'] + changes['364-day'].value * ratio,
        });
      }

      return {
        chartData,
        forecastStartDate: startDate.format('YYYY-MM-DD'),
        currentValues,
        forecastValues: predictions,
        changes,
        confidence,
      };
    } catch (error) {
      console.error('Error generating forecast:', error);
      throw error;
    }
  },
};
