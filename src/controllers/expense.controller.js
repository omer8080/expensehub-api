const expenseService = require('../services/expense.service');

const createExpense = async (req, res) => {
  try {
    const userId = req.user.id;

    const expenseData = JSON.parse(req.body.expense);

    const result = await expenseService.createExpense(
      userId,
      expenseData,
      req.file
    );

    return res.status(201).json({
      success: true,
      message: 'Expense created successfully',
      data: result
    });
  } catch (error) {
    console.error('Create expense error:', error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const updateExpense = async (req, res) => {
  try {
    const userId = req.user.id;
    const expenseId = req.params.id;

    const expenseData = JSON.parse(req.body.expense);

    const result = await expenseService.updateExpense(
      userId,
      expenseId,
      expenseData,
      req.file
    );

    return res.status(200).json({
      success: true,
      message: 'Expense updated successfully',
      data: result
    });

  } catch (error) {
    console.error('Update expense error:', error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const userId = req.user.id;
    const expenseId = req.params.id;

    await expenseService.deleteExpense(
      userId,
      expenseId
    );

    return res.status(200).json({
      success: true,
      message: 'Expense deleted successfully'
    });
  } catch (error) {
    console.error('Delete expense error:', error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const findAllExpenses = async (req, res) => {
  try {
    const userId = req.user.id;

    const { month, year } = req.query;

    if (!month || !year) {
      return res.status(400).json({
        success: false,
        message: 'Month and year are required'
      });
    }

    const monthNumber = Number(month);
    const yearNumber = Number(year);

    if (
      !Number.isInteger(monthNumber) ||
      monthNumber < 1 ||
      monthNumber > 12
    ) {
      return res.status(400).json({
        success: false,
        message: 'Month must be between 1 and 12'
      });
    }

    if (
      !Number.isInteger(yearNumber) ||
      yearNumber < 2000
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid year'
      });
    }

    const expenses = await expenseService.findAllExpenses(
      userId,
      monthNumber,
      yearNumber
    );

    return res.status(200).json({
      success: true,
      message: 'Expenses retrieved successfully',
      data: expenses
    });

  } catch (error) {
    console.error('Find all expenses error:', error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const findExpenseById = async (req, res) => {
  try {
    const userId = req.user.id;
    const expenseId = req.params.id;

    const expense = await expenseService.findExpenseById(
      userId,
      expenseId
    );

    return res.status(200).json({
      success: true,
      message: 'Expense retrieved successfully',
      data: expense
    });

  } catch (error) {
    console.error('Find expense by ID error:', error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getMonthlyExpenseByCategory = async (req, res) => {
  try {
    const userId = req.user.id;
    const { month, year } = req.query;

    if (!month || !year) {
      return res.status(400).json({
        success: false,
        message: 'Month and year are required'
      });
    }

    const monthNumber = Number(month);
    const yearNumber = Number(year);

    if (
      !Number.isInteger(monthNumber) ||
      monthNumber < 1 ||
      monthNumber > 12
    ) {
      return res.status(400).json({
        success: false,
        message: 'Month must be between 1 and 12'
      });
    }

    if (!Number.isInteger(yearNumber)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid year'
      });
    }

    const result =
      await expenseService.getMonthlyExpenseByCategory(
        userId,
        monthNumber,
        yearNumber
      );

    return res.status(200).json({
      success: true,
      message: 'Monthly expense summary retrieved successfully',
      data: result
    });

  } catch (error) {
    console.error(
      'Get monthly expense by category error:',
      error
    );

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getMonthlyExpenses = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await expenseService.getMonthlyExpenses(userId);

    return res.status(200).json({
      success: true,
      message: 'Monthly expenses retrieved successfully',
      data: result
    });

  } catch (error) {
    console.error('Get monthly expenses error:', error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const downloadMonthlyExpensesPdf = async (req, res) => {
  try {
    const userId = req.user.id;
    const { month, year } = req.query;

    if (!month || !year) {
      return res.status(400).json({
        success: false,
        message: 'Month and year are required'
      });
    }

    const monthNumber = Number(month);
    const yearNumber = Number(year);

    if (
      !Number.isInteger(monthNumber) ||
      monthNumber < 1 ||
      monthNumber > 12
    ) {
      return res.status(400).json({
        success: false,
        message: 'Month must be between 1 and 12'
      });
    }

    if (!Number.isInteger(yearNumber)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid year'
      });
    }

    const monthName = new Date(
      yearNumber,
      monthNumber - 1
    ).toLocaleString('en-US', {
      month: 'long'
    });

    res.setHeader(
      'Content-Type',
      'application/pdf'
    );

    res.setHeader(
      'Content-Disposition',
      `attachment; filename="expenses-${monthName}-${yearNumber}.pdf"`
    );

    await expenseService.generateMonthlyExpensesPdf(
      userId,
      monthNumber,
      yearNumber,
      res
    );

  } catch (error) {
    console.error(
      'Download monthly expenses PDF error:',
      error
    );

    // Important: headers may already have been sent
    if (!res.headersSent) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.end();
  }
};

module.exports = {
  createExpense,
  updateExpense,
  deleteExpense,
  findAllExpenses,
  findExpenseById,
  getMonthlyExpenseByCategory,
  getMonthlyExpenses,
  downloadMonthlyExpensesPdf
};
