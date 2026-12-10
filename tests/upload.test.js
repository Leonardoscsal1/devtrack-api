import { jest } from '@jest/globals';
import { Writable } from 'node:stream';
import request from 'supertest';
import app from '../src/app.js';
import prisma from '../src/config/database.js';
import cloudinary from '../src/config/cloudinary.js';

let token;
let otherToken;
let userId;
let projectId;
let uploadMock;

const imageUrl = 'https://res.cloudinary.com/devtrack/image/upload/test.png';

const testUser = {
    name: 'Teste Upload',
    email: 'upload@devtrack.com',
    password: 'Teste123'
};

const otherUser = {
    name: 'Outro Usuário',
    email: 'other-upload@devtrack.com',
    password: 'Teste123'
};

const image = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=',

    'base64'
);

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

    const project = await prisma.project.create({
        data: {
            userId,

            title: 'Projeto de teste de upload'
        }
    });

    projectId = project.id;

    uploadMock = jest.spyOn(cloudinary.uploader, 'upload_stream');

    jest.spyOn(cloudinary.uploader, 'destroy').mockResolvedValue({
        result: 'ok'
    });
});

beforeEach(async () => {
    uploadMock.mockReset();

    uploadMock.mockImplementation((options, callback) => {
        return new Writable({
            write(chunk, encoding, done) {
                done();
            },

            final(done) {
                callback(null, {
                    secure_url: imageUrl,

                    public_id: 'devtrack/test'
                });

                done();
            }
        });
    });

    await prisma.user.update({
        where: {
            id: userId
        },

        data: {
            avatarUrl: null
        }
    });

    await prisma.project.update({
        where: {
            id: projectId
        },

        data: {
            imageUrl: null
        }
    });
});

afterAll(async () => {
    jest.restoreAllMocks();

    await cleanDatabase();

    await prisma.$disconnect();
});

describe('Testes de upload de arquivos', () => {
    test('Deve enviar foto de perfil', async () => {
        const response = await request(app)
            .post('/api/users/avatar')

            .set('Authorization', `Bearer ${token}`)

            .attach('image', image, {
                filename: 'avatar.png',

                contentType: 'image/png'
            });

        expect(response.status).toBe(200);

        expect(response.body.avatarUrl).toBe(imageUrl);

        const user = await prisma.user.findUnique({
            where: {
                id: userId
            }
        });

        expect(user.avatarUrl).toBe(imageUrl);

        expect(uploadMock).toHaveBeenCalledTimes(1);
    });

    test('Deve enviar imagem de projeto', async () => {
        const response = await request(app)
            .post(`/api/projects/${projectId}/image`)

            .set('Authorization', `Bearer ${token}`)

            .attach('image', image, {
                filename: 'projeto.png',

                contentType: 'image/png'
            });

        expect(response.status).toBe(200);

        expect(response.body.imageUrl).toBe(imageUrl);

        const project = await prisma.project.findUnique({
            where: {
                id: projectId
            }
        });

        expect(project.imageUrl).toBe(imageUrl);
    });

    test('Não deve aceitar arquivo TXT', async () => {
        const response = await request(app)
            .post('/api/users/avatar')

            .set('Authorization', `Bearer ${token}`)

            .attach('image', Buffer.from('Arquivo inválido'), {
                filename: 'arquivo.txt',
                contentType: 'text/plain'
            });

        expect(response.status).toBe(400);

        expect(uploadMock).not.toHaveBeenCalled();
    });

    test('Não deve aceitar imagem maior que 5 MB', async () => {
        const largeImage = Buffer.alloc(6 * 1024 * 1024);

        const response = await request(app)
            .post('/api/users/avatar')

            .set('Authorization', `Bearer ${token}`)

            .attach('image', largeImage, {
                filename: 'imagem.png',

                contentType: 'image/png'
            });

        expect(response.status).toBe(400);

        expect(uploadMock).not.toHaveBeenCalled();
    });

    test('Não deve aceitar requisição sem imagem', async () => {
        const response = await request(app)
            .post('/api/users/avatar')

            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(400);
    });

    test('Não deve aceitar upload sem autenticação', async () => {
        const response = await request(app)
            .post('/api/users/avatar')

            .attach('image', image, {
                filename: 'avatar.png',

                contentType: 'image/png'
            });

        expect(response.status).toBe(401);
    });

    test('Não deve alterar imagem de projeto de outro usuário', async () => {
        const response = await request(app)
            .post(`/api/projects/${projectId}/image`)

            .set('Authorization', `Bearer ${otherToken}`)

            .attach('image', image, {
                filename: 'projeto.png',

                contentType: 'image/png'
            });

        expect(response.status).toBe(404);

        expect(uploadMock).not.toHaveBeenCalled();
    });

    test('Não deve aceitar arquivo disfarçado de imagem', async () => {
        const response = await request(app)
            .post('/api/users/avatar')

            .set('Authorization', `Bearer ${token}`)

            .attach('image', Buffer.from('Isso não é uma imagem'), {
                filename: 'imagem.png',
                contentType: 'image/png'
            });

        expect(response.status).toBe(400);

        expect(uploadMock).not.toHaveBeenCalled();
    });

    test('Deve tratar falha do Cloudinary', async () => {
        uploadMock.mockImplementationOnce((options, callback) => {
            return new Writable({
                write(chunk, encoding, done) {
                    done();
                },

                final(done) {
                    callback(new Error('Falha no Cloudinary'));

                    done();
                }
            });
        });

        const response = await request(app)
            .post('/api/users/avatar')

            .set('Authorization', `Bearer ${token}`)

            .attach('image', image, {
                filename: 'avatar.png',

                contentType: 'image/png'
            });

        expect(response.status).toBe(502);

        const user = await prisma.user.findUnique({
            where: {
                id: userId
            }
        });

        expect(user.avatarUrl).toBeNull();
    });
});
