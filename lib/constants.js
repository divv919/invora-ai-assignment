// Hardcoded financial data constants
export const MONTHLY_BURN_RATE = 12758.56;
export const CASH_RUNWAY_MONTHS = 2;
export const AVERAGE_BURN_RATE = 99698.00;
export const STOCK_DIVIDEND_PERCENTAGE = 39;
export const STOCK_DIVIDEND_AMOUNT = 501225.69;

export const BURN_RATE_TREND_DATA = [
  { month: 'Sep', value: 150000 },
  { month: 'Oct', value: 120000 },
  { month: 'Nov', value: 500000 },
  { month: 'Dec', value: 80000 },
  { month: 'Jan', value: 60000 },
  { month: 'Feb', value: 20000 },
  { month: 'Mar', value: 25000 },
  { month: 'Apr', value: 30000 },
  { month: 'May', value: 35000 },
  { month: 'Jun', value: 40000 },
  { month: 'Jul', value: 45000 },
  { month: 'Aug', value: 50000 },
  { month: 'Sep', value: 12758.56 }
];

export const EXPENSE_BREAKDOWN = [
  { category: 'Stock Dividend', percentage: 39, amount: 501225.69 },
  { category: 'Operations', percentage: 25, amount: 31896.40 },
  { category: 'Marketing', percentage: 20, amount: 25517.12 },
  { category: 'Other', percentage: 16, amount: 20413.70 }
];

export const ANALYSIS_TEXT = {
  title: "Burn Rate Analysis with Runway Projections",
  introduction: "I've collected and analyzed your financial data for burn rate analysis from September 1, 2024, to September 30, 2025. Here's what I found:",
  monthlyBurnRate: `Your current monthly burn rate is ${MONTHLY_BURN_RATE.toLocaleString('sv-SE', { minimumFractionDigits: 2 })} kr per month.`,
  cashRunway: `Your cash runway is approximately ${CASH_RUNWAY_MONTHS} months, which is critical for business planning.`,
  expenseBreakdown: `Stock Dividend is your largest expense category, accounting for ${STOCK_DIVIDEND_PERCENTAGE}% of your total monthly burn rate.`,
  trendsInsights: `Your burn rate has decreased by 93% over the past 13 months. See the chart on the right for visual trends.`
};
