import request from 'supertest';
import app from '../src/app.js';
import prisma from '../src/config/database.js';

let token;
let otherToken;
let projectId;

const testUser = {
    name: 'Teste Projetos',
    email: 'projects@devtrack.com',
    password: 'Teste123'
};

const otherUser = {
    name: 'Outro Usuário',
    email: 'other-projects@devtrack.com',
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

async function createTask(status = 'PENDING') {
    const response = await request(app)
        .post(`/api/projects/${projectId}/tasks`)
        .set('Authorization', `Bearer ${token}`)
        .send({
            title: 'Tarefa de teste',
            priority: 'HIGH',
            status
        });

    expect(response.status).toBe(201);

    return response.body.task;
}

beforeAll(async () => {
    await cleanDatabase();

    token = await createUserAndLogin(testUser);

    otherToken = await createUserAndLogin(otherUser);
});

beforeEach(async () => {
    const user = await prisma.user.findUnique({
        where: {
            email: testUser.email
        }
    });

    await prisma.project.deleteMany({
        where: {
            userId: user.id
        }
    });

    const project = await prisma.project.create({
        data: {
            userId: user.id,
            title: 'Projeto de teste'
        }
    });

    projectId = project.id;
});

afterAll(async () => {
    await cleanDatabase();

    await prisma.$disconnect();
});

describe('Testes de projetos', () => {
    test('Deve cadastrar um projeto', async () => {
        const response = await request(app)
            .post('/api/projects')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'DevTrack API',
                description: 'Projeto de teste.'
            });

        expect(response.status).toBe(201);
        expect(response.body.project.title).toBe('DevTrack API');
    });

    test('Deve listar os projetos do usuário', async () => {
        const response = await request(app)
            .get('/api/projects')
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].id).toBe(projectId);
    });

    test('Deve atualizar um projeto', async () => {
        const response = await request(app)
            .put(`/api/projects/${projectId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                status: 'IN_PROGRESS'
            });

        expect(response.status).toBe(200);
        expect(response.body.project.status).toBe('IN_PROGRESS');
    });

    test('Não deve cadastrar projeto inválido', async () => {
        const response = await request(app)
            .post('/api/projects')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'A',
                status: 'INVALID'
            });

        expect(response.status).toBe(400);
    });

    test('Não deve acessar projeto de outro usuário', async () => {
        const response = await request(app)
            .get(`/api/projects/${projectId}`)
            .set('Authorization', `Bearer ${otherToken}`);

        expect(response.status).toBe(404);
    });

    test('Não deve atualizar projeto de outro usuário', async () => {
        const response = await request(app)
            .put(`/api/projects/${projectId}`)
            .set('Authorization', `Bearer ${otherToken}`)
            .send({
                title: 'Projeto alterado'
            });

        expect(response.status).toBe(404);
    });

    test('Deve excluir projeto e suas tarefas', async () => {
        await createTask();

        const response = await request(app)
            .delete(`/api/projects/${projectId}`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);

        const project = await prisma.project.findUnique({
            where: {
                id: projectId
            }
        });

        const tasks = await prisma.task.count({
            where: {
                projectId
            }
        });

        expect(project).toBeNull();
        expect(tasks).toBe(0);
    });
});

describe('Testes de tarefas', () => {
    test('Deve cadastrar uma tarefa', async () => {
        const task = await createTask();

        expect(task.projectId).toBe(projectId);
        expect(task.status).toBe('PENDING');
    });

    test('Deve listar tarefas do projeto', async () => {
        await createTask();
        await createTask();

        const response = await request(app)
            .get(`/api/projects/${projectId}/tasks`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(2);
    });

    test('Deve atualizar o status de uma tarefa', async () => {
        const task = await createTask();

        const response = await request(app)
            .put(`/api/tasks/${task.id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                status: 'COMPLETED'
            });

        expect(response.status).toBe(200);
        expect(response.body.task.status).toBe('COMPLETED');
    });

    test('Não deve cadastrar tarefa em projeto de outro usuário', async () => {
        const response = await request(app)
            .post(`/api/projects/${projectId}/tasks`)
            .set('Authorization', `Bearer ${otherToken}`)
            .send({
                title: 'Tarefa indevida'
            });

        expect(response.status).toBe(404);
    });

    test('Não deve atualizar tarefa de outro usuário', async () => {
        const task = await createTask();

        const response = await request(app)
            .put(`/api/tasks/${task.id}`)
            .set('Authorization', `Bearer ${otherToken}`)
            .send({
                status: 'COMPLETED'
            });

        expect(response.status).toBe(404);
    });

    test('Não deve aceitar prioridade inválida', async () => {
        const response = await request(app)
            .post(`/api/projects/${projectId}/tasks`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Tarefa de teste',
                priority: 'INVALID'
            });

        expect(response.status).toBe(400);
    });

    test('Deve excluir uma tarefa', async () => {
        const task = await createTask();

        const response = await request(app)
            .delete(`/api/tasks/${task.id}`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);

        const deletedTask = await prisma.task.findUnique({
            where: {
                id: task.id
            }
        });

        expect(deletedTask).toBeNull();
    });
});

describe('Testes de progresso', () => {
    test('Deve retornar progresso zero sem tarefas', async () => {
        const response = await request(app)
            .get(`/api/projects/${projectId}/progress`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body.progress).toBe(0);
    });

    test('Deve calcular corretamente o progresso', async () => {
        await createTask('COMPLETED');
        await createTask('COMPLETED');
        await createTask('COMPLETED');
        await createTask('PENDING');

        const response = await request(app)
            .get(`/api/projects/${projectId}/progress`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body.totalTasks).toBe(4);
        expect(response.body.completedTasks).toBe(3);
        expect(response.body.progress).toBe(75);
    });

    test('Deve retornar 100% com todas as tarefas concluídas', async () => {
        await createTask('COMPLETED');
        await createTask('COMPLETED');

        const response = await request(app)
            .get(`/api/projects/${projectId}/progress`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body.progress).toBe(100);
    });
});
