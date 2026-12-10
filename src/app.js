import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';
import errorMiddleware from './middlewares/errorMiddleware.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/api/docs.json', (req, res) => {
    return res.json(swaggerSpec);
});

app.use('/api', routes);

app.use((req, res) => {
    return res.status(404).json({
        message: 'Rota não encontrada.'
    });
});

app.use(errorMiddleware);

export default app;
