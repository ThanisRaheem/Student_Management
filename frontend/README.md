# Student Management System - Frontend

A modern, responsive, and secure admin dashboard for managing student records. Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **React Hook Form**, **Zod**, and **Axios**.

---

## 🚀 Features

- 🔐 **JWT Authentication & Protection**: Secure login flow with persistent token storage in `localStorage` and automatic route protection via React Context.
- 📊 **Interactive Dashboard**: Displays live metrics (Total Students, Male/Female count) and recent student registrations.
- 👨‍🎓 **Complete Student Management (CRUD)**:
  - Add new student with Zod client-side validation.
  - View paginated list of all students.
  - Search students with debounced input (by Student ID, Full Name, Email, or Course).
  - Inspect detailed student profiles.
  - Edit existing student information.
  - Delete student records with confirmation modal.
- 📱 **Responsive & Clean UI**: Fully responsive sidebar navigation with mobile overlay drawer, interactive notifications (React Hot Toast), and clean design tokens.

---

## 🛠️ Technologies Used

- **Framework**: [Next.js](https://nextjs.org/) (App Router & Webpack dev server)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State & Context**: React Context API (`AuthContext`)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)

---

## 📋 Prerequisites

- **Node.js**: `v18.0.0` or higher (Tested on `v22.13.1`)
- **npm**: `v9.0.0` or higher
- **Spring Boot Backend**: Running on `http://localhost:8080`

---

## ⚙️ Environment Configuration

Create a `.env.local` file in the root `frontend/` directory:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

> **Note**: Only `NEXT_PUBLIC_` variables are exposed to the browser. Do not store sensitive backend secrets in this file.

---

## 🏃 How to Run the Frontend

1. Open your terminal in the `frontend` folder:
   ```bash
   cd frontend
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install --legacy-peer-deps
   ```

3. Start the Next.js development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```text
   http://localhost:3000
   ```

---

## 🔑 Default Admin Credentials (Development Testing)

Use these credentials to log into the admin dashboard:

```text
Email: admin@gmail.com
Password: Admin@123
```

---

## 📁 Folder Structure

```text
frontend/
├── src/
│   ├── app/
│   │   ├── login/
│   │   │   └── page.tsx              # Login Route
│   │   ├── dashboard/
│   │   │   └── page.tsx              # Admin Dashboard Route
│   │   ├── students/
│   │   │   ├── page.tsx              # Student Directory & Search Route
│   │   │   ├── add/
│   │   │   │   └── page.tsx          # Add Student Route
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx          # Student Profile Details Route
│   │   │   └── edit/
│   │   │       └── [id]/
│   │   │           └── page.tsx      # Edit Student Route
│   │   ├── layout.tsx                # Root App Layout with AuthProvider & Toaster
│   │   ├── page.tsx                  # Root Route (Auth Redirect)
│   │   └── globals.css               # Global Tailwind CSS Styles
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── DashboardLayout.tsx   # Shell Layout for Admin Pages
│   │   │   ├── Sidebar.tsx           # Desktop Navigation Sidebar
│   │   │   ├── MobileSidebar.tsx     # Mobile Collapsible Drawer
│   │   │   └── Header.tsx            # Sticky Header with Profile & Logout
│   │   ├── students/
│   │   │   ├── StudentForm.tsx       # Reusable Form for Add/Edit
│   │   │   ├── StudentTable.tsx      # Directory Data Table
│   │   │   ├── StudentSearch.tsx     # Search Bar Component
│   │   │   ├── StudentDetails.tsx    # Detailed Profile Card
│   │   │   └── DeleteStudentModal.tsx # Confirmation Delete Modal
│   │   ├── dashboard/
│   │   │   ├── StatCard.tsx          # Summary Metric Cards
│   │   │   └── RecentStudents.tsx    # Recent Registrations Table
│   │   └── ui/
│   │       ├── Button.tsx            # Reusable Styled Button
│   │       ├── Input.tsx             # Text/Email/Number Input with Errors
│   │       ├── Select.tsx            # Dropdown Select Component
│   │       ├── Modal.tsx             # Accessible Modal Backdrop
│   │       ├── Loader.tsx            # Loading Spinner Component
│   │       ├── EmptyState.tsx        # Empty State Display
│   │       └── Pagination.tsx        # Table Page Controller
│   │
│   ├── context/
│   │   └── AuthContext.tsx           # Global Auth State & Token Management
│   ├── hooks/
│   │   ├── useAuth.ts                # Hook to Consume AuthContext
│   │   └── useDebounce.ts            # Hook for Search Input Debouncing
│   ├── lib/
│   │   ├── api.ts                    # Axios Instance with Request/Response Interceptors
│   │   ├── auth.ts                   # LocalStorage Helpers
│   │   ├── validation.ts             # Zod Validation Schemas
│   │   └── utils.ts                  # Classnames Helper
│   ├── services/
│   │   ├── authService.ts            # Login API Calls
│   │   ├── studentService.ts         # Student CRUD API Calls
│   │   └── dashboardService.ts       # Summary API Calls
│   └── types/
│       ├── auth.ts                   # Auth Types
│       ├── student.ts                # Student Models & Forms
│       └── api.ts                    # Backend Response Wrapper Models
├── .env.local                        # Local Environment Variables
├── package.json                      # Scripts & Project Dependencies
└── README.md                         # Project Documentation
```

---

## 🔒 Authentication Flow

1. User opens `http://localhost:3000`. The root route (`/`) checks `AuthContext`.
2. If unauthenticated, user is redirected to `/login`.
3. Submitting credentials calls `POST /api/auth/login`.
4. Upon success, the backend returns a JWT token. The app saves the token to `localStorage` and updates `AuthContext`.
5. Axios attaches `Authorization: Bearer <token>` to every subsequent request via `src/lib/api.ts`.
6. If backend returns a `401 Unauthorized` (token expired or invalid), the Axios response interceptor clears local storage and redirects the browser to `/login`.

---

## ⚠️ Common Errors & Troubleshooting

| Error | Root Cause | Solution |
| :--- | :--- | :--- |
| `Backend connection refused` | Spring Boot is not running on port 8080. | Start the backend application at `http://localhost:8080`. |
| `CORS Error` | Backend missing `@CrossOrigin` annotation. | Ensure Spring Boot controller has `@CrossOrigin(origins = "http://localhost:3000")`. |
| `401 Unauthorized` | Invalid JWT token or expired session. | Clear browser `localStorage` and log in again. |
| `npm is not recognized` | Node.js environment paths not added to system PATH. | Reinstall Node.js and restart terminal. |
| `Port 3000 already in use` | Another process is occupying port 3000. | Run `npx kill-port 3000` or specify another port using `npm run dev -- -p 3001`. |

---

## 🔒 Security Note: LocalStorage vs HTTP-Only Cookies

For local development, storing JWT tokens in `localStorage` is convenient. However, for **production environments**, using **HTTP-Only SameSite Cookies** is significantly safer because it prevents XSS (Cross-Site Scripting) attacks from stealing tokens. HTTP-Only cookie authentication requires backend support to set the cookie in HTTP headers.
