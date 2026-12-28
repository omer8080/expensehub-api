/**
 * @swagger
 * tags:
 *   - name: Expense
 *     description: Expense and dashboard APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     CreateExpenseRequest:
 *       type: object
 *       required:
 *         - expense
 *       properties:
 *         expense:
 *           type: string
 *           description: JSON string containing expense details.
 *           example: '{"expense_type":"FOOD","expense_date":"2026-09-06","amount":"23","notes":"Dinner"}'
 *
 *         attachment:
 *           type: string
 *           format: binary
 *           description: Optional expense attachment.
 *
 *     CreateExpenseResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Expense created successfully
 *         data:
 *           type: object
 *           properties:
 *             expense:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   format: uuid
 *                   example: 10799225-9de7-490b-8434-6d416305e3b2
 *                 created_at:
 *                   type: string
 *                   format: date-time
 *                   example: 2026-09-18T19:23:23.661Z
 *                 user_id:
 *                   type: string
 *                   format: uuid
 *                   example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *                 expense_type:
 *                   type: string
 *                   example: FOOD
 *                 expense_date:
 *                   type: string
 *                   format: date
 *                   example: 2026-09-06
 *                 amount:
 *                   type: string
 *                   example: "23"
 *                 notes:
 *                   type: string
 *                   example: Dinner
 *                 created_by:
 *                   type: string
 *                   format: uuid
 *                   example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *
 *             attachment:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   format: uuid
 *                   example: 9da963fa-f4b6-450f-a559-852a18d03209
 *                 expense_id:
 *                   type: string
 *                   format: uuid
 *                   example: 10799225-9de7-490b-8434-6d416305e3b2
 *                 filename:
 *                   type: string
 *                   example: Omer_Photo.jpeg
 *                 filetype:
 *                   type: string
 *                   example: image/jpeg
 *                 filesize:
 *                   type: integer
 *                   example: 84118
 *                 created_by:
 *                   type: string
 *                   format: uuid
 *                   example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *
 *     CreateExpenseErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Invalid expense data
 */

/**
 * @swagger
 * /api/expenses:
 *   post:
 *     summary: Create expense
 *     description: Creates a new expense for the currently authenticated user with an optional attachment.
 *     tags:
 *       - Expenses
 *
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/CreateExpenseRequest'
 *
 *     responses:
 *       201:
 *         description: Expense created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CreateExpenseResponse'
 *
 *       400:
 *         description: Invalid request or expense validation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CreateExpenseErrorResponse'
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CreateExpenseErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CreateExpenseErrorResponse'
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     UpdateExpenseRequest:
 *       type: object
 *       required:
 *         - expense
 *       properties:
 *         expense:
 *           type: string
 *           description: JSON string containing the updated expense details.
 *           example: '{"expense_type":"FOOD","expense_date":"2026-09-03","amount":"54","notes":"Lunch"}'
 *
 *         attachment:
 *           type: string
 *           format: binary
 *           description: Optional expense attachment.
 *
 *     UpdateExpenseResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Expense updated successfully
 *         data:
 *           type: object
 *           properties:
 *             expense:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   format: uuid
 *                   example: 10799225-9de7-490b-8434-6d416305e3b2
 *                 user_id:
 *                   type: string
 *                   format: uuid
 *                   example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *                 expense_type:
 *                   type: string
 *                   example: FOOD
 *                 expense_date:
 *                   type: string
 *                   format: date
 *                   example: 2026-09-03
 *                 amount:
 *                   type: string
 *                   example: "54.00"
 *                 notes:
 *                   type: string
 *                   example: Lunch
 *                 created_at:
 *                   type: string
 *                   format: date-time
 *                   example: 2026-09-18T19:23:23.000Z
 *                 created_by:
 *                   type: string
 *                   format: uuid
 *                   example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *                 updated_at:
 *                   type: string
 *                   format: date-time
 *                   nullable: true
 *                   example: null
 *                 updated_by:
 *                   type: string
 *                   format: uuid
 *                   example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *
 *             attachment:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   format: uuid
 *                   example: 9da963fa-f4b6-450f-a559-852a18d03209
 *                 expense_id:
 *                   type: string
 *                   format: uuid
 *                   example: 10799225-9de7-490b-8434-6d416305e3b2
 *                 filename:
 *                   type: string
 *                   example: Omer_Photo.jpeg
 *                 filetype:
 *                   type: string
 *                   example: image/jpeg
 *                 filesize:
 *                   type: integer
 *                   example: 84118
 *                 created_by:
 *                   type: string
 *                   format: uuid
 *                   example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *                 updated_by:
 *                   type: string
 *                   format: uuid
 *                   example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *
 *     UpdateExpenseErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Expense not found
 */

/**
 * @swagger
 * /api/expenses/{expenseId}:
 *   put:
 *     summary: Update expense
 *     description: Updates an existing expense for the currently authenticated user, including an optional attachment.
 *     tags:
 *       - Expenses
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: expenseId
 *         required: true
 *         description: Unique identifier of the expense to update.
 *         schema:
 *           type: string
 *           format: uuid
 *           example: 10799225-9de7-490b-8434-6d416305e3b2
 *
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/UpdateExpenseRequest'
 *
 *     responses:
 *       200:
 *         description: Expense updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UpdateExpenseResponse'
 *
 *       400:
 *         description: Invalid request or expense validation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UpdateExpenseErrorResponse'
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UpdateExpenseErrorResponse'
 *
 *       404:
 *         description: Expense not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UpdateExpenseErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UpdateExpenseErrorResponse'
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     GetExpensesResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Expenses retrieved successfully
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Expense'
 *
 *     Expense:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: 10799225-9de7-490b-8434-6d416305e3b2
 *         user_id:
 *           type: string
 *           format: uuid
 *           example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *         expense_type:
 *           type: string
 *           example: FOOD
 *         expense_date:
 *           type: string
 *           format: date
 *           example: 2026-09-03
 *         amount:
 *           type: string
 *           example: "54.00"
 *         notes:
 *           type: string
 *           example: Lunch
 *         created_at:
 *           type: string
 *           format: date-time
 *           example: 2026-09-18T19:23:23.000Z
 *         created_by:
 *           type: string
 *           format: uuid
 *           example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *         updated_at:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           example: null
 *         updated_by:
 *           type: string
 *           format: uuid
 *           example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *         attachment:
 *           $ref: '#/components/schemas/ExpenseAttachment'
 *
 *     ExpenseAttachment:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: 9da963fa-f4b6-450f-a559-852a18d03209
 *         filename:
 *           type: string
 *           example: Omer_Photo.jpeg
 *         filetype:
 *           type: string
 *           example: image/jpeg
 *         filesize:
 *           type: integer
 *           example: 84118
 *
 *     GetExpensesErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Invalid month or year
 */

/**
 * @swagger
 * /api/expenses:
 *   get:
 *     summary: Get expenses
 *     description: Retrieves expenses for the currently authenticated user filtered by month and year.
 *     tags:
 *       - Expenses
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: month
 *         required: true
 *         description: Month to retrieve expenses for (1-12).
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 12
 *           example: 9
 *
 *       - in: query
 *         name: year
 *         required: true
 *         description: Year to retrieve expenses for.
 *         schema:
 *           type: integer
 *           example: 2026
 *
 *     responses:
 *       200:
 *         description: Expenses retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetExpensesResponse'
 *
 *       400:
 *         description: Invalid month or year
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetExpensesErrorResponse'
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetExpensesErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetExpensesErrorResponse'
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     GetExpenseResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Expense retrieved successfully
 *         data:
 *           $ref: '#/components/schemas/ExpenseDetails'
 *
 *     ExpenseDetails:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: 10799225-9de7-490b-8434-6d416305e3b2
 *         user_id:
 *           type: string
 *           format: uuid
 *           example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *         expense_type:
 *           type: string
 *           example: FOOD
 *         expense_date:
 *           type: string
 *           format: date
 *           example: 2026-09-03
 *         amount:
 *           type: string
 *           example: "54.00"
 *         notes:
 *           type: string
 *           example: Lunch
 *         created_at:
 *           type: string
 *           format: date-time
 *           example: 2026-09-18T19:23:23.000Z
 *         created_by:
 *           type: string
 *           format: uuid
 *           example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *         updated_at:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           example: null
 *         updated_by:
 *           type: string
 *           format: uuid
 *           example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *         attachment:
 *           $ref: '#/components/schemas/ExpenseAttachmentDetails'
 *
 *     ExpenseAttachmentDetails:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: 9da963fa-f4b6-450f-a559-852a18d03209
 *         expense_id:
 *           type: string
 *           format: uuid
 *           example: 10799225-9de7-490b-8434-6d416305e3b2
 *         filename:
 *           type: string
 *           example: Omer_Photo.jpeg
 *         filetype:
 *           type: string
 *           example: image/jpeg
 *         filesize:
 *           type: integer
 *           example: 84118
 *         created_by:
 *           type: string
 *           format: uuid
 *           example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *         updated_by:
 *           type: string
 *           format: uuid
 *           example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *
 *     GetExpenseErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Expense not found
 */

/**
 * @swagger
 * /api/expenses/{expenseId}:
 *   get:
 *     summary: Get expense by ID
 *     description: Retrieves a specific expense for the currently authenticated user.
 *     tags:
 *       - Expenses
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: expenseId
 *         required: true
 *         description: Unique identifier of the expense.
 *         schema:
 *           type: string
 *           format: uuid
 *           example: 10799225-9de7-490b-8434-6d416305e3b2
 *
 *     responses:
 *       200:
 *         description: Expense retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetExpenseResponse'
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetExpenseErrorResponse'
 *
 *       404:
 *         description: Expense not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetExpenseErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetExpenseErrorResponse'
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     ExportExpensesPdfErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: No expenses found for the specified month and year
 */

/**
 * @swagger
 * /api/expenses/export/pdf:
 *   get:
 *     summary: Export expenses as PDF
 *     description: Generates and downloads a PDF report containing the currently authenticated user's expenses for the specified month and year.
 *     tags:
 *       - Expenses
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: month
 *         required: true
 *         description: Month to export expenses for (1-12).
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 12
 *           example: 9
 *
 *       - in: query
 *         name: year
 *         required: true
 *         description: Year to export expenses for.
 *         schema:
 *           type: integer
 *           example: 2026
 *
 *     responses:
 *       200:
 *         description: Expenses PDF generated successfully
 *         content:
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *
 *       400:
 *         description: Invalid month or year
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExportExpensesPdfErrorResponse'
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExportExpensesPdfErrorResponse'
 *
 *       404:
 *         description: No expenses found for the specified month and year
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExportExpensesPdfErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExportExpensesPdfErrorResponse'
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     ExpenseCategorySummaryResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Monthly expense summary retrieved successfully
 *         data:
 *           type: object
 *           properties:
 *             month:
 *               type: integer
 *               example: 9
 *             year:
 *               type: integer
 *               example: 2026
 *             total:
 *               type: number
 *               example: 54
 *             categories:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ExpenseCategorySummary'
 *
 *     ExpenseCategorySummary:
 *       type: object
 *       properties:
 *         category:
 *           type: string
 *           example: FOOD
 *         amount:
 *           type: number
 *           example: 54
 *
 *     ExpenseCategorySummaryErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Invalid month or year
 */

/**
 * @swagger
 * /api/expenses/dashboard/by-category:
 *   get:
 *     summary: Get monthly expenses by category
 *     description: Retrieves a monthly expense summary grouped by expense category for the currently authenticated user.
 *     tags:
 *       - Expenses Dashboard
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: month
 *         required: true
 *         description: Month to retrieve the expense summary for (1-12).
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 12
 *           example: 9
 *
 *       - in: query
 *         name: year
 *         required: true
 *         description: Year to retrieve the expense summary for.
 *         schema:
 *           type: integer
 *           example: 2026
 *
 *     responses:
 *       200:
 *         description: Monthly expense summary retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExpenseCategorySummaryResponse'
 *
 *       400:
 *         description: Invalid month or year
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExpenseCategorySummaryErrorResponse'
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExpenseCategorySummaryErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExpenseCategorySummaryErrorResponse'
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     MonthlyExpensesResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Monthly expenses retrieved successfully
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/MonthlyExpense'
 *
 *     MonthlyExpense:
 *       type: object
 *       properties:
 *         month:
 *           type: string
 *           description: Month in YYYY-MM format.
 *           example: 2026-09
 *         total:
 *           type: number
 *           description: Total expenses for the month.
 *           example: 54
 *
 *     MonthlyExpensesErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Unable to retrieve monthly expenses
 */

/**
 * @swagger
 * /api/expenses/dashboard/monthly:
 *   get:
 *     summary: Get monthly expenses
 *     description: Retrieves the authenticated user's total expenses grouped by month.
 *     tags:
 *       - Expenses Dashboard
 *
 *     security:
 *       - bearerAuth: []
 *
 *     responses:
 *       200:
 *         description: Monthly expenses retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MonthlyExpensesResponse'
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MonthlyExpensesErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MonthlyExpensesErrorResponse'
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     DeleteExpenseResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Expense deleted successfully
 *
 *     DeleteExpenseErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Expense not found
 */

/**
 * @swagger
 * /api/expenses/{expenseId}:
 *   delete:
 *     summary: Delete expense
 *     description: Deletes an expense for the currently authenticated user, including its associated attachment if applicable.
 *     tags:
 *       - Expenses
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: expenseId
 *         required: true
 *         description: Unique identifier of the expense to delete.
 *         schema:
 *           type: string
 *           format: uuid
 *           example: 10799225-9de7-490b-8434-6d416305e3b2
 *
 *     responses:
 *       200:
 *         description: Expense deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DeleteExpenseResponse'
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DeleteExpenseErrorResponse'
 *
 *       404:
 *         description: Expense not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DeleteExpenseErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DeleteExpenseErrorResponse'
 */
