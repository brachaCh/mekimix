export interface FinancialData {
  id: string;
  totalIncome: number;
  totalExpenses: number;
  currentDebtAmount: number;
  incomeExpenseDifference: number;
  oneTimeDebtRepayment: number;
  monthlyDebtRepayment: number;
  differenceAfterRepayment: number;
  shortTermSavings: number;
  longTermSavings: number;
}