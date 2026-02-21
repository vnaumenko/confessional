import type { Conversation, ReturnDatabase } from '~/types';
import { supabase } from './client';

type CreateConversation = (args: {
  userId: number;
  title: string;
}) => Promise<ReturnDatabase<Conversation>>;

export const createConversation: CreateConversation = async ({
  userId,
  title,
}) => {
  const response = await supabase
    .from('conversations')
    .insert({
      user_id: userId,
      title: title,
    })
    .select()
    .single();

  if (response.error) {
    return {
      error: response.error.message,
    };
  }

  if (!response.data.user_id) {
    return {
      error: 'User ID не найден',
    };
  }

  return {
    data: {
      id: response.data.id,
      createdAt: response.data.created_at,
      userId: response.data.user_id,
      title: response.data.title,
    },
  };
};

type DeleteConversation = (args: { id: string }) => Promise<void>;

export const deleteConversation: DeleteConversation = async ({ id }) => {
  await supabase.from('conversations').delete().eq('id', id);
};

type DeleteAllConversations = (args: { userId: number }) => Promise<void>;

export const deleteAllConversations: DeleteAllConversations = async ({
  userId,
}) => {
  await supabase.from('conversations').delete().eq('user_id', userId);
};

type GetConversations = (
  userId: number,
) => Promise<ReturnDatabase<Conversation[]>>;

export const getConversations: GetConversations = async (userId) => {
  const response = await supabase
    .from('conversations')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (response.error) {
    return {
      error: response.error.message,
    };
  }

  return {
    data: response.data.reduce<Conversation[]>((acc, conversation) => {
      if (!conversation.user_id) {
        return acc;
      }

      acc.push({
        id: conversation.id,
        createdAt: conversation.created_at,
        userId: conversation.user_id,
        title: conversation.title,
      });

      return acc;
    }, []),
  };
};
