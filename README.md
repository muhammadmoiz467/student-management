# Student Management System

A full-stack Student Management System built with Next.js, TypeScript, Prisma ORM, and PostgreSQL. This application allows users to manage student records with complete CRUD functionality.

## Live Demo

[View Live Project](https://student-management-ten-peach.vercel.app)

## GitHub Repository

[View Source Code](https://github.com/muhammadmoiz467/student-management)

## Features

- Add new students
- View all students in a table
- Edit existing student records
- Delete student records
- Duplicate email validation
- Success and error toast notifications
- Loading spinners during Add, Edit, and Delete operations
- Responsive user interface
- Persistent database storage

## Tech Stack

**Frontend:**
- Next.js
- React
- TypeScript
- Tailwind CSS

**Backend:**
- Next.js API Routes
- Prisma ORM

**Database:**
- PostgreSQL
- Neon Database

**Notifications & Icons:**
- Sonner
- Lucide React

**Deployment:**
- Vercel

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/muhammadmoiz467/student-management.git
```

### 2. Navigate to Project Folder

```bash
cd student-management
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add your PostgreSQL connection string:

```env
DATABASE_URL="your_postgresql_connection_string"
```

Replace the placeholder with your own database connection string.

### 5. Run Prisma Migrations

```bash
npx prisma migrate deploy
```

### 6. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Purpose

This project was developed to gain practical experience with Next.js, TypeScript, PostgreSQL, Prisma ORM, API development, database migrations, and full-stack application deployment.

## Author

**Muhammad Moiz**

- GitHub: [muhammadmoiz467](https://github.com/muhammadmoiz467)
- Portfolio: [Moiz Portfolio](https://moiz-profile.vercel.app/)

---

⭐ If you find this project useful, feel free to explore the source code!