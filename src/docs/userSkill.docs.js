/**
 * @swagger
 * /user-skills:
 *   get:
 *     summary: Listar minhas habilidades
 *     tags: [Minhas habilidades]
 *     responses:
 *       200:
 *         description: Lista de habilidades do usuário
 *       401:
 *         description: Usuário não autenticado
 *   post:
 *     summary: Adicionar habilidade ao perfil
 *     tags: [Minhas habilidades]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [skillId]
 *             properties:
 *               skillId:
 *                 type: integer
 *                 example: 1
 *               level:
 *                 type: string
 *                 enum: [BEGINNER, INTERMEDIATE, ADVANCED]
 *                 default: BEGINNER
 *                 description: Nível de conhecimento do usuário.
 *                 example: BEGINNER
 *     responses:
 *       201:
 *         description: Habilidade adicionada com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Habilidade não encontrada
 *       409:
 *         description: Habilidade já associada ao perfil
 */

/**
 * @swagger
 * /user-skills/{id}:
 *   put:
 *     summary: Atualizar nível de uma habilidade
 *     tags: [Minhas habilidades]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [level]
 *             properties:
 *               level:
 *                 type: string
 *                 enum: [BEGINNER, INTERMEDIATE, ADVANCED]
 *                 example: INTERMEDIATE
 *     responses:
 *       200:
 *         description: Nível atualizado com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Habilidade não encontrada no perfil
 *   delete:
 *     summary: Remover habilidade do perfil
 *     tags: [Minhas habilidades]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Habilidade removida com sucesso
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Habilidade não encontrada no perfil
 */
