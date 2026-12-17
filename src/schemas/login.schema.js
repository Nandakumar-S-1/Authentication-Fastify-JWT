export const loginSchema = {
  schema: {
    body: {
      type: 'object',
      required: ['email', 'password'],
      properties: {
        email: {
          type: 'string',
          format: 'email',
          maxLength: 100,
        },
        password: {
          type: 'string',
          minLength: 6,
          maxLength: 50,
        },
      },
    },
  },
}
