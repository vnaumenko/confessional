export type { Conversation } from './conversations'
export type { Message } from './messages'
export type { User } from './user'

export type ReturnDatabase<T> = {
  data?: T | null
  error?: string | null
}
