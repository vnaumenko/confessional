import path from 'node:path'

export const loader = () =>
  Response.json({
    workspace: {
      root: path.resolve(),
      uuid: 'my-uuid-xxx',
    },
  })
