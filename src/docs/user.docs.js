/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Consultar perfil do usuário autenticado
 *     tags: [Usuários]
 *     responses:
 *       200:
 *         description: Perfil retornado com sucesso
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Usuário não encontrado
 *   put:
 *     summary: Atualizar perfil do usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 3
 *                 maxLength: 100
 *                 example: Leonardo Santos
 *               email:
 *                 type: string
 *                 format: email
 *                 example: leonardo@example.com
 *     responses:
 *       200:
 *         description: Perfil atualizado com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Usuário não autenticado
 *       409:
 *         description: E-mail já cadastrado
 *   delete:
 *     summary: Excluir conta do usuário autenticado
 *     tags: [Usuários]
 *     description: Exclui a conta mediante confirmação da senha atual.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [password]
 *             properties:
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 6
 *                 description: Senha atual, limitada a 72 bytes.
 *                 example: DevTrack123
 *     responses:
 *       200:
 *         description: Usuário excluído com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Usuário excluído com sucesso.
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Usuário não autenticado ou senha incorreta
 *       404:
 *         description: Usuário não encontrado
 */

/**
 * @swagger
 * /users/avatar:
 *   post:
 *     summary: Enviar foto de perfil
 *     tags: [Usuários]
 *     description: Aceita imagens JPG, PNG e WEBP de até 5 MB.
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
 *         description: Foto de perfil atualizada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Foto de perfil atualizada com sucesso.
 *                 avatarUrl:
 *                   type: string
 *                   example: https://res.cloudinary.com/example/avatar.png
 *       400:
 *         description: Arquivo inválido
 *       401:
 *         description: Usuário não autenticado
 *       502:
 *         description: Erro de comunicação com Cloudinary
 */
