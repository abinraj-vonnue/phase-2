/**
 * @openapi
 * /api/customers:
 *   get:
 *     summary: list customers
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: retrieved customers successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
