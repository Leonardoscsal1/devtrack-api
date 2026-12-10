/**
 * @swagger
 * /projects/{id}/tasks:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       description: ID do projeto
 *       schema:
 *         type: integer
 *   get:
 *     summary: Listar tarefas de um projeto
 *     tags: [Tarefas]
 *     responses:
 *       200:
 *         description: Lista de tarefas
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Projeto não encontrado
 *   post:
 *     summary: Cadastrar tarefa em um projeto
 *     tags: [Tarefas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title:
 *                 type: string
 *                 example: Implementar autenticação JWT
 *               description:
 *                 type: string
 *                 example: Criar rotas de cadastro e login.
 *               priority:
 *                 type: string
 *                 example: HIGH
 *               status:
 *                 type: string
 *                 example: PENDING
 *     responses:
 *       201:
 *         description: Tarefa cadastrada com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Projeto não encontrado
 */

/**
 * @swagger
 * /tasks/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       description: ID da tarefa
 *       schema:
 *         type: integer
 *   get:
 *     summary: Buscar tarefa pelo ID
 *     tags: [Tarefas]
 *     responses:
 *       200:
 *         description: Tarefa encontrada
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Tarefa não encontrada
 *   put:
 *     summary: Atualizar tarefa
 *     tags: [Tarefas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               priority:
 *                 type: string
 *                 example: HIGH
 *               status:
 *                 type: string
 *                 example: COMPLETED
 *     responses:
 *       200:
 *         description: Tarefa atualizada com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Tarefa não encontrada
 *   delete:
 *     summary: Excluir tarefa
 *     tags: [Tarefas]
 *     responses:
 *       200:
 *         description: Tarefa excluída com sucesso
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Tarefa não encontrada
 */
