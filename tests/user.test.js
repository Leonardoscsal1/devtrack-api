import request from 'supertest';
import app from '../src/app.js';
import prisma from '../src/config/database.js';

const testUser = {
    name: 'Usuário Teste',
    email: 'teste@devtrack.com',
    password: 'Teste123'
};

beforeEach(async () => {
    await prisma.user.deleteMany({
        where: {
            email: testUser.email
        }
    });
});

afterAll(async () => {
    await prisma.user.deleteMany({
        where: {
            email: testUser.email
        }
    });

    await prisma.$disconnect();
});

describe('Testes de usuários e autenticação', () => {
    test('Deve cadastrar um usuário', async () => {
        const response = await request(app).post('/api/auth/register').send(testUser);

        expect(response.status).toBe(201);
        expect(response.body.user.email).toBe(testUser.email);
        expect(response.body.user.password).toBeUndefined();
    });

    test('Não deve cadastrar um e-mail duplicado', async () => {
        await request(app).post('/api/auth/register').send(testUser);

        const response = await request(app).post('/api/auth/register').send(testUser);

        expect(response.status).toBe(409);
    });

    test('Não deve cadastrar dados inválidos', async () => {
        const response = await request(app).post('/api/auth/register').send({
            name: 'A',
            email: 'invalido',
            password: '123'
        });

        expect(response.status).toBe(400);
    });

    test('Deve realizar login corretamente', async () => {
        await request(app).post('/api/auth/register').send(testUser);

        const response = await request(app).post('/api/auth/login').send({
            email: testUser.email,
            password: testUser.password
        });

        expect(response.status).toBe(200);
        expect(response.body.token).toBeDefined();
    });

    test('Não deve realizar login com senha incorreta', async () => {
        await request(app).post('/api/auth/register').send(testUser);

        const response = await request(app).post('/api/auth/login').send({
            email: testUser.email,
            password: 'SenhaErrada'
        });

        expect(response.status).toBe(401);
    });

    test('Não deve acessar o perfil sem token', async () => {
        const response = await request(app).get('/api/users/me');

        expect(response.status).toBe(401);
    });

    test('Deve acessar o perfil com token válido', async () => {
        await request(app).post('/api/auth/register').send(testUser);

        const login = await request(app).post('/api/auth/login').send({
            email: testUser.email,
            password: testUser.password
        });

        const response = await request(app)
            .get('/api/users/me')
            .set('Authorization', `Bearer ${login.body.token}`);

        expect(response.status).toBe(200);
        expect(response.body.email).toBe(testUser.email);
        expect(response.body.password).toBeUndefined();
    });
});
