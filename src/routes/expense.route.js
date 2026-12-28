const express = require('express');
const multer = require('multer');
const authenticate = require('../middlewares/auth.middleware');
const expenseController = require('../controllers/expense.controller');
const attachmentController = require('../controllers/attachment.controller');
const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage()
});

router.post(
  '/expenses',
  authenticate,
  upload.single('attachment'),
  expenseController.createExpense
);

router.put(
  '/expenses/:id',
  authenticate,
  upload.single('attachment'),
  expenseController.updateExpense
);

router.delete(
  '/expenses/:id',
  authenticate,
  expenseController.deleteExpense
);

router.get(
  '/expenses',
  authenticate,
  expenseController.findAllExpenses
);

router.get(
  '/expenses/:id',
  authenticate,
  expenseController.findExpenseById
);

router.get(
  '/expenses/dashboard/by-category',
  authenticate,
  expenseController.getMonthlyExpenseByCategory
);

router.get(
  '/expenses/dashboard/monthly',
  authenticate,
  expenseController.getMonthlyExpenses
);

router.get(
  '/expenses/export/pdf',
  authenticate,
  expenseController.downloadMonthlyExpensesPdf
);

module.exports = router;
