const { Expense, Attachment } = require('../models');

const createAttachment = async (attachmentData, transaction) => {
  return await Attachment.create(
    attachmentData,
    { transaction }
  );
};

const updateAttachment = async (
  attachmentId,
  data,
  transaction
) => {
  await Attachment.update(
    data,
    {
      where: {
        id: attachmentId
      },
      transaction
    }
  );

  return Attachment.findByPk(attachmentId, {
    transaction
  });
};

const findAttachmentByExpenseId = async (expenseId, transaction) => {
  return Attachment.findOne({
    where: {
      expense_id: expenseId
    },
    attributes: [
        'id',
        'expense_id',
        'filename',
        'filetype',
        'filesize'
    ],
    transaction
  });
};

const deleteAttachmentByExpenseId = async (
  expenseId,
  transaction
) => {
  return Attachment.destroy({
    where: {
      expense_id: expenseId
    },
    transaction
  });
};

const findAttachmentForDownload = async (
  expenseId,
  attachmentId
) => {
  return Attachment.findOne({
    where: {
      id: attachmentId,
      expense_id: expenseId
    },
    attributes: [
      'id',
      'expense_id',
      'filename',
      'filetype',
      'filesize',
      'blob'
    ]
  });
};

const deleteAttachment = async (attachmentId) => {
  return Attachment.destroy({
    where: {
      id: attachmentId
    }
  });
};

const findAttachmentForUser = async (
  attachmentId,
  userId
) => {
  return Attachment.findOne({
    where: {
      id: attachmentId
    },
    include: [
      {
        model: Expense,
        as: 'expense',
        where: {
          user_id: userId
        },
        attributes: []
      }
    ]
  });
};

module.exports = {
  createAttachment,
  updateAttachment,
  findAttachmentByExpenseId,
  deleteAttachmentByExpenseId,
  findAttachmentForDownload,
  deleteAttachment,
  findAttachmentForUser
};
