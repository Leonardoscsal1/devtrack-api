import request from 'supertest';
import app from '../src/app.js';

describe('Testes da documentação Swagger', () => {
    test('Deve disponibilizar a interface Swagger', async () => {
        const response = await request(app).get('/api/docs/');

        expect(response.status).toBe(200);

        expect(response.text).toContain('Swagger UI');
    });

    test('Deve retornar a documentação OpenAPI', async () => {
        const response = await request(app).get('/api/docs.json');

        expect(response.status).toBe(200);

        expect(response.body.openapi).toBe('3.0.0');

        expect(response.body.info.title).toBe('DevTrack API');
    });

    test('Deve documentar as principais rotas', async () => {
        const response = await request(app).get('/api/docs.json');

        const paths = response.body.paths;

        expect(paths).toHaveProperty('/auth/register');

        expect(paths).toHaveProperty('/auth/login');

        expect(paths).toHaveProperty('/users/me');

        expect(paths).toHaveProperty('/skills');

        expect(paths).toHaveProperty('/projects');

        expect(paths).toHaveProperty('/evaluations');

        expect(paths).toHaveProperty('/history/summary');
    });

    test('Deve possuir autenticação JWT documentada', async () => {
        const response = await request(app).get('/api/docs.json');

        const security = response.body.components.securitySchemes.bearerAuth;

        expect(security.type).toBe('http');

        expect(security.scheme).toBe('bearer');

        expect(security.bearerFormat).toBe('JWT');
    });

    test('Deve documentar o upload de arquivos', async () => {
        const response = await request(app).get('/api/docs.json');

        const upload = response.body.paths['/users/avatar'].post;

        const content = upload.requestBody.content;

        expect(content).toHaveProperty('multipart/form-data');

        expect(content['multipart/form-data'].schema.properties.image.format).toBe('binary');
    });
});
