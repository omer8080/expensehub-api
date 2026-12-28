/**
 * @swagger
 * tags:
 *   - name: Authentication
 *     description: Authentication and user registration APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     RegisterRequest:
 *       type: object
 *       required:
 *         - name
 *         - email
 *       properties:
 *         name:
 *           type: string
 *           description: Full name of the user
 *           example: Shaik Omer Mukhtar
 *         email:
 *           type: string
 *           format: email
 *           description: Email address of the user
 *           example: omer8080@yopmail.com
 *
 *     RegisterUser:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Unique identifier of the user
 *           example: 36af83cc-3e90-4803-9aa1-5859b3479e04
 *         name:
 *           type: string
 *           description: Full name of the user
 *           example: Shaik Omer Mukhtar
 *         email:
 *           type: string
 *           format: email
 *           description: Email address of the user
 *           example: omer8080@yopmail.com
 *         is_active:
 *           type: boolean
 *           description: Indicates whether the user is active
 *           example: true
 *         created_at:
 *           type: string
 *           format: date-time
 *           description: Date and time when the user was created
 *           example: 2026-09-18T18:37:03.388Z
 *
 *     RegisterResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: User registered successfully
 *         data:
 *           $ref: '#/components/schemas/RegisterUser'
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     description: Creates a new user account.
 *     tags:
 *       - Authentication
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RegisterResponse'
 *
 *       400:
 *         description: Invalid request or validation error
 *
 *       409:
 *         description: User with the specified email already exists
 *
 *       500:
 *         description: Internal server error
 */

//  /**
//   * @swagger
//   * components:
//   *   securitySchemes:
//   *     bearerAuth:
//   *       type: http
//   *       scheme: bearer
//   *       bearerFormat: JWT
//   *       description: Enter your JWT token. Example: eyJhbGciOiJIUzI1NiIs...
//   *
//   *   schemas:
//   *
//   *     LoginRequest:
//   *       type: object
//   *       required:
//   *         - email
//   *         - password
//   *       properties:
//   *         email:
//   *           type: string
//   *           format: email
//   *           description: User email address
//   *           example: omer8080@yopmail.com
//   *         password:
//   *           type: string
//   *           format: password
//   *           description: User password
//   *           example: Welcome@123
//   *
//   *     LoginUser:
//   *       type: object
//   *       properties:
//   *         id:
//   *           type: string
//   *           format: uuid
//   *           description: Unique identifier of the user
//   *           example: 36af83cc-3e90-4803-9aa1-5859b3479e04
//   *         name:
//   *           type: string
//   *           description: Full name of the user
//   *           example: Shaik Omer Mukhtar
//   *         email:
//   *           type: string
//   *           format: email
//   *           description: User email address
//   *           example: omer8080@yopmail.com
//   *         is_active:
//   *           type: boolean
//   *           description: Indicates whether the user is active
//   *           example: true
//   *
//   *     LoginData:
//   *       type: object
//   *       properties:
//   *         token:
//   *           type: string
//   *           description: JWT authentication token
//   *           example: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
//   *         expiresIn:
//   *           type: string
//   *           description: Duration until the JWT expires
//   *           example: 6h
//   *         user:
//   *           $ref: '#/components/schemas/LoginUser'
//   *
//   *     LoginResponse:
//   *       type: object
//   *       properties:
//   *         success:
//   *           type: boolean
//   *           example: true
//   *         message:
//   *           type: string
//   *           example: Login successful
//   *         data:
//   *           $ref: '#/components/schemas/LoginData'
//   *
//   *     ErrorResponse:
//   *       type: object
//   *       properties:
//   *         success:
//   *           type: boolean
//   *           example: false
//   *         message:
//   *           type: string
//   *           example: Invalid email or password
//   */

 /**
  * @swagger
  * /api/auth/login:
  *   post:
  *     summary: Login user
  *     description: Authenticates a user using email and password and returns a JWT token.
  *     tags:
  *       - Authentication
  *
  *     requestBody:
  *       required: true
  *       content:
  *         application/json:
  *           schema:
  *             $ref: '#/components/schemas/LoginRequest'
  *
  *     responses:
  *       200:
  *         description: Login successful
  *         content:
  *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/LoginResponse'
  *
  *       400:
  *         description: Invalid request or missing required fields
  *         content:
  *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/ErrorResponse'
  *
  *       401:
  *         description: Invalid email or password
  *         content:
  *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/ErrorResponse'
  *
  *       500:
  *         description: Internal server error
  *         content:
  *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/ErrorResponse'
  */

 /**
 * @swagger
 * components:
 *   schemas:
 *
 *     ChangePasswordRequest:
 *       type: object
 *       required:
 *         - oldPassword
 *         - newPassword
 *         - confirmPassword
 *       properties:
 *         oldPassword:
 *           type: string
 *           format: password
 *           description: Current password of the authenticated user
 *           example: Welcome@123
 *
 *         newPassword:
 *           type: string
 *           format: password
 *           description: New password for the authenticated user
 *           example: Welcome@1234
 *
 *         confirmPassword:
 *           type: string
 *           format: password
 *           description: Confirmation of the new password
 *           example: Welcome@1234
 *
 *     ChangePasswordResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Password changed successfully
 *
 *     ChangePasswordErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Current password is incorrect
 */

/**
 * @swagger
 * /api/auth/change-password:
 *   post:
 *     summary: Change password
 *     description: Changes the password of the currently authenticated user.
 *     tags:
 *       - Authentication
 *
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ChangePasswordRequest'
 *
 *     responses:
 *       200:
 *         description: Password changed successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ChangePasswordResponse'
 *
 *       400:
 *         description: Invalid request or password validation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ChangePasswordErrorResponse'
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ChangePasswordErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ChangePasswordErrorResponse'
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     ResetPasswordRequest:
 *       type: object
 *       required:
 *         - email
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: omer8080@yopmail.com
 *
 *     ResetPasswordResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Password reset successfully
 *
 *     ResetPasswordErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Invalid email address
 */

/**
 * @swagger
 * /api/auth/reset-password:
 *   post:
 *     summary: Reset password
 *     description: Resets the password for the user associated with the provided email address.
 *     tags:
 *       - Authentication
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ResetPasswordRequest'
 *
 *     responses:
 *       200:
 *         description: Password reset successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ResetPasswordResponse'
 *
 *       400:
 *         description: Invalid request or email validation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ResetPasswordErrorResponse'
 *
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ResetPasswordErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ResetPasswordErrorResponse'
 */


/**
 * @swagger
 * components:
 *   schemas:
 *
 *     LogoutResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Logout successful
 *
 *     LogoutErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Unauthorized or invalid authentication token
 */

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Logout
 *     description: Logs out the currently authenticated user and invalidates the authentication token.
 *     tags:
 *       - Authentication
 *
 *     security:
 *       - bearerAuth: []
 *
 *     responses:
 *       200:
 *         description: Logout successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LogoutResponse'
 *
 *       401:
 *         description: Unauthorized or invalid authentication token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LogoutErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LogoutErrorResponse'
 */
