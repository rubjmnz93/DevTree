import swaggerJsdoc from 'swagger-jsdoc'

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'DevTree API',
            version: '1.0.0',
            description: 'REST API for user registration and authentication',
        },
        servers: [
            {
                url: '/api/v1',
                description: 'API local',
            },
        ],
        tags: [
            {
                name: 'Auth',
                description: 'Authentication operations',
            },
        ],
        components: {
            schemas: {
                RegisterRequest: {
                    type: 'object',
                    required: ['handle', 'name', 'email', 'password'],
                    properties: {
                        handle: { type: 'string', example: 'johndoe' },
                        name: { type: 'string', example: 'John Doe' },
                        email: { type: 'string', format: 'email', example: 'john.doe@example.com' },
                        password: { type: 'string', format: 'password', minLength: 6, example: 'password123' },
                    },
                },
                LoginRequest: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: { type: 'string', format: 'email', example: 'john.doe@example.com' },
                        password: { type: 'string', format: 'password', example: 'password123' },
                    },
                },
                SuccessMessage: {
                    type: 'object',
                    properties: {
                        message: { type: 'string' },
                    },
                },
                ErrorMessage: {
                    type: 'object',
                    properties: {
                        error: { type: 'string' },
                    },
                },
                ValidationError: {
                    type: 'object',
                    properties: {
                        errors: {
                            type: 'array',
                            items: { type: 'object' },
                        },
                    },
                },
            },
        },
    },
    apis: ['./src/router.ts'],
}

const swaggerSpec = swaggerJsdoc(options)

export default swaggerSpec
