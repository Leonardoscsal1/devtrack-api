/**
 * @swagger
 * /history:
 *   get:
 *     summary: Consultar histórico de evolução técnica
 *     tags: [Histórico]
 *     description: Retorna as avaliações do usuário em ordem cronológica.
 *     responses:
 *       200:
 *         description: Histórico retornado com sucesso
 *       401:
 *         description: Usuário não autenticado
 */

/**
 * @swagger
 * /history/summary:
 *   get:
 *     summary: Consultar resumo de desempenho
 *     tags: [Histórico]
 *     description: Retorna indicadores de desempenho, habilidades, projetos e evolução das avaliações.
 *     responses:
 *       200:
 *         description: Resumo calculado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *             example:
 *               totalSkills: 1
 *               totalProjects: 1
 *               completedProjects: 0
 *               totalEvaluations: 4
 *               overallAverage: 6.75
 *               skills:
 *                 - skillId: 1
 *                   name: JavaScript
 *                   totalEvaluations: 4
 *                   average: 6.75
 *                   firstScore: 4
 *                   lastScore: 9
 *                   highestScore: 9
 *                   lowestScore: 4
 *                   evolution: 5
 *       401:
 *         description: Usuário não autenticado
 */
