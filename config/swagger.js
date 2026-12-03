import swaggerJSDoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Task Manager API',
            description: 'Task Manager application',
            version: '1.0.0',
        },
        components: {
            securitySchemes: {
                basicAuth: {
                    type: 'http',
                    scheme: 'basic',
                },
            },
            schemas: {
                Task: {
                    type: 'object',
                    properties: {
                        _id: {
                            type: 'string',
                            example: '6b1060a6daf26a1b180396a5',
                        },
                        description: {
                            type: 'string',
                            example: 'Buy a book',
                        },
                        completed: {
                            type: 'boolean',
                            example: false,
                        },
                        createdBy: {
                            type: 'string',
                            example: '6b10587413ed023ab7e296ab',
                        },
                    },
                },
            },
        },
        security: [
            {
                basicAuth: [],
            },
        ],
    },
    apis: ['./docs/*.yaml', './routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;