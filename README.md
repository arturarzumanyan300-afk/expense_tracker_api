# Expense Tracker API

REST API для управления личными финансами.
Проект позволяет пользователям создавать и отслеживать доходы и расходы, получать статистику, фильтровать операции и работать с защищённым API.

## 🚀 Features

* User authentication (JWT)
* Register / Login
* Protected routes
* CRUD операций с транзакциями
* Pagination
* Filtering transactions
* Transaction statistics
* Data validation with Zod
* Error handling middleware
* API documentation with Swagger
* Automated tests

## 🛠 Tech Stack

### Backend

* Node.js
* Express.js
* TypeScript

### Database

* PostgreSQL
* Prisma ORM

### Authentication & Security

* JWT Access Token
* Password hashing
* Middleware authorization

### Validation & Testing

* Zod
* Jest
* Supertest

### Documentation

* Swagger / OpenAPI

---

# 📂 Project Structure

```
src
├── config
│   ├── prisma.ts
│   └── swagger.ts
│
├── middleware
│
├── modules
│   ├── auth
│   └── transaction
│
├── utils
│
├── app.ts
└── server.ts
```

---

# ⚙️ Installation

Clone repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/expense_tracker"
JWT_SECRET="your_secret"
PORT=3000
```

---

# 🗄 Database Setup

Generate Prisma client:

```bash
npx prisma generate
```

Run migrations:

```bash
npx prisma migrate dev
```

---

# ▶️ Running the Project

Development:

```bash
npm run dev
```

Production:

```bash
npm run build
npm start
```

---

# 🧪 Testing

Run tests:

```bash
npm test
```

---

# 📚 API Documentation

Swagger documentation is available at:

```
http://localhost:3000/api-docs
```

---

# 🔐 Authentication

Most endpoints require JWT authentication.

Add token in request headers:

```
Authorization: Bearer YOUR_TOKEN
```

---

# 📌 API Endpoints

## Auth

### Register

```
POST /auth/register
```

Example:

```json
{
  "email": "user@mail.com",
  "password": "password123"
}
```

---

### Login

```
POST /auth/login
```

---

## Transactions

### Create transaction

```
POST /transactions
```

Example:

```json
{
  "type": "EXPENSE",
  "amount": 100,
  "category": "Food",
  "description": "Lunch"
}
```

---

### Get transactions

```
GET /transactions
```

Pagination:

```
GET /transactions?page=1&limit=10
```

Filtering:

```
GET /transactions?type=EXPENSE
```

```
GET /transactions?category=Food
```

---

### Get transaction by id

```
GET /transactions/:id
```

---

### Update transaction

```
PATCH /transactions/:id
```

---

### Delete transaction

```
DELETE /transactions/:id
```

---

### Statistics

```
GET /transactions/stats
```

Example response:

```json
{
  "income": 5000,
  "expense": 2000,
  "balance": 3000
}
```

---

# 🧩 Database Models

## User

* id
* email
* password
* role
* createdAt

## Transaction

* id
* type (INCOME / EXPENSE)
* amount
* category
* description
* userId
* createdAt

Relationship:

```
User
 |
 | 1:N
 |
Transaction
```

---

# 📈 Future Improvements

* Docker support
* Monthly reports
* Export transactions to CSV
* Email notifications
* Redis caching
* Deployment

---

# 👨‍💻 Author

Backend Developer

Built with Node.js + TypeScript + PostgreSQL
