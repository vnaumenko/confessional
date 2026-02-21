import type { User as TelegramUser } from '@tma.js/init-data-node'
import type { ReturnDatabase, User } from '~/types'
import { supabase } from './client'

type InitUser = (args: {
  parsedUser: TelegramUser
  characterId: string
}) => Promise<ReturnDatabase<User>>

export const initUser: InitUser = async ({ parsedUser, characterId }) => {
  const response = await supabase
    .from('users')
    .upsert({
      id: parsedUser.id,
      character: characterId,
      first_name: parsedUser.first_name,
      is_premium: parsedUser.is_premium,
      language: parsedUser.language_code,
      username: parsedUser.username,
      last_name: parsedUser.last_name,
    })
    .select()

  if (response.error) {
    return {
      error: response.error.message,
    }
  }

  const userFromDatabase = response.data[0]

  if (!userFromDatabase) {
    return {
      error: 'Ошибка инициализации пользователя',
    }
  }

  return {
    data: {
      username: userFromDatabase.username,
      character: userFromDatabase.character,
      created_at: userFromDatabase.created_at,
      firstName: userFromDatabase.first_name,
      id: userFromDatabase.id,
      isPremium: userFromDatabase.is_premium,
      language: userFromDatabase.language,
      lastName: userFromDatabase.last_name,
    },
  }
}
