export interface FinancialData extends BaseEntity{
  total_income: number;
  total_expenses: number;
  current_debt_amount: number;
  income_expense_difference: number;
  one_time_debt_repayment: number;
  monthly_debt_repayment: number;
  difference_after_repayment: number;
  short_term_savings: number;
  long_term_savings: number;
  total_savings?:number;
  neto_balance?:number;
  meeting_id: string;
}