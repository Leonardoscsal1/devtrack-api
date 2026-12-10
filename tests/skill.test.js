import request from 'supertest';
import app from '../src/app.js';
import prisma from '../src/config/database.js';

let token;
let otherToken;
let skillId;

const testUser = {
    name: 'Teste Habilidades',
    email: 'skills@devtrack.com',
    password: 'Teste123'
};

const otherUser = {
    name: 'Outro Usuário',
    email: 'other-skills@devtrack.com',
    password: 'Teste123'
};

const skillName = 'JavaScript Teste';

async function cleanDatabase() {
    await prisma.user.deleteMany({
        where: {
            email: {
                in: [testUser.email, otherUser.email]
            }
        }
    });

    await prisma.skill.deleteMany({
        where: {
            name: skillName
        }
    });
}

async function createUserAndLogin(user) {
    const register = await request(app).post('/api/auth/register').send(user);

    expect(register.status).toBe(201);

    const login = await request(app).post('/api/auth/login').send({
        email: user.email,
        password: user.password
    });

    expect(login.status).toBe(200);

    return login.body.token;
}

beforeAll(async () => {
    await cleanDatabase();

    token = await createUserAndLogin(testUser);

    otherToken = await createUserAndLogin(otherUser);
});

beforeEach(async () => {
    await prisma.skill.deleteMany({
        where: {
            name: skillName
        }
    });

    const skill = await prisma.skill.create({
        data: {
            name: skillName,
            description: 'Habilidade utilizada nos testes.'
        }
    });

    skillId = skill.id;
});

afterAll(async () => {
    await cleanDatabase();

    await prisma.$disconnect();
});

describe('Testes de habilidades', () => {
    test('Deve cadastrar uma habilidade', async () => {
        await prisma.skill.delete({
            where: { id: skillId }
        });

        const response = await request(app)
            .post('/api/skills')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: skillName,
                description: 'Habilidade de teste.'
            });

        expect(response.status).toBe(201);
        expect(response.body.skill.name).toBe(skillName);
    });

    test('Deve listar as habilidades', async () => {
        const response = await request(app)
            .get('/api/skills')
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);

        expect(response.body).toEqual(
            expect.arrayContaining([expect.objectContaining({ id: skillId })])
        );
    });

    test('Não deve cadastrar habilidade duplicada', async () => {
        const response = await request(app)
            .post('/api/skills')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: skillName
            });

        expect(response.status).toBe(409);
    });

    test('Deve adicionar uma habilidade ao perfil', async () => {
        const response = await request(app)
            .post('/api/user-skills')
            .set('Authorization', `Bearer ${token}`)
            .send({
                skillId,
                level: 'BEGINNER'
            });

        expect(response.status).toBe(201);
        expect(response.body.userSkill.level).toBe('BEGINNER');
    });

    test('Deve atualizar o nível da habilidade', async () => {
        const created = await request(app)
            .post('/api/user-skills')
            .set('Authorization', `Bearer ${token}`)
            .send({
                skillId,
                level: 'BEGINNER'
            });

        expect(created.status).toBe(201);

        const id = created.body.userSkill.id;

        const response = await request(app)
            .put(`/api/user-skills/${id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                level: 'INTERMEDIATE'
            });

        expect(response.status).toBe(200);
        expect(response.body.userSkill.level).toBe('INTERMEDIATE');
    });

    test('Não deve aceitar nível inválido', async () => {
        const response = await request(app)
            .post('/api/user-skills')
            .set('Authorization', `Bearer ${token}`)
            .send({
                skillId,
                level: 'INVALID'
            });

        expect(response.status).toBe(400);
    });

    test('Não deve acessar habilidades sem token', async () => {
        const response = await request(app).get('/api/user-skills');

        expect(response.status).toBe(401);
    });

    test('Não deve atualizar habilidade de outro usuário', async () => {
        const created = await request(app)
            .post('/api/user-skills')
            .set('Authorization', `Bearer ${token}`)
            .send({
                skillId,
                level: 'BEGINNER'
            });

        expect(created.status).toBe(201);

        const id = created.body.userSkill.id;

        const response = await request(app)
            .put(`/api/user-skills/${id}`)
            .set('Authorization', `Bearer ${otherToken}`)
            .send({
                level: 'ADVANCED'
            });

        expect(response.status).toBe(404);
    });

    test('Deve remover habilidade do perfil', async () => {
        const created = await request(app)
            .post('/api/user-skills')
            .set('Authorization', `Bearer ${token}`)
            .send({
                skillId
            });

        expect(created.status).toBe(201);

        const id = created.body.userSkill.id;

        const response = await request(app)
            .delete(`/api/user-skills/${id}`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);

        const association = await prisma.userSkill.findUnique({
            where: { id }
        });

        expect(association).toBeNull();
    });

    test('Não deve excluir habilidade do catálogo geral', async () => {
        const response = await request(app)
            .delete(`/api/skills/${skillId}`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(403);
    });
});
