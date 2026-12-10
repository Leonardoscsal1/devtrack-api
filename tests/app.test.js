import request from 'supertest';
import app from '../src/app.js';

describe('Teste inicial da API', () => {
    test('Deve retornar status 200', async () => {
        const response = await request(app).get('/api');

        expect(response.status).toBe(200);

        expect(response.body.message).toBe('DevTrack API funcionando!');
    });
});
