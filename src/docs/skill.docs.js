/**
 * @swagger
 * /skills:
 *   get:
 *     summary: Listar habilidades disponíveis
 *     tags: [Habilidades]
 *     responses:
 *       200:
 *         description: Lista de habilidades
 *       401:
 *         description: Usuário não autenticado
 *   post:
 *     summary: Cadastrar uma habilidade
 *     tags: [Habilidades]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *                 example: JavaScript
 *               description:
 *                 type: string
 *                 example: Linguagem de programação utilizada na web.
 *     responses:
 *       201:
 *         description: Habilidade cadastrada com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Usuário não autenticado
 *       409:
 *         description: Habilidade já cadastrada
 */

/**
 * @swagger
 * /skills/{id}:
 *   get:
 *     summary: Buscar habilidade pelo ID
 *     tags: [Habilidades]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Habilidade encontrada
 *       400:
 *         description: ID inválido
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Habilidade não encontrada
 */
