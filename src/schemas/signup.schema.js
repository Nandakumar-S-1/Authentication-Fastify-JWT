export const signupSchema = {
  schema: {
    body: {
      type: 'object',
      required: ['name', 'email', 'password'],
      properties: {
        name: {
          type: 'string',
          minLength: 3,
          maxLength: 50,
        },
        email: {
          type: 'string',
          format: 'email',
          maxLength: 100,
        },
        password: {
          type: 'string',
          minLength: 6,
          maxLength: 72,
        },
      },
    },
  },
}
