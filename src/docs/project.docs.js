/**
 * @swagger
 * /projects:
 *   get:
 *     summary: Listar meus projetos
 *     tags: [Projetos]
 *     responses:
 *       200:
 *         description: Lista de projetos
 *       401:
 *         description: Usuário não autenticado
 *   post:
 *     summary: Cadastrar um projeto
 *     tags: [Projetos]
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
 *                 example: DevTrack API
 *               description:
 *                 type: string
 *                 example: Projeto de acompanhamento da evolução técnica.
 *               status:
 *                 type: string
 *                 example: IN_PROGRESS
 *               repositoryUrl:
 *                 type: string
 *                 example: https://github.com/usuario/devtrack-api
 *     responses:
 *       201:
 *         description: Projeto cadastrado com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Usuário não autenticado
 */

/**
 * @swagger
 * /projects/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: integer
 *   get:
 *     summary: Buscar projeto pelo ID
 *     tags: [Projetos]
 *     responses:
 *       200:
 *         description: Projeto encontrado
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Projeto não encontrado
 *   put:
 *     summary: Atualizar projeto
 *     tags: [Projetos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: DevTrack API
 *               description:
 *                 type: string
 *                 example: Projeto atualizado.
 *               status:
 *                 type: string
 *                 example: COMPLETED
 *               repositoryUrl:
 *                 type: string
 *     responses:
 *       200:
 *         description: Projeto atualizado com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Projeto não encontrado
 *   delete:
 *     summary: Excluir projeto
 *     tags: [Projetos]
 *     responses:
 *       200:
 *         description: Projeto excluído com sucesso
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Projeto não encontrado
 */

/**
 * @swagger
 * /projects/{id}/progress:
 *   get:
 *     summary: Consultar progresso do projeto
 *     tags: [Projetos]
 *     description: Calcula o progresso com base nas tarefas concluídas.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Progresso calculado com sucesso
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Projeto não encontrado
 */

/**
 * @swagger
 * /projects/{id}/image:
 *   post:
 *     summary: Enviar imagem de um projeto
 *     tags: [Projetos]
 *     description: Aceita imagens JPG, PNG e WEBP de até 5 MB.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [image]
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Imagem atualizada com sucesso
 *       400:
 *         description: Arquivo inválido
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Projeto não encontrado
 *       502:
 *         description: Erro de comunicação com Cloudinary
 */
