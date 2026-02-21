import type { PostgrestError } from '@supabase/supabase-js';
import { supabase } from './client';
import type { Database } from './types';

type CreateTransaction = (
  id: string,
  userId: number,
) => Promise<{
  data: Database['public']['Tables']['transactions']['Row'] | null;
  error: PostgrestError | null;
}>;

export const createTransaction: CreateTransaction = async (id, userId) => {
  const { data, error } = await supabase
    .from('transactions')
    .insert({
      id,
      user_id: userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      status: 'init',
      amount: 1,
    })
    .select()
    .single();

  return { data, error };
};

type ApproveTransaction = (
  id: string,
  telegramPaymentChargeId: string,
) => Promise<{
  data: Database['public']['Tables']['transactions']['Row'] | null;
  error: PostgrestError | null;
}>;

export const approveTransaction: ApproveTransaction = async (
  id,
  telegramPaymentChargeId,
) => {
  const { data, error } = await supabase
    .from('transactions')
    .update({
      status: 'paid',
      telegram_transaction_id: telegramPaymentChargeId,
    })
    .eq('id', id)
    .select()
    .single();

  return { data, error };
};
