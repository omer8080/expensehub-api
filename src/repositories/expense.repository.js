const { Expense, Attachment } = require('../models');
const { Op, fn, col, literal } = require('sequelize');

const createExpense = async (expenseData, transaction) => {
  return await Expense.create(
    expenseData,
    { transaction }
  );
};

const findExpenseById = async (expenseId, transaction, includeAttachment = false) => {
  return Expense.findByPk(expenseId, {
    transaction,
    ...(includeAttachment && {
      include: [
        {
          model: Attachment,
          as: 'attachment',
          attributes: [
            'id',
            'expense_id',
            'filename',
            'filetype',
            'filesize',
            'created_by',
            'updated_by'
          ],
          required: false
        }
      ]
    })
  });
};

const updateExpense = async (expenseId, data, transaction) => {
  await Expense.update(
    data,
    {
      where: {
        id: expenseId
      },
      transaction
    }
  );

  return Expense.findByPk(expenseId, {
    transaction
  });
};

const deleteExpense = async (
  expenseId,
  transaction
) => {
  return Expense.destroy({
    where: {
      id: expenseId
    },
    transaction
  });
};

const findAllExpenses = async (userId, month, year) => {
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 1);

  return Expense.findAll({
    where: {
      user_id: userId,
      expense_date: {
        [Op.gte]: startDate,
        [Op.lt]: endDate
      }
    },
    include: [
      {
        model: Attachment,
        as: 'attachment',
        attributes: [
          'id',
          'filename',
          'filetype',
          'filesize'
        ],
        required: false
      }
    ],
    order: [
      ['expense_date', 'DESC'],
      ['created_at', 'DESC']
    ]
  });
};

const getMonthlyExpenseByCategory = async (
  userId,
  month,
  year
) => {
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 1);

  return Expense.findAll({
    attributes: [
      ['expense_type', 'category'],
      [
        fn('SUM', col('amount')),
        'amount'
      ]
    ],

    where: {
      user_id: userId,
      expense_date: {
        [Op.gte]: startDate,
        [Op.lt]: endDate
      }
    },

    group: ['expense_type'],

    order: [
      [literal('amount'), 'DESC']
    ],

    raw: true
  });
};

const getMonthlyExpenses = async (userId) => {
  const now = new Date();

  // First day of the month 3 months ago
  const startDate = new Date(
    now.getFullYear(),
    now.getMonth() - 3,
    1
  );

  // First day of next month
  const endDate = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    1
  );

  return Expense.findAll({
    attributes: [
      [
        fn(
          'DATE_FORMAT',
          col('expense_date'),
          '%Y-%m'
        ),
        'month'
      ],
      [
        fn('SUM', col('amount')),
        'total'
      ]
    ],

    where: {
      user_id: userId,
      expense_date: {
        [Op.gte]: startDate,
        [Op.lt]: endDate
      }
    },

    group: [
      literal(
        'DATE_FORMAT(expense_date, "%Y-%m")'
      )
    ],

    order: [
      [
        literal(
          'DATE_FORMAT(expense_date, "%Y-%m")'
        ),
        'ASC'
      ]
    ],

    raw: true
  });
};

module.exports = {
  createExpense,
  findExpenseById,
  updateExpense,
  deleteExpense,
  findAllExpenses,
  getMonthlyExpenseByCategory,
  getMonthlyExpenses
};
