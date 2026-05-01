# 🏥 Hospital Website — Bachelor's Project

A full-stack web application for medical institutions built with the **MERN stack**. The platform supports three user roles — **patient**, **doctor**, and **admin** — each with a dedicated panel, registration flow, and role-based functionality.

## Features

- Role-based access control (patient / doctor / admin)
- User registration and authentication
- Patient panel: book appointments, view medical history
- Doctor panel: manage appointments, view patient info
- Admin panel: manage users, doctors, and overall system data
- Responsive UI built with React and CSS

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Auth | JWT |

## Project Structure

```
├── frontend/     # React application
├── backend/      # Express.js API server
└── dashboard/    # Admin panel
```

## Getting Started

### Prerequisites

- Node.js v14+
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Alina9782/Hospital-website---Bachelor-s.git
   cd Hospital-website---Bachelor-s
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables**

   Create a `.env` file in the `backend` folder:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

5. **Run the app**

   Start the backend:
   ```bash
   cd backend
   npm start
   ```

   Start the frontend (in a separate terminal):
   ```bash
   cd frontend
   npm start
   ```

   The app will be available at `http://localhost:3000`

## Author

Alina Kotenko-Tymkiv — [LinkedIn](https://www.linkedin.com/in/frontend-alina-kotenko-tymkiv) | [GitHub](https://github.com/Alina9782)
