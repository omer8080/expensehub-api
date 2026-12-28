const attachmentRepository =
  require('../repositories/attachment.repository');
const expenseRepository =
  require('../repositories/expense.repository');

const downloadAttachment = async (
  userId,
  expenseId,
  attachmentId
) => {
  const expense = await expenseRepository.findExpenseById(
    expenseId
  );

  if (!expense) {
    throw new Error('Expense not found');
  }

  if (expense.user_id !== userId) {
    throw new Error(
      'You are not authorized to access this expense'
    );
  }

  const attachment =
    await attachmentRepository.findAttachmentForDownload(
      expenseId,
      attachmentId
    );

  if (!attachment) {
    throw new Error('Attachment not found');
  }

  return attachment;
};

const deleteAttachment = async (userId, attachmentId) => {
  const attachment =
    await attachmentRepository.findAttachmentForUser(
      attachmentId,
      userId
    );

  if (!attachment) {
    throw new Error(
      'Attachment not found or you are not authorized to delete it'
    );
  }

  await attachmentRepository.deleteAttachment(
    attachmentId
  );
};

module.exports = {
  downloadAttachment,
  deleteAttachment
};