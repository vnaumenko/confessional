import type { Message } from '~/types'
import { supabase } from './client'

type GetMessages = (args: {
  userId: number
  conversationId: string
}) => Promise<{
  data?: Message[]
  error?: string
}>

export const getMessages: GetMessages = async (args) => {
  const response = await supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', args.conversationId)
    .eq('user_id', args.userId)
    .order('created_at', { ascending: true })

  if (response.error) {
    return { error: response.error.message }
  }

  return {
    data: response.data.reduce<Message[]>((acc, message) => {
      if (message.content && message.conversation_id && message.user_id) {
        acc.push({
          id: message.id,
          content: message.content,
          isAssistant: message.is_assistant,
          conversationId: message.conversation_id,
          userId: message.user_id,
          createdAt: message.created_at,
        })
      }

      return acc
    }, []),
  }
}

type SaveMessage = (args: {
  userId: number
  content: string
  conversationId: string
  isAssistant: boolean
}) => Promise<{
  data?: Message
  error?: string | null
}>

export const saveMessage: SaveMessage = async (args) => {
  const response = await supabase
    .from('messages')
    .insert({
      user_id: args.userId,
      content: args.content,
      conversation_id: args.conversationId,
      is_assistant: args.isAssistant,
    })
    .select()
    .single()

  if (response.error) {
    return { error: response.error.message }
  }

  if (!response.data.content || !response.data.conversation_id) {
    return { error: 'Сообщение не сохранено' }
  }

  return {
    data: {
      id: response.data.id,
      content: response.data.content,
      isAssistant: response.data.is_assistant,
      conversationId: response.data.conversation_id,
      userId: response.data.user_id,
      createdAt: response.data.created_at,
    },
  }
}
