# Product CRUD API - Clean Architecture

## ✨ Features

- ✅ **Clean Architecture** with separation of concerns
- ✅ **RESTful API** following best practices
- ✅ **Input Validation** using Joi
- ✅ **Error Handling** with custom error classes
- ✅ **SQL Server** with connection pooling
- ✅ **CORS** enabled for cross-origin requests
- ✅ **Environment Configuration** using dotenv
- ✅ **Request Logging** for debugging
- ✅ **Graceful Shutdown** handling

---

## 🏗️ Architecture

This project follows **Clean Architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────┐
│           PRESENTATION LAYER            │
│  (Routes, Controllers, Middleware)      │
├─────────────────────────────────────────┤
│          BUSINESS LOGIC LAYER           │
│         (Services, Validators)          │
├─────────────────────────────────────────┤
│          DATA ACCESS LAYER              │
│          (Repositories)                 │
├─────────────────────────────────────────┤
│             DATABASE                    │
│          (SQL Server)                   │
└─────────────────────────────────────────┘
```

### Layer Responsibilities

| Layer | Responsibility | Example |
|-------|---------------|---------|
| **Routes** | Define endpoints and apply middleware | `GET /products` |
| **Controllers** | Handle HTTP requests/responses | Parse request, format response |
| **Services** | Business logic and orchestration | Validate rules, coordinate operations |
| **Repositories** | Database operations | Execute queries, map results |

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js              # Database configuration
│   │
│   ├── controllers/
│   │   └── product.controller.js    # HTTP request handlers
│   │
│   ├── services/
│   │   └── product.service.js       # Business logic
│   │
│   ├── repositories/
│   │   └── product.repository.js    # Database queries
│   │
│   ├── middlewares/
│   │   ├── error.middleware.js      # Global error handler
│   │   ├── validation.middleware.js # Input validation
│   │   └── logger.middleware.js     # Request logging
│   │
│   ├── validators/
│   │   └── product.validator.js     # Joi schemas
│   │
│   ├── utils/
│   │   ├── ApiResponse.js           # Response formatter
│   │   └── ApiError.js              # Custom error class
│   │
│   ├── routes/
│   │   ├── index.js                 # Route aggregator
│   │   └── product.routes.js        # Product endpoints
│   │
│   └── app.js                       # Express setup
│
├── .env                             # Environment variables
├── .gitignore
├── package.json
├── README.md
└── server.js                        # Entry point
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- SQL Server (2019 or higher)
- npm

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd crud_productss
```

2. **Install dependencies**
```bash
npm install
```

3. **Create database**
```sql
CREATE DATABASE ProductDB;
GO

USE ProductDB;
GO

CREATE TABLE PRODUCTS (
    PRODUCTID INT PRIMARY KEY IDENTITY(1,1),
    PRODUCTNAME NVARCHAR(100) NOT NULL,
    PRICE DECIMAL(10, 2) NOT NULL,
    STOCK INT NOT NULL
);
GO
```

4. **Configure environment**

Create `.env` file:
```env
NODE_ENV=development
PORT=3000

DB_SERVER=localhost
DB_DATABASE=ProductDB
DB_USER=internship_test
DB_PASSWORD=rith_adric23
DB_PORT=1433
DB_ENCRYPT=false
DB_TRUST_SERVER_CERTIFICATE=true

CORS_ORIGIN=*
```

5. **Start the server**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

---

## 🔌 API Endpoints

Base URL: `http://localhost:3000`

### Health Check

```http
GET /health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-11-15T10:30:00.000Z",
  "database": "ProductDB"
}
```

---

### Get All Products

```http
GET /products
```

**Response:**
```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [
    {
      "productId": 1,
      "productName": "iPhone 15 Pro",
      "price": 999.99,
      "stock": 50
    }
  ]
}
```

---

### Get Product by ID

```http
GET /products?id=1
```

**Response:**
```json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": {
    "productId": 1,
    "productName": "iPhone 15 Pro",
    "price": 999.99,
    "stock": 50
  }
}
```

---

### Create Product

```http
POST /products
Content-Type: application/json

{
  "productName": "IPhone 22 Promax",
  "price": 2999.99,
  "stock": 26
}
```

**Validation Rules:**
- `productName`: Required, 1-100 characters
- `price`: Required, positive number
- `stock`: Required, non-negative integer

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "productId": 1,
    "productName": "iPhone 15 Pro",
    "price": 999.99,
    "stock": 50
  }
}
```

---

### Update Product

```http
PUT /products?id=1
Content-Type: application/json

{
  "productName": "iPhone 15 Pro Max",
  "price": 1199.99,
  "stock": 45
}
```

**Note:** All fields are optional. Provide only fields to update.

**Response:**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "productId": 1,
    "productName": "iPhone 15 Pro Max",
    "price": 1199.99,
    "stock": 45
  }
}
```

---

### Delete Product

```http
DELETE /products?id=1
```

**Response:**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": {
    "productId": 1,
    "productName": "iPhone 15 Pro",
    "price": 999.99,
    "stock": 50
  }
}
```

## 🗄️ Database Schema

```sql
CREATE TABLE PRODUCTS (
    PRODUCTID INT PRIMARY KEY IDENTITY(1,1),
    PRODUCTNAME NVARCHAR(100) NOT NULL,
    PRICE DECIMAL(10, 2) NOT NULL,
    STOCK INT NOT NULL
);
```

### Columns

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `PRODUCTID` | INT | PRIMARY KEY, AUTO INCREMENT | Unique product identifier |
| `PRODUCTNAME` | NVARCHAR(100) | NOT NULL | Product name |
| `PRICE` | DECIMAL(10,2) | NOT NULL | Product price |
| `STOCK` | INT | NOT NULL | Available stock |

---

## 🧪 Testing Example URLs

```bash
# Get all products
curl http://localhost:3000/products

# Create product
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"productName":"Test Product","price":99.99,"stock":10}'

# Get by ID
curl http://localhost:3000/products?id=1

# Update product
curl -X PUT "http://localhost:3000/products?id=1" \
  -H "Content-Type: application/json" \
  -d '{"price":89.99}'

# Delete product
curl -X DELETE "http://localhost:3000/products?id=1"
```

---

### Design Patterns Used

1. **Repository Pattern** - Abstracts data access
2. **Service Layer Pattern** - Encapsulates business logic
3. **Dependency Injection** - Loose coupling between layers
4. **Factory Pattern** - Validation middleware factory
5. **Singleton Pattern** - Service and repository instances

### SOLID Principles

- ✅ **S**ingle Responsibility - Each class has one job
- ✅ **O**pen/Closed - Open for extension, closed for modification
- ✅ **L**iskov Substitution - Services can be swapped
- ✅ **I**nterface Segregation - Small, focused interfaces
- ✅ **D**ependency Inversion - Depend on abstractions

### Best Practices

- ✅ Async/await for all async operations
- ✅ Try-catch blocks for error handling
- ✅ Parameterized queries to prevent SQL injection
- ✅ Input validation on all endpoints
- ✅ Consistent error responses
- ✅ Logging for debugging
- ✅ Environment-based configuration
- ✅ Graceful shutdown handling

---

## 👤 Author

Internship Project - 2025 (Choeun Sothearith)

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📞 Telegram

@rith_adric