# Virtual Event Management Backend

This project is a backend system for managing virtual events.  
It supports user authentication, event creation, and participant registration using in-memory data storage.

---

## 🚀 Features

- User registration & login (JWT + bcrypt)
- Role-based access (Organizer / Attendee)
- Create, update, delete events (Organizer only)
- Register for events (Attendee)
- In-memory storage (No database)
- Email notification simulation on registration
- RESTful API design

---

## 🛠 Tech Stack

- Node.js
- Express.js
- JWT Authentication
- bcryptjs
- UUID
- In-memory data structures

---

## 📂 Project Structure

src/
├── controllers/
├── middleware/
├── routes/
├── data/
├── utils/
└── server.js


---

## 🔐 Environment Variables

Create a `.env` file:

PORT=5000
JWT_SECRET=your_secret_key


---

## ▶️ Run the Project

```bash
npm install
npm run dev
🔗 API Endpoints
Auth
POST /register

POST /login

Events
GET /events

POST /events

PUT /events/:id

DELETE /events/:id

POST /events/:id/register

🧪 Testing
Use Postman to test the APIs.

📌 Notes
All data is stored in-memory

Restarting the server will reset data
