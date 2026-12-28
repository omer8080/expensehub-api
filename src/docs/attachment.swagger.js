/**
 * @swagger
 * tags:
 *   - name: Expense
 *     description: Expense and dashboard APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     AttachmentDownloadErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Attachment not found
 */

/**
 * @swagger
 * /api/attachments/{attachmentId}/expenses/{expenseId}/download:
 *   get:
 *     summary: Download expense attachment
 *     description: Downloads the attachment associated with a specific expense for the currently authenticated user.
 *     tags:
 *       - Attachments
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: attachmentId
 *         required: true
 *         description: Unique identifier of the attachment.
 *         schema:
 *           type: string
 *           format: uuid
 *           example: 9da963fa-f4b6-450f-a559-852a18d03209
 *
 *       - in: path
 *         name: expenseId
 *         required: true
 *         description: Unique identifier of the expense associated with the attachment.
 *         schema:
 *           type: string
 *           format: uuid
 *           example: 10799225-9de7-490b-8434-6d416305e3b2
 *
 *     responses:
 *       200:
 *         description: Attachment downloaded successfully
 *         content:
 *           image/jpeg:
 *             schema:
 *               type: string
 *               format: binary
 *           image/png:
 *             schema:
 *               type: string
 *               format: binary
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *           application/octet-stream:
 *             schema:
 *               type: string
 *               format: binary
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AttachmentDownloadErrorResponse'
 *
 *       404:
 *         description: Attachment or expense not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AttachmentDownloadErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AttachmentDownloadErrorResponse'
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     DeleteAttachmentResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Attachment deleted successfully
 *
 *     DeleteAttachmentErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Attachment not found
 */

/**
 * @swagger
 * /api/attachments/{attachmentId}:
 *   delete:
 *     summary: Delete attachment
 *     description: Deletes an attachment for the currently authenticated user.
 *     tags:
 *       - Attachments
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: attachmentId
 *         required: true
 *         description: Unique identifier of the attachment to delete.
 *         schema:
 *           type: string
 *           format: uuid
 *           example: 9da963fa-f4b6-450f-a559-852a18d03209
 *
 *     responses:
 *       200:
 *         description: Attachment deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DeleteAttachmentResponse'
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DeleteAttachmentErrorResponse'
 *
 *       404:
 *         description: Attachment not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DeleteAttachmentErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DeleteAttachmentErrorResponse'
 */


