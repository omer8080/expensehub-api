const attachmentService = require('../services/attachment.service');

const downloadAttachment = async (req, res) => {
  try {
    const userId = req.user.id;
    const { expenseId, attachmentId } = req.params;

    const attachment = await attachmentService.downloadAttachment(
      userId,
      expenseId,
      attachmentId
    );

    res.setHeader('Content-Type', attachment.filetype);
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${encodeURIComponent(attachment.filename)}"`
    );
    res.setHeader('Content-Length', attachment.blob.length);

    return res.send(attachment.blob);

  } catch (error) {
    console.error('Download attachment error:', error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const deleteAttachment = async (req, res) => {
  try {
    const userId = req.user.id;
    const attachmentId = req.params.id;

    await attachmentService.deleteAttachment(
      userId,
      attachmentId
    );

    return res.status(200).json({
      success: true,
      message: 'Attachment deleted successfully'
    });

  } catch (error) {
    console.error('Delete attachment error:', error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  downloadAttachment,
  deleteAttachment
};
