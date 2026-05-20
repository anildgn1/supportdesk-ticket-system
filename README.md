# SupportDesk — Full-Stack Help Desk Ticket Management System

SupportDesk is a full-stack help desk ticket management application built with React, Node.js, Express, and PostgreSQL. The project allows users to create support tickets, track ticket status, add comments, and view activity history. Admin users can manage ticket status, priority, and delete tickets.

This project was developed as a portfolio-ready full-stack application to demonstrate frontend development, backend API design, authentication, role-based access control, and relational database usage.

---

## Features

### Authentication

- User registration
- User login
- JWT-based authentication
- Protected frontend routes
- Persistent login with LocalStorage

### Role-Based Access Control

- Admin and user roles
- Admins can view all tickets
- Regular users can view and manage their own tickets
- Admins can update ticket status and priority
- Admins can delete tickets
- Users can create tickets and add comments

### Ticket Management

- Create support tickets
- View ticket list
- View ticket details
- Update ticket status
- Update ticket priority
- Delete tickets
- Search tickets
- Filter tickets by status
- Filter tickets by priority

### Comment System

- Add comments to tickets
- View ticket conversation history
- Comments are linked to users and tickets

### Activity Log

- Ticket creation activity
- Ticket update activity
- Comment activity
- Ticket lifecycle timeline on the detail page

### Dashboard

- Total tickets
- Open tickets
- In progress tickets
- Resolved tickets
- High priority tickets
- Recent tickets
- Ticket status chart
- Priority overview chart

---

## Tech Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Tailwind CSS
- Recharts

### Backend

- Node.js
- Express.js
- PostgreSQL
- JSON Web Token
- bcrypt
- pg

### Database

- PostgreSQL relational database
- Users, tickets, comments, and activities tables
- Foreign key relationships

---

## Project Structure

```txt
supportdesk/
├─ client/
│  ├─ src/
│  │  ├─ api/
│  │  │  └─ axios.js
│  │  ├─ components/
│  │  │  ├─ Layout.jsx
│  │  │  ├─ Navbar.jsx
│  │  │  ├─ ProtectedRoute.jsx
│  │  │  ├─ Sidebar.jsx
│  │  │  └─ StatCard.jsx
│  │  ├─ context/
│  │  │  └─ AuthContext.jsx
│  │  ├─ pages/
│  │  │  ├─ Login.jsx
│  │  │  ├─ Register.jsx
│  │  │  ├─ Dashboard.jsx
│  │  │  ├─ Tickets.jsx
│  │  │  ├─ CreateTicket.jsx
│  │  │  └─ TicketDetail.jsx
│  │  ├─ App.jsx
│  │  ├─ main.jsx
│  │  └─ index.css
│  └─ package.json
│
├─ server/
│  ├─ database/
│  │  └─ schema.sql
│  ├─ src/
│  │  ├─ config/
│  │  │  └─ db.js
│  │  ├─ controllers/
│  │  │  ├─ authController.js
│  │  │  ├─ ticketController.js
│  │  │  ├─ commentController.js
│  │  │  └─ dashboardController.js
│  │  ├─ middleware/
│  │  │  └─ authMiddleware.js
│  │  ├─ routes/
│  │  │  ├─ authRoutes.js
│  │  │  ├─ ticketRoutes.js
│  │  │  ├─ commentRoutes.js
│  │  │  └─ dashboardRoutes.js
│  │  └─ server.js
│  ├─ .env.example
│  └─ package.json
│
├─ .gitignore
└─ README.md