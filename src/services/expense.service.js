const sequelize = require('../config/database');

const expenseRepository = require('../repositories/expense.repository');
const attachmentRepository = require('../repositories/attachment.repository');
const { generateExpensePdf } = require('../utils/pdfGenerator.util');

const createExpense = async (userId, expenseData, file) => {
  const transaction = await sequelize.transaction();

  try {
    // 1. Create expense
    const expense = await expenseRepository.createExpense(
      {
        user_id: userId,
        expense_type: expenseData.expense_type,
        expense_date: expenseData.expense_date,
        amount: expenseData.amount,
        notes: expenseData.notes || null,
        created_by: userId
      },
      transaction
    );

    // 2. Create attachment if provided
    let attachment = null;

    if (file) {
      attachment = await attachmentRepository.createAttachment(
        {
          expense_id: expense.id,
          filename: file.originalname,
          filetype: file.mimetype,
          filesize: file.size,
          blob: file.buffer,
          created_by: userId
        },
        transaction
      );
    }

    // 3. Commit
    await transaction.commit();
    let attachmentResponse = null;

    if (attachment) {
        attachmentResponse = {
            id: attachment.id,
            expense_id: attachment.expense_id,
            filename: attachment.filename,
            filetype: attachment.filetype,
            filesize: attachment.filesize,
            created_by: attachment.created_by
        };
    }

    return {
        expense,
        attachment: attachmentResponse
    };

  } catch (error) {
    // 4. Rollback everything
    await transaction.rollback();

    throw error;
  }
};

const updateExpense = async (userId, expenseId, expenseData, file) => {
  const transaction = await sequelize.transaction();

  try {
    // 1. Find expense
    const expense = await expenseRepository.findExpenseById(
      expenseId,
      transaction
    );

    if (!expense) {
      throw new Error('Expense not found');
    }

    // Optional: make sure the expense belongs to the logged-in user
    if (expense.user_id !== userId) {
      throw new Error('You are not authorized to update this expense');
    }

    // 2. Update expense
    const updatedExpense = await expenseRepository.updateExpense(
      expenseId,
      {
        expense_type: expenseData.expense_type,
        expense_date: expenseData.expense_date,
        amount: expenseData.amount,
        notes: expenseData.notes || null,
        updated_by: userId
      },
      transaction
    );

    // 3. Find existing attachment
    const existingAttachment =
      await attachmentRepository.findAttachmentByExpenseId(
        expenseId,
        transaction
      );

    let attachment = existingAttachment;

    // 4. If a new file was uploaded
    if (file) {
      if (existingAttachment) {
        // Replace existing attachment
        attachment = await attachmentRepository.updateAttachment(
          existingAttachment.id,
          {
            filename: file.originalname,
            filetype: file.mimetype,
            filesize: file.size,
            blob: file.buffer,
            updated_by: userId
          },
          transaction
        );
      } else {
        // Create new attachment
        attachment = await attachmentRepository.createAttachment(
          {
            expense_id: expenseId,
            filename: file.originalname,
            filetype: file.mimetype,
            filesize: file.size,
            blob: file.buffer,
            created_by: userId
          },
          transaction
        );
      }
    }

    // 5. Commit
    await transaction.commit();

    // 6. Return attachment metadata only
    let attachmentResponse = null;

    if (attachment) {
      attachmentResponse = {
        id: attachment.id,
        expense_id: attachment.expense_id,
        filename: attachment.filename,
        filetype: attachment.filetype,
        filesize: attachment.filesize,
        created_by: attachment.created_by,
        updated_by: attachment.updated_by
      };
    }

    return {
      expense: updatedExpense,
      attachment: attachmentResponse
    };

  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const deleteExpense = async (userId, expenseId) => {
  return sequelize.transaction(async (transaction) => {
    // 1. Find expense
    const expense = await expenseRepository.findExpenseById(
      expenseId,
      transaction
    );

    if (!expense) {
      throw new Error('Expense not found');
    }

    // 2. Authorization
    if (expense.user_id !== userId) {
      throw new Error(
        'You are not authorized to delete this expense'
      );
    }

    // 3. Delete attachment
    await attachmentRepository.deleteAttachmentByExpenseId(
      expenseId,
      transaction
    );

    // 4. Delete expense
    await expenseRepository.deleteExpense(
      expenseId,
      transaction
    );

    return true;
  });
};

const findAllExpenses = async (userId, month, year) => {
  return expenseRepository.findAllExpenses(
    userId,
    month,
    year
  );
};

const findExpenseById = async (userId, expenseId) => {
  const expense = await expenseRepository.findExpenseById(
    expenseId, null, true
  );

  if (!expense) {
    throw new Error('Expense not found');
  }

  if (expense.user_id !== userId) {
    throw new Error(
      'You are not authorized to access this expense'
    );
  }

  return expense;
};

const getMonthlyExpenseByCategory = async (
  userId,
  month,
  year
) => {
  const categories =
    await expenseRepository.getMonthlyExpenseByCategory(
      userId,
      month,
      year
    );

  const total = categories.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return {
    month,
    year,
    total,
    categories: categories.map(item => ({
      category: item.category,
      amount: Number(item.amount)
    }))
  };
};

const getMonthlyExpenses = async (userId) => {
  const expenses =
    await expenseRepository.getMonthlyExpenses(userId);

  const now = new Date();

  const result = [];

  for (let i = 3; i >= 0; i--) {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - i,
      1
    );

    const month = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, '0')}`;

    const expense = expenses.find(
      item => item.month === month
    );

    result.push({
      month,
      total: expense
        ? Number(expense.total)
        : 0
    });
  }

  return result;
};

const generateMonthlyExpensesPdf = async (
  userId,
  month,
  year,
  res
) => {
  const expenses =
    await expenseRepository.findAllExpenses(
      userId,
      month,
      year
    );

  return generateExpensePdf(
    expenses,
    month,
    year,
    res
  );
};

module.exports = {
  createExpense,
  updateExpense,
  deleteExpense,
  findAllExpenses,
  findExpenseById,
  getMonthlyExpenseByCategory,
  getMonthlyExpenses,
  generateMonthlyExpensesPdf
};
