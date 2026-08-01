# Student Management System - Spring Boot Backend

A secure, production-ready REST API backend for a Student Management System built using **Java 21**, **Spring Boot 3.3**, **Spring Security**, **JWT Authentication**, **Spring Data MongoDB**, and **Jakarta Validation**.

---

## 📌 Project Overview
This system provides an administrative backend interface to manage student records, search students across multiple criteria, enforce strict validation, generate stateless JWT tokens for security, and present aggregate dashboard metrics.

---

## ✨ Features
- 🔐 **Secure Admin Authentication**: Login with default credentials (`admin@gmail.com` / `Admin@123`) using BCrypt password hashing.
- 🔑 **Stateless JWT Authorization**: Uses `Bearer` token authorization for all protected endpoints.
- 👨‍🎓 **Complete Student CRUD**: Add, retrieve, update, and delete student records.
- 🔍 **Case-Insensitive Multi-Field Search**: Search students dynamically by `fullName`, `email`, `studentId`, or `course`.
- 📊 **Pagination & Sorting**: Configurable page index, page size, sort field, and direction (`asc`/`desc`).
- 📈 **Dashboard Analytics**: Summarizes total student count, male/female distribution, and returns the 5 most recently added students.
- 🛡️ **Centralized Error Handling**: Intercepts validation errors and custom exceptions to return consistent HTTP status codes and JSON error objects.
- 🌐 **CORS Configuration**: Pre-configured to work with a Next.js or React frontend on `http://localhost:3000`.

---

## 🛠️ Tech Stack
* **Java 21**
* **Spring Boot 3.3.5**
* **Apache Maven**
* **Spring Web** (REST API Controllers)
* **Spring Data MongoDB** (MongoDB Atlas integration)
* **Spring Security & JJWT 0.12.6** (JWT authentication & authorization)
* **Jakarta Bean Validation** (Data validation constraints)
* **Lombok** (Boilerplate code reduction)
* **Spring Boot DevTools**

---

## 📁 Project Structure
```text
com.studentmanagement.backend
│
├── config
│   ├── CorsConfig.java
│   └── DataInitializer.java
│
├── controller
│   ├── AuthController.java
│   ├── StudentController.java
│   └── DashboardController.java
│
├── dto
│   ├── ApiResponse.java
│   ├── DashboardResponse.java
│   ├── LoginRequest.java
│   ├── LoginResponse.java
│   ├── PagedResponse.java
│   ├── StudentRequest.java
│   └── StudentResponse.java
│
├── exception
│   ├── DuplicateResourceException.java
│   ├── ErrorResponse.java
│   ├── GlobalExceptionHandler.java
│   └── ResourceNotFoundException.java
│
├── model
│   ├── Admin.java
│   └── Student.java
│
├── repository
│   ├── AdminRepository.java
│   └── StudentRepository.java
│
├── security
│   ├── CustomUserDetailsService.java
│   ├── JwtAuthenticationFilter.java
│   ├── JwtService.java
│   └── SecurityConfig.java
│
├── service
│   ├── AuthService.java
│   ├── DashboardService.java
│   └── StudentService.java
│
└── StudentManagementBackendApplication.java
```

---

## ⚙️ MongoDB Setup Guide

### Option A: Local MongoDB & MongoDB Compass (Recommended for Local Development)
1. Download and install **MongoDB Community Server** and **MongoDB Compass** from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community).
2. Start your local MongoDB service (it runs automatically on port `27017` on Windows).
3. Open **MongoDB Compass**.
4. Paste the local connection string:
   ```text
   mongodb://localhost:27017
   ```
5. Click **Connect**.
6. When you run the Spring Boot app, it will automatically connect to `mongodb://localhost:27017` and create the `student_management_db` database along with `admins` and `students` collections.

### Option B: MongoDB Atlas (Cloud Database)
1. Create a free account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new project and build a **M0 Free Cluster**.
3. Under **Database Access**, create a database user with read/write permissions.
4. Under **Network Access**, click **Add IP Address** and add `0.0.0.0/0` (Allow Access from Anywhere).
5. In your cluster dashboard, click **Connect** -> **Drivers** -> Copy the connection URI:
   ```text
   mongodb+srv://<username>:<password>@cluster0.mongodb.net/student_management_db?retryWrites=true&w=majority
   ```


---

## 🔑 Environment Variables Setup (Windows)

### Option 1: Temporary Session (PowerShell)
```powershell
$env:MONGODB_URI="mongodb+srv://adminUser:YourPassword@cluster0.mongodb.net/student_management_db?retryWrites=true&w=majority"
$env:JWT_SECRET="404E635266556A586E3272357538782F413F4428472B4B6250655368566D5971"
$env:FRONTEND_URL="http://localhost:3000"
```

### Option 2: Temporary Session (Command Prompt - `cmd`)
```cmd
set MONGODB_URI=mongodb+srv://adminUser:YourPassword@cluster0.mongodb.net/student_management_db?retryWrites=true&w=majority
set JWT_SECRET=404E635266556A586E3272357538782F413F4428472B4B6250655368566D5971
set FRONTEND_URL=http://localhost:3000
```

### Option 3: Permanent User Environment Variables (Windows GUI)
1. Press `Win + R`, type `sysdm.cpl`, and press **Enter**.
2. Go to the **Advanced** tab -> Click **Environment Variables**.
3. Under **User variables for your_user**, click **New**:
   - Variable name: `MONGODB_URI`
   - Variable value: `mongodb+srv://<username>:<password>@cluster0.mongodb.net/student_management_db`
4. Click **New** again:
   - Variable name: `JWT_SECRET`
   - Variable value: `404E635266556A586E3272357538782F413F4428472B4B6250655368566D5971`

---

## 🚀 How to Run the Project

1. Open your terminal in the project root folder `student-management-backend`.
2. Compile the project:
   ```powershell
   mvn clean compile
   ```
3. Run the application:
   ```powershell
   mvn spring-boot:run
   ```
   Or execute the packaged JAR:
   ```powershell
   java -jar target/backend-0.0.1-SNAPSHOT.jar
   ```
4. The server will start on `http://localhost:8081`.
5. On startup, `DataInitializer` automatically creates the default admin user in MongoDB:
   - **Email**: `admin@gmail.com`
   - **Password**: `Admin@123`
   - **Role**: `ADMIN`

---

## 📡 API Endpoints Summary

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Public | Log in admin & obtain JWT token |
| `POST` | `/api/students` | Admin (JWT) | Add a new student |
| `GET` | `/api/students` | Admin (JWT) | Get all students (paginated & sorted) |
| `GET` | `/api/students/{id}` | Admin (JWT) | Get student details by MongoDB ID |
| `PUT` | `/api/students/{id}` | Admin (JWT) | Update student details |
| `DELETE` | `/api/students/{id}` | Admin (JWT) | Delete a student |
| `GET` | `/api/students/search` | Admin (JWT) | Search students by name, email, student ID, or course |
| `GET` | `/api/dashboard/summary` | Admin (JWT) | Fetch dashboard total & gender metrics |

---

## 🧪 Postman Testing Instructions (Step-by-Step)

### Step 1: Admin Login (Obtain JWT)
- **Method**: `POST`
- **URL**: `http://localhost:8080/api/auth/login`
- **Headers**: `Content-Type: application/json`
- **Body** (raw JSON):
  ```json
  {
    "email": "admin@gmail.com",
    "password": "Admin@123"
  }
  ```
- **Response** (HTTP 200 OK):
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1p...",
    "tokenType": "Bearer",
    "email": "admin@gmail.com",
    "role": "ADMIN"
  }
  ```
👉 **Copy the returned token value.**

---

### Step 2: Add a Student
- **Method**: `POST`
- **URL**: `http://localhost:8080/api/students`
- **Headers**:
  - `Authorization`: `Bearer YOUR_JWT_TOKEN`
  - `Content-Type`: `application/json`
- **Body** (raw JSON):
  ```json
  {
    "studentId": "STU001",
    "fullName": "Mohamed Ameen",
    "email": "mohamed.ameen@example.com",
    "phoneNumber": "+1234567890",
    "course": "Computer Science",
    "age": 22,
    "gender": "Male",
    "address": "123 Main Street, NY"
  }
  ```
- **Response** (HTTP 201 Created):
  ```json
  {
    "success": true,
    "message": "Student created successfully",
    "data": {
      "id": "66ab0123456789abcdef0123",
      "studentId": "STU001",
      "fullName": "Mohamed Ameen",
      "email": "mohamed.ameen@example.com",
      "phoneNumber": "+1234567890",
      "course": "Computer Science",
      "age": 22,
      "gender": "Male",
      "address": "123 Main Street, NY",
      "registrationDate": "2026-07-31",
      "createdAt": "2026-07-31T09:40:00",
      "updatedAt": "2026-07-31T09:40:00"
    },
    "timestamp": "2026-07-31T09:40:00"
  }
  ```

---

### Step 3: Get All Students (With Pagination)
- **Method**: `GET`
- **URL**: `http://localhost:8080/api/students?page=0&size=10&sortBy=createdAt&direction=desc`
- **Headers**: `Authorization: Bearer YOUR_JWT_TOKEN`
- **Response** (HTTP 200 OK):
  ```json
  {
    "success": true,
    "message": "Students retrieved successfully",
    "data": {
      "content": [ ... ],
      "page": 0,
      "size": 10,
      "totalElements": 1,
      "totalPages": 1,
      "last": true
    }
  }
  ```

---

### Step 4: Get One Student by MongoDB ID
- **Method**: `GET`
- **URL**: `http://localhost:8080/api/students/66ab0123456789abcdef0123`
- **Headers**: `Authorization: Bearer YOUR_JWT_TOKEN`

---

### Step 5: Search Students
- **Method**: `GET`
- **URL**: `http://localhost:8080/api/students/search?keyword=Ameen`
- **Headers**: `Authorization: Bearer YOUR_JWT_TOKEN`

---

### Step 6: Update a Student
- **Method**: `PUT`
- **URL**: `http://localhost:8080/api/students/66ab0123456789abcdef0123`
- **Headers**:
  - `Authorization`: `Bearer YOUR_JWT_TOKEN`
  - `Content-Type`: `application/json`
- **Body** (raw JSON):
  ```json
  {
    "studentId": "STU001",
    "fullName": "Mohamed Ameen Updated",
    "email": "mohamed.ameen@example.com",
    "phoneNumber": "+9876543210",
    "course": "Software Engineering",
    "age": 23,
    "gender": "Male",
    "address": "456 Park Avenue, NY"
  }
  ```

---

### Step 7: Delete a Student
- **Method**: `DELETE`
- **URL**: `http://localhost:8080/api/students/66ab0123456789abcdef0123`
- **Headers**: `Authorization: Bearer YOUR_JWT_TOKEN`

---

### Step 8: View Dashboard Summary
- **Method**: `GET`
- **URL**: `http://localhost:8080/api/dashboard/summary`
- **Headers**: `Authorization: Bearer YOUR_JWT_TOKEN`
- **Response** (HTTP 200 OK):
  ```json
  {
    "totalStudents": 1,
    "maleStudents": 1,
    "femaleStudents": 0,
    "recentlyAddedStudents": [ ... ]
  }
  ```

---

## ❓ Common Errors & Solutions

| Error Message / Status | Root Cause | Beginner-Friendly Solution |
| :--- | :--- | :--- |
| `401 Unauthorized` | Missing or invalid JWT token in header | Ensure `Authorization` header is set to `Bearer YOUR_TOKEN` without extra spaces. |
| `403 Forbidden` | Expired token or forbidden resource | Re-login via `/api/auth/login` to obtain a fresh JWT. |
| `409 Conflict` | Duplicate `studentId` or `email` | Ensure every student has a unique student ID and email address. |
| `400 Bad Request` | Validation constraint failure (e.g. age < 15) | Check response `errors` map to fix invalid fields. |
| `MongoSocketOpenException` | Incorrect connection string or blocked IP | Verify your `MONGODB_URI` and check MongoDB Atlas Network Access whitelist (`0.0.0.0/0`). |
