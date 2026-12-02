# Student Management System

A simple full-stack Student Management Application developed using React, Spring Boot, and MySQL.

## Features

- Add new student records
- View all student records
- Update student details
- Delete student records
- Store student information in MySQL
- Connect React frontend with Spring Boot REST APIs

## Technologies Used

**Frontend**
- React.js
- HTML
- CSS
- JavaScript
- Vite

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- Maven
- REST API

**Database**
- MySQL

## Project Structure

```text
student-management/
├── frontend/
│   ├── src/
│   └── package.json
├── src/
│   └── main/
│       ├── java/
│       └── resources/
├── pom.xml
├── .gitignore
└── README.md
```

## Database Setup

Create a MySQL database:

```sql
CREATE DATABASE student_management;
```

The application uses a `students` table with the following fields:

- id
- name
- email
- department
- year

## How to Run the Project

### 1. Start the Backend

Open a terminal in the project root folder.

Set your MySQL password:

```powershell
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
```

Run the Spring Boot application:

```powershell
mvn spring-boot:run
```

Backend URL: `http://localhost:8080`

### 2. Start the Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm.cmd run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Operation |
|---|---|---|
| GET | `/api/students` | View all students |
| GET | `/api/students/{id}` | View student by ID |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/{id}` | Update student |
| DELETE | `/api/students/{id}` | Delete student |

## Learning Outcomes

- Understanding full-stack application development
- Creating REST APIs using Spring Boot
- Performing CRUD operations
- Connecting Java applications with MySQL
- Integrating React with backend APIs


