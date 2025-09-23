#  Event X Studio - Backend

Event X Studio is a backend system for managing and booking events, built with **Node.js** and **MongoDB**. It supports email verification, QR code scanning, and real-time WebSocket notifications.

---

## 🌟 Features

- 🔐 Authentication & Authorization using JWT
- 📧 Email verification during user registration
- 👤 User management (register, login, profile update)
- 📅 Event management (create, update, delete, list)
- 🛠️ Role-based access control (Admin / User)
- 📲 QR Code generation and scanning with WebSocket alerts
- 💳 Payment verification via QR scan

---

## 🛠️ Tech Stack

| Technology       | Purpose                          |
|------------------|----------------------------------|
| Node.js + Express| Backend server & API routing     |
| MongoDB + Mongoose| Data storage & modeling         |
| JWT              | Authentication & authorization   |
| Nodemailer       | Email verification service       |
| ws               | Real-time WebSocket |
| dotenv           | Environment variable management  |

---

## ⚙️ Setup & Installation

1. 📥 Clone the repository

```bash
git clone https://github.com/username/event-x-studio.git
cd event-x-studio
```

2. 📦 Install dependencies

```bash
npm install
```

3. 🚀 Run the server

```bash
npm run dev
```

---

## 📌 API Endpoints Summary

### 👤 Users

| Method | Endpoint              | Description                  |
|--------|------------------------|------------------------------|
| POST   | `/api/auth/register`   | Register a new user          |
| POST   | `/api/auth/login`      | Login user                   |
| GET    | `/api/users`           | Get all users (Admin only)   |
| GET    | `/api/users/:id`       | Get user profile             |

### 🎟️ Events

| Method | Endpoint              | Description                  |
|--------|------------------------|------------------------------|
| POST   | `/api/events`          | Create event (Admin only)    |
| GET    | `/api/events`          | List all events              |
| GET    | `/api/events/:id`      | Get event details            |

### 📲 QR & Payments

| Method | Endpoint              | Description                          |
|--------|------------------------|--------------------------------------|
| POST   | `/qr-scanned`          | Create a payment QR for an event     |
| GET    | `/qr-scanned`          | Mark QR as scanned + notify clients |
| GET    | `/has-payment`         | List all paid events for a user      |

---

## 📡 WebSocket Integration

When a QR code is scanned, all connected clients receive a real-time notification via WebSocket indicating success or failure.

---

## 📜 License

MIT License © 2025
