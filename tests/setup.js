import dotenv from 'dotenv';

const result = dotenv.config({
    path: '.env.test',
    override: true
});

if (result.error) {
    throw new Error('Arquivo .env.test não encontrado.');
}

const databaseUrl = new URL(process.env.DATABASE_URL);

if (databaseUrl.pathname !== '/devtrack_test') {
    throw new Error('Os testes devem utilizar o banco devtrack_test.');
}
