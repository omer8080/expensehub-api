require('dotenv').config();
require('./models/user.model');
require('./models/expense.model');
require('./models/attachment.model');

const authRoutes = require('./routes/auth.route');
const expenseRoutes = require('./routes/expense.route');
const attachmentRoutes = require('./routes/attachment.route');

const express = require('express');
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const cors = require('cors');
const sequelize = require('./config/database');
const pool = require('./config/database');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');

    res.json({
      success: true,
      api: 'OK',
      database: 'OK'
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      api: 'OK',
      database: 'ERROR'
    });
  }
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/auth', authRoutes);
app.use('/api', expenseRoutes);
app.use('/api/attachments', attachmentRoutes);

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected.');
    await sequelize.sync();
    console.log('Database synchronized.');
    app.listen(PORT, () => {
      console.log(`API running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start application:', error);
  }
};

startServer();
