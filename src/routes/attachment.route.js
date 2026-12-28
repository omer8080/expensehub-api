const express = require('express');
const authenticate = require('../middlewares/auth.middleware');
const attachmentController = require('../controllers/attachment.controller');
const router = express.Router();

router.get(
  '/:attachmentId/expenses/:expenseId/download',
  authenticate,
  attachmentController.downloadAttachment
);

router.delete(
  '/:id',
  authenticate,
  attachmentController.deleteAttachment
);

module.exports = router;
