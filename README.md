# 📦 Assignment: REST + GraphQL API (Express.js + TypeScript)

## 🔹 Overview
This project demonstrates a **Node.js + Express + TypeScript API** for managing products.  
It includes **RESTful endpoints** and **GraphQL API** with **authentication, validation, search, filter, sort, and pagination**.  
MongoDB is used via **Mongoose**, and JWT is used for secure authentication.

---

## ⚙️ Tech Stack
- **Node.js** + **Express 4**  
- **TypeScript** (strict typing)  
- **MongoDB** via **Mongoose**  
- **JWT** for authentication  
- **Zod** for input validation  
- **Apollo Server Express** for GraphQL  
- **Cors** for cross-origin requests  
- **dotenv** for environment variables  

---

## 📁 Folder Structure
src/
├── app.ts # Main Express app
├── server.ts # Server start
├── config/
│ └── db.ts # MongoDB connection
├── models/
│ ├── Product.ts # Product model
│ └── User.ts # User model
├── routes/
│ ├── product.routes.ts
│ └── auth.routes.ts
├── controllers/
│ ├── product.controller.ts
│ └── auth.controller.ts
├── middlewares/
│ └── auth.middleware.ts
├── validators/
│ └── product.validator.ts
└── types/
└── express.d.ts
