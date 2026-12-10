/**
 * @swagger
 * /evaluations:
 *   get:
 *     summary: Listar minhas avaliações
 *     tags: [Avaliações]
 *     responses:
 *       200:
 *         description: Lista de avaliações
 *       401:
 *         description: Usuário não autenticado
 *   post:
 *     summary: Cadastrar uma avaliação
 *     tags: [Avaliações]
 *     description: Permite avaliar uma habilidade associada ao perfil.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [skillId, score]
 *             properties:
 *               skillId:
 *                 type: integer
 *                 example: 1
 *               score:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 10
 *                 example: 8
 *               feedback:
 *                 type: string
 *                 maxLength: 1000
 *                 example: Consegui desenvolver uma API REST.
 *     responses:
 *       201:
 *         description: Avaliação cadastrada com sucesso
 *       400:
 *         description: Dados inválidos ou habilidade fora do perfil
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Habilidade não encontrada
 */

/**
 * @swagger
 * /evaluations/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: integer
 *   get:
 *     summary: Buscar avaliação pelo ID
 *     tags: [Avaliações]
 *     responses:
 *       200:
 *         description: Avaliação encontrada
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Avaliação não encontrada
 *   put:
 *     summary: Atualizar avaliação
 *     tags: [Avaliações]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               score:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 10
 *                 example: 9
 *               feedback:
 *                 type: string
 *                 maxLength: 1000
 *                 example: Melhorei meus conhecimentos.
 *     responses:
 *       200:
 *         description: Avaliação atualizada com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Avaliação não encontrada
 *   delete:
 *     summary: Excluir avaliação
 *     tags: [Avaliações]
 *     responses:
 *       200:
 *         description: Avaliação excluída com sucesso
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Avaliação não encontrada
 */

/**
 * @swagger
 * /evaluations/skill/{skillId}:
 *   get:
 *     summary: Consultar avaliações por habilidade
 *     tags: [Avaliações]
 *     parameters:
 *       - in: path
 *         name: skillId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de avaliações da habilidade
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Habilidade não encontrada
 */
