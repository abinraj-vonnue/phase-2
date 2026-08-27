/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: list users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: retrieved Users successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
