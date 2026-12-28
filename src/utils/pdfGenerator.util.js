const PDFDocument = require('pdfkit');

const generateExpensePdf = (
  expenses,
  month,
  year,
  res
) => {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 40
  });

  // Stream PDF directly to Express response
  doc.pipe(res);

  const monthName = new Date(
    year,
    month - 1
  ).toLocaleString('en-US', {
    month: 'long'
  });

  // Title
  doc
    .fontSize(18)
    .font('Helvetica-Bold')
    .text(
      `Monthly Expenses - ${monthName} ${year}`,
      {
        align: 'center'
      }
    );

  doc.moveDown(1);

  const tableTop = doc.y;

  const columns = {
    serial: {
      x: 40,
      width: 40
    },
    date: {
      x: 80,
      width: 90
    },
    type: {
      x: 170,
      width: 100
    },
    amount: {
      x: 270,
      width: 80
    },
    notes: {
      x: 350,
      width: 200
    }
  };

  const rowHeight = 25;

  // Header
  doc
    .rect(40, tableTop, 510, rowHeight)
    .fill('#2563eb');

  doc
    .fillColor('#ffffff')
    .fontSize(9)
    .font('Helvetica-Bold');

  doc.text(
    'S.No',
    columns.serial.x + 5,
    tableTop + 8,
    {
      width: columns.serial.width
    }
  );

  doc.text(
    'Expense Date',
    columns.date.x + 5,
    tableTop + 8,
    {
      width: columns.date.width
    }
  );

  doc.text(
    'Expense Type',
    columns.type.x + 5,
    tableTop + 8,
    {
      width: columns.type.width
    }
  );

  doc.text(
    'Amount',
    columns.amount.x + 5,
    tableTop + 8,
    {
      width: columns.amount.width,
      align: 'right'
    }
  );

  doc.text(
    'Notes',
    columns.notes.x + 5,
    tableTop + 8,
    {
      width: columns.notes.width
    }
  );

  let y = tableTop + rowHeight;

  doc
    .font('Helvetica')
    .fontSize(9);

  expenses.forEach((expense, index) => {

    // Start a new page
    if (y > 750) {
      doc.addPage();
      y = 40;
    }

    // Alternate row background
    if (index % 2 === 0) {
      doc
        .rect(40, y, 510, rowHeight)
        .fill('#f3f4f6');
    }

    doc.fillColor('#000000');

    doc.text(
      String(index + 1),
      columns.serial.x + 5,
      y + 8,
      {
        width: columns.serial.width
      }
    );

    const expenseDate = new Date(
      expense.expense_date
    ).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });

    doc.text(
      expenseDate,
      columns.date.x + 5,
      y + 8,
      {
        width: columns.date.width
      }
    );

    doc.text(
      expense.expense_type,
      columns.type.x + 5,
      y + 8,
      {
        width: columns.type.width
      }
    );

    doc.text(
      Number(expense.amount).toFixed(2),
      columns.amount.x + 5,
      y + 8,
      {
        width: columns.amount.width,
        align: 'right'
      }
    );

    doc.text(
      expense.notes || '',
      columns.notes.x + 5,
      y + 8,
      {
        width: columns.notes.width
      }
    );

    // Bottom border
    doc
      .strokeColor('#d1d5db')
      .lineWidth(0.5)
      .moveTo(40, y + rowHeight)
      .lineTo(550, y + rowHeight)
      .stroke();

    y += rowHeight;
  });

  // Total
  const total = expenses.reduce(
    (sum, expense) =>
      sum + Number(expense.amount),
    0
  );

  if (y > 730) {
    doc.addPage();
    y = 40;
  }

  doc
    .font('Helvetica-Bold')
    .fontSize(11)
    .fillColor('#000000')
    .text(
      `Total Expenses: ${total.toFixed(2)}`,
      350,
      y + 15,
      {
        width: 200,
        align: 'right'
      }
    );

  // Finish PDF
  doc.end();
};

module.exports = {
  generateExpensePdf
};
