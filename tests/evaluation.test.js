import request from 'supertest';
import app from '../src/app.js';
import prisma from '../src/config/database.js';

let token;
let otherToken;
let userId;
let skillId;

const skillName = 'Habilidade Avaliação Teste';

const testUser = {
    name: 'Teste Avaliações',
    email: 'evaluations@devtrack.com',
    password: 'Teste123'
};

const otherUser = {
    name: 'Outro Usuário',
    email: 'other-evaluations@devtrack.com',
    password: 'Teste123'
};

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

async function createEvaluation(score = 5) {
    const response = await request(app)
        .post('/api/evaluations')
        .set('Authorization', `Bearer ${token}`)
        .send({
            skillId,
            score,
            feedback: 'Avaliação de teste.'
        });

    expect(response.status).toBe(201);

    return response.body.evaluation;
}

beforeAll(async () => {
    await cleanDatabase();

    token = await createUserAndLogin(testUser);

    otherToken = await createUserAndLogin(otherUser);

    const user = await prisma.user.findUnique({
        where: {
            email: testUser.email
        }
    });

    userId = user.id;

    const skill = await prisma.skill.create({
        data: {
            name: skillName
        }
    });

    skillId = skill.id;

    await prisma.userSkill.create({
        data: {
            userId,
            skillId,
            level: 'BEGINNER'
        }
    });
});

beforeEach(async () => {
    await prisma.evaluation.deleteMany({
        where: {
            userId
        }
    });
});

afterAll(async () => {
    await cleanDatabase();

    await prisma.$disconnect();
});

describe('Testes de avaliações', () => {
    test('Deve cadastrar uma avaliação', async () => {
        const evaluation = await createEvaluation(7);

        expect(evaluation.score).toBe(7);
        expect(evaluation.skillId).toBe(skillId);
    });

    test('Deve listar avaliações do usuário', async () => {
        await createEvaluation(5);
        await createEvaluation(8);

        const response = await request(app)
            .get('/api/evaluations')
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(2);
    });

    test('Deve buscar avaliação pelo ID', async () => {
        const evaluation = await createEvaluation();

        const response = await request(app)
            .get(`/api/evaluations/${evaluation.id}`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body.id).toBe(evaluation.id);
    });

    test('Não deve aceitar nota maior que 10', async () => {
        const response = await request(app)
            .post('/api/evaluations')
            .set('Authorization', `Bearer ${token}`)
            .send({
                skillId,
                score: 11
            });

        expect(response.status).toBe(400);
    });

    test('Não deve aceitar nota negativa', async () => {
        const response = await request(app)
            .post('/api/evaluations')
            .set('Authorization', `Bearer ${token}`)
            .send({
                skillId,
                score: -1
            });

        expect(response.status).toBe(400);
    });

    test('Não deve avaliar habilidade fora do perfil', async () => {
        const response = await request(app)
            .post('/api/evaluations')
            .set('Authorization', `Bearer ${otherToken}`)
            .send({
                skillId,
                score: 8
            });

        expect(response.status).toBe(400);
    });

    test('Deve atualizar uma avaliação', async () => {
        const evaluation = await createEvaluation(5);

        const response = await request(app)
            .put(`/api/evaluations/${evaluation.id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                score: 9
            });

        expect(response.status).toBe(200);
        expect(response.body.evaluation.score).toBe(9);
    });

    test('Não deve atualizar avaliação de outro usuário', async () => {
        const evaluation = await createEvaluation();

        const response = await request(app)
            .put(`/api/evaluations/${evaluation.id}`)
            .set('Authorization', `Bearer ${otherToken}`)
            .send({
                score: 10
            });

        expect(response.status).toBe(404);
    });

    test('Deve excluir uma avaliação', async () => {
        const evaluation = await createEvaluation();

        const response = await request(app)
            .delete(`/api/evaluations/${evaluation.id}`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);

        const deletedEvaluation = await prisma.evaluation.findUnique({
            where: {
                id: evaluation.id
            }
        });

        expect(deletedEvaluation).toBeNull();
    });

    test('Deve listar avaliações por habilidade', async () => {
        await createEvaluation(4);
        await createEvaluation(8);

        const response = await request(app)
            .get(`/api/evaluations/skill/${skillId}`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(2);
        expect(response.body[0].skillId).toBe(skillId);
    });
});

describe('Testes de histórico e evolução', () => {
    test('Deve retornar histórico em ordem cronológica', async () => {
        await createEvaluation(4);
        await createEvaluation(6);
        await createEvaluation(9);

        const response = await request(app)
            .get('/api/history')
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);

        const scores = response.body.map(evaluation => evaluation.score);

        expect(scores).toEqual([4, 6, 9]);
    });

    test('Deve calcular corretamente o resumo', async () => {
        await createEvaluation(4);
        await createEvaluation(6);
        await createEvaluation(8);
        await createEvaluation(10);

        const response = await request(app)
            .get('/api/history/summary')
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body.totalEvaluations).toBe(4);
        expect(response.body.overallAverage).toBe(7);

        const skill = response.body.skills[0];

        expect(skill.average).toBe(7);
        expect(skill.firstScore).toBe(4);
        expect(skill.lastScore).toBe(10);
        expect(skill.highestScore).toBe(10);
        expect(skill.lowestScore).toBe(4);
        expect(skill.evolution).toBe(6);
    });

    test('Deve retornar resumo sem avaliações', async () => {
        const response = await request(app)
            .get('/api/history/summary')
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body.totalEvaluations).toBe(0);
        expect(response.body.overallAverage).toBe(0);
        expect(response.body.skills).toEqual([]);
    });

    test('Não deve retornar histórico de outro usuário', async () => {
        await createEvaluation(9);

        const response = await request(app)
            .get('/api/history')
            .set('Authorization', `Bearer ${otherToken}`);

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

    test('Não deve acessar histórico sem token', async () => {
        const response = await request(app).get('/api/history');

        expect(response.status).toBe(401);
    });
});
