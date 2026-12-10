import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',

        info: {
            title: 'DevTrack API',
            version: '1.0.0',
            description:
                'API REST para gerenciamento e acompanhamento da evolução técnica de estudantes de programação.',
            contact: {
                name: 'Equipe DevTrack'
            }
        },

        servers: [
            {
                url: '/api',
                description: 'Servidor da DevTrack API'
            }
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },

        security: [
            {
                bearerAuth: []
            }
        ],

        tags: [
            { name: 'Autenticação' },
            { name: 'Usuários' },
            { name: 'Habilidades' },
            { name: 'Minhas habilidades' },
            { name: 'Projetos' },
            { name: 'Tarefas' },
            { name: 'Avaliações' },
            { name: 'Histórico' }
        ]
    },

    apis: ['./src/docs/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
