Wallet & Transactions API
A REST API for a digital wallet, built with Node.js, Express and MongoDB. Users can register, log in, add money, withdraw, send money to other users and see their transaction history. Admins can see all users and all transactions.

Features
User registration and login with JWT authentication
Passwords hashed with bcrypt
A wallet is created automatically for every new user
Deposit, withdraw and transfer with atomic MongoDB updates ($inc, $gte), so parallel requests cannot cause a negative balance or lost money
Every money movement is saved as a transaction with balanceAfter
Transaction history with pagination and type filter
Role-based access control (user / admin)
Security: helmet, CORS, rate limiting on auth routes
Central error handling and 404 handler
Tech Stack
Node.js · Express 5 · MongoDB Atlas · Mongoose · JWT · bcryptjs · helmet · cors · express-rate-limit · dotenv · nodemon

Project Structure
wallet-api/
├── index.js                 # app setup, middleware, routes, server start
└── src/
    ├── config/db.js         # MongoDB connection
    ├── models/              # User, Wallet, Transaction
    ├── controllers/         # auth, wallet, admin, health
    ├── routes/              # auth, wallet, admin, health
    └── middlewares/         # auth (protect, authorize), logger, errorHandler
Getting Started
git clone https://github.com/prasanna2717/wallet-api.git
cd wallet-api
npm install
Create a .env file:

PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:3000
Run:

npm run dev    # development (nodemon)
npm start      # production
API Endpoints
Protected routes need the header Authorization: Bearer <token>.

Method	Endpoint	Access	Description
GET	/api/health	Public	Health check
POST	/api/auth/register	Public	Register (name, email, password)
POST	/api/auth/login	Public	Login, returns JWT
GET	/api/wallet	User	Get my balance
POST	/api/wallet/deposit	User	Add money { amount }
POST	/api/wallet/withdraw	User	Withdraw { amount }
POST	/api/wallet/transfer	User	Send money { toEmail, amount }
GET	/api/wallet/transactions?page=1&limit=10&type=deposit	User	My transaction history
GET	/api/admin/users	Admin	All users with balances
GET	/api/admin/transactions?page=1&limit=10	Admin	All transactions
Example
POST /api/wallet/deposit
Authorization: Bearer <token>
Content-Type: application/json

{ "amount": 1000 }
{ "message": "Deposit successful", "balance": 1000 }
Status Codes Used
200 OK · 201 Created · 400 Bad Request · 401 Unauthorized · 403 Forbidden · 404 Not Found · 409 Conflict · 429 Too Many Requests · 500 Server Error

Design Notes
Race conditions: balance changes use a single findOneAndUpdate with $inc. Withdraw and transfer put balance: { $gte: amount } in the filter, so the check and the update happen in one atomic step.
Transfer: debits the sender, then credits the receiver. If the credit fails, the sender is refunded. A production version would use MongoDB multi-document transactions.
Login errors use the same message for unknown email and wrong password, to prevent user enumeration.
Planned Improvements
MongoDB transactions for transfer · refresh tokens · request validation (Joi/Zod) · Jest + Supertest tests · Swagger docs · Docker · deployment