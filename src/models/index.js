const User = require('./user.model');
const Expense = require('./expense.model');
const Attachment = require('./attachment.model');

User.hasMany(Expense, {
  foreignKey: 'user_id',
  as: "expenses"
});

Expense.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

Expense.hasOne(Attachment, {
  foreignKey: 'expense_id',
  as: 'attachment',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Attachment.belongsTo(Expense, {
  foreignKey: 'expense_id',
  as: 'expense'
});


module.exports = {
  User,
  Expense,
  Attachment
};
