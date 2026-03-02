# 🛒 E-COMA - Full-Stack E-commerce Platform

A modern e-commerce application built with **Laravel 11** and **React (Vite)**. This project features a complete shopping experience with an administrative dashboard for product and order management.

## ✨ Key Features
- **Authentication:** Secure user login and registration using Laravel Sanctum.
- **Product Management:** Full CRUD operations for products (Admin only).
- **Shopping Cart:** Add, remove, and manage items in real-time.
- **Order System:** Checkout process with order tracking for administrators.
- **Image Uploads:** Product images are stored and served via Laravel Storage.

## 🛠️ Tech Stack
- **Backend:** Laravel 11 (REST API)
- **Frontend:** React, Tailwind CSS, Axios, SweetAlert2
- **Database:** MySQL

## 🚀 Installation & Setup

### 1. Backend (Laravel)
```bash
cd ecommerce-backend
composer install
cp .env.example .env
php artisan key:generate
php artisan storage:link
php artisan migrate
php artisan serve
2. Frontend (React)
Bash
cd ecommerce-frontend
npm install
npm run dev
---

## 📸 Screenshots

### 🏠 Product Catalog (Admin/Client View)
![Home Page](./screenshots/admin.png)

### 🛒 Shopping Cart System
![Cart](./screenshots/cart.png)

### ⚙️ Admin Panel - Adding New Products
![Add Product](./screenshots/addproduct_Admin.png)

### 📦 Order Management Dashboard
![Orders Dashboard](./screenshots/orders.png)

### 👥 Client Empty State
![Client View](./screenshots/client.png)

---
👤 Author
Mouad El Amri - GitHub Profile
 
