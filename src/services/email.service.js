const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD
  }
});

const sendWelcomeEmail = async (email, name, password) => {
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: email,
    subject: 'ExpenseHub Account',
    text: `
Hello ${name},

Your ExpenseHub account has been created.

Email: ${email}
Password: ${password}

Please log in and change your password after your first login.

Regards,
ExpenseHub
    `
  });
};

module.exports = {
  sendWelcomeEmail
};
