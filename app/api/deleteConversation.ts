import { deleteConversation } from '~/database'
import type { Route } from './+types/deleteConversation'

export const action = async ({ params }: Route.ActionArgs) => {
  const id = params.id

  if (!id) {
    return
  }

  await deleteConversation({
    id,
  })

  return {
    ok: true,
  }
}
