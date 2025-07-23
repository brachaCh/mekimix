import { supabase } from './supabaseClient';
import type { FinancialData } from '../../../shared/src/types/FinancialData';

export const getFinancialDataById = async (financialDataId: string): Promise<FinancialData | null> => {
  const { data, error } = await supabase
    .from('financial_data')         
    .select('*')
    .eq('id', financialDataId) 
    .single();

  if (error) {
    if (error.code === 'PGRST116' || error.code === '406') {
      return null;
    }
    console.error('Error fetching financial data:', error);
    throw error;
  }

  return data as FinancialData;
};
