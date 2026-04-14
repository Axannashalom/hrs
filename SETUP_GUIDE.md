# Hotel Reservation System - Complete Setup Guide

## Overview

The Hotel Reservation System (HRS) is a complete web application for managing hotel room reservations and guest billing. It consists of:

- **Backend**: Node.js + Express.js + MySQL
- **Frontend**: React.js + Tailwind CSS
- **Authentication**: JWT-based session management

## Project Structure

```
HRS/
├── backend-project/     (Node.js API Server)
└── frontend-project/    (React Web Application)
```

---

## BACKEND SETUP

### Prerequisites

- Node.js (v14 or higher)
- MySQL Server (already installed or use online service)
- npm package manager

### Step 1: Navigate to Backend Directory

```bash
cd backend-project
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- express (Web framework)
- mysql2 (MySQL driver)
- dotenv (Environment variables)
- cors (Cross-Origin Resource Sharing)
- bcryptjs (Password hashing)
- jsonwebtoken (JWT authentication)

### Step 3: Configure Database Connection

Edit the `.env` file with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=         # Leave empty if no password set
DB_NAME=HRS
DB_PORT=3306
PORT=5000
JWT_SECRET=hrs_secret_key_2025
NODE_ENV=development
```

### Step 4: Create Database and Tables

Open MySQL command line or MySQL Workbench and run:

```bash
mysql -u root -p < config/schema.sql
```

Or copy and paste the contents of `config/schema.sql` into MySQL.

**This will create:**
- HRS database
- RoomCategory table (with Standard, Deluxe, Executive Suite)
- Room table
- User table (with default admin user)
- Guest table
- Reservation table
- Payment table

**Default Login Credentials:**
- Username: `admin`
- Password: `admin123`

### Step 5: Start Backend Server

```bash
npm start
```

You should see:
```
HRS Backend server running on port 5000
Environment: development
```

The API is now ready at: http://localhost:5000

**Test API:**
```bash
curl http://localhost:5000/api/health
```

Response:
```json
{
  "status": "HRS Backend is running"
}
```

---

## FRONTEND SETUP

### Prerequisites

- Node.js (v14 or higher)
- Backend running on http://localhost:5000

### Step 1: Navigate to Frontend Directory

```bash
cd frontend-project
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- react & react-dom (UI framework)
- react-router-dom (Navigation)
- axios (HTTP client)
- tailwindcss (CSS framework)

### Step 3: Start Development Server

```bash
npm start
```

The application will automatically open at: http://localhost:3000

You should see the login page.

### Step 4: Login with Default Credentials

```
Username: admin
Password: admin123
```

---

## COMPLETE APPLICATION FLOW

### 1. Login Page
- Enter username and password
- JWT token is stored in localStorage
- Redirects to Dashboard

### 2. Dashboard
- Welcome screen
- Quick access to all modules
- User information display

### 3. Rooms Page
- View all rooms with their status
- Add new rooms
- Delete rooms
- Room categories: Standard, Deluxe, Executive Suite

### 4. Guests Page
- Add new guest details
- View all guests
- Edit guest information
- Delete guests
- Fields: First Name, Last Name, Phone, Email, ID Number

### 5. Reservations Page
- Create new reservations
- Select guest and room
- Set check-in and check-out dates
- System automatically calculates total cost
- Edit reservation details
- Delete reservations
- Track reservation status

### 6. Payments Page
- Record payments for reservations
- Track payment status
- Multiple payment methods: Cash, Card, Bank Transfer
- Edit payment information
- Delete payment records

### 7. Reports Page
- Generate daily reports for selected date
- Shows: Guest Name, Room Number, Check-in, Check-out, Total Amount
- Print reports

---

## API ENDPOINTS

### Authentication
```
POST   /api/auth/login          - User login
POST   /api/auth/register       - User registration
```

### Rooms
```
GET    /api/rooms               - Get all rooms
GET    /api/rooms/:roomNumber   - Get specific room
GET    /api/rooms/available     - Search available rooms
GET    /api/rooms/categories    - Get room categories
POST   /api/rooms               - Create new room
PUT    /api/rooms/:roomNumber/status - Update room status
DELETE /api/rooms/:roomNumber   - Delete room
```

### Guests
```
GET    /api/guests              - Get all guests
GET    /api/guests/:guestId     - Get specific guest
POST   /api/guests              - Create new guest
PUT    /api/guests/:guestId     - Update guest
DELETE /api/guests/:guestId     - Delete guest
```

### Reservations
```
GET    /api/reservations                    - Get all reservations
GET    /api/reservations/:reservationId     - Get specific reservation
GET    /api/reservations/report/daily       - Get daily report
POST   /api/reservations                    - Create reservation
PUT    /api/reservations/:reservationId     - Update reservation
DELETE /api/reservations/:reservationId     - Delete reservation
```

### Payments
```
GET    /api/payments                        - Get all payments
GET    /api/payments/:reservationId         - Get reservation payments
POST   /api/payments                        - Record payment
PUT    /api/payments/:paymentId             - Update payment
DELETE /api/payments/:paymentId             - Delete payment
```

---

## DATABASE SCHEMA

### RoomCategory Table
```
CategoryID (INT, Primary Key, Auto-increment)
CategoryName (VARCHAR 100)
Description (TEXT)
PricePerNight (DECIMAL 10,2)
```

### Room Table
```
RoomNumber (VARCHAR 10, Primary Key)
CategoryID (INT, Foreign Key)
Status (ENUM: Available, Occupied, Maintenance)
```

### User Table
```
UserID (INT, Primary Key, Auto-increment)
Username (VARCHAR 50, Unique)
Password (VARCHAR 255, Hashed with bcryptjs)
Email (VARCHAR 100)
Role (ENUM: Admin, Receptionist)
CreatedAt (TIMESTAMP)
```

### Guest Table
```
GuestID (INT, Primary Key, Auto-increment)
FirstName (VARCHAR 50)
LastName (VARCHAR 50)
PhoneNumber (VARCHAR 20)
Email (VARCHAR 100)
IDNumber (VARCHAR 30)
CreatedAt (TIMESTAMP)
```

### Reservation Table
```
ReservationID (INT, Primary Key, Auto-increment)
GuestID (INT, Foreign Key)
RoomNumber (VARCHAR 10, Foreign Key)
CheckInDate (DATE)
CheckOutDate (DATE)
TotalCost (DECIMAL 10,2)
Status (ENUM: Pending, Confirmed, Checked-In, Checked-Out, Cancelled)
CreatedAt (TIMESTAMP)
UpdatedAt (TIMESTAMP)
```

### Payment Table
```
PaymentID (INT, Primary Key, Auto-increment)
ReservationID (INT, Foreign Key)
Amount (DECIMAL 10,2)
PaymentDate (DATETIME)
PaymentMethod (ENUM: Cash, Card, Bank Transfer)
Status (ENUM: Pending, Completed, Failed)
```

---

## FEATURES IMPLEMENTED

### ✅ User Authentication
- Login with username and password
- JWT token-based authentication
- Secure password hashing with bcryptjs
- Session management

### ✅ Room Management
- Create rooms with categories
- Update room status (Available/Occupied/Maintenance)
- Delete rooms
- View all rooms
- Check room availability by date range

### ✅ Guest Management
- Add guest information
- Store: Name, Phone, Email, ID Number
- Edit guest details
- Delete guest records
- View guest list

### ✅ Reservation Management
- Create reservations with automatic cost calculation
- Calculate total cost based on nights and room rate
- Update reservation details
- Delete reservations
- Track reservation status
- Room availability check

### ✅ Payment Management
- Record payments
- Track payment status
- Multiple payment methods
- Edit payment records
- Delete payments

### ✅ Reports
- Generate daily reports
- Show Guest Name, Room Number, Check-in, Check-out, Total Amount
- Calculate daily totals
- Print reports

### ✅ UI/UX
- Responsive design (mobile, tablet, desktop)
- Tailwind CSS styling
- Modal dialogs for forms
- Navigation menu
- User-friendly interface

---

## COMMON TASKS

### Add a New Room
1. Go to Rooms page
2. Click "Add New Room"
3. Enter Room Number (e.g., 101, 102)
4. Select Category (Standard/Deluxe/Executive)
5. Click "Create Room"

### Register a Guest
1. Go to Guests page
2. Click "Add New Guest"
3. Fill in: First Name, Last Name, Phone, Email, ID Number
4. Click "Create"

### Create a Reservation
1. Go to Reservations page
2. Click "New Reservation"
3. Select Guest and Room
4. Set Check-in and Check-out dates
5. System calculates total cost
6. Click "Create"

### Record a Payment
1. Go to Payments page
2. Click "Record Payment"
3. Select Reservation
4. Enter Amount
5. Select Payment Method
6. Click "Record"

### Generate Daily Report
1. Go to Reports page
2. Select a date
3. Click "Generate Report"
4. View or Print the report

---

## TROUBLESHOOTING

### Error: "Cannot connect to database"
**Solution:**
- Check MySQL is running
- Verify credentials in .env
- Check database name is "HRS"

### Error: "Port 5000 already in use"
**Solution:**
- Change PORT in .env or kill the process
- Windows: `netstat -ano | findstr :5000` then `taskkill /PID <PID>`
- Mac/Linux: `lsof -i :5000` then `kill -9 <PID>`

### Error: "CORS Error"
**Solution:**
- Ensure backend is running on localhost:5000
- Check CORS is enabled in server.js

### Login fails
**Solution:**
- Ensure backend API is running
- Check credentials: admin / admin123
- Clear browser cache and localStorage

### Reservations not calculating cost
**Solution:**
- Ensure room has correct category
- Category must have PricePerNight set

---

## RUNNING BOTH SERVERS

**Terminal 1 - Backend:**
```bash
cd backend-project
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend-project
npm start
```

Both servers will run and the frontend will automatically connect to the backend API.

---

## DEPLOYMENT

### Backend Deployment (Heroku, AWS, etc.)
1. Ensure .env variables are set on hosting
2. Deploy Node.js application
3. Update frontend to use production API URL

### Frontend Deployment (Netlify, Vercel, etc.)
1. Build: `npm run build`
2. Deploy build folder to hosting
3. Ensure API_BASE_URL points to production backend

---

## SECURITY NOTES

- Change default admin password after first login
- Use strong JWT_SECRET in production
- Implement rate limiting for login
- Use HTTPS in production
- Validate all inputs on backend
- Use environment variables for sensitive data

---

## SUPPORT

For issues or questions, check:
- Backend README.md
- Frontend README.md
- Database schema in config/schema.sql
- API endpoints documentation above

---

## EXAMINATION REQUIREMENTS CHECKLIST

- ✅ Entity Relationship Diagram (Design on paper before implementation)
- ✅ Database: HRS with all tables (Room, Guest, Reservation, Payment)
- ✅ RoomCategory table with pricing
- ✅ CRUD Operations: Room, Guest, Reservation, Payment pages
- ✅ Frontend: React.js with Tailwind CSS
- ✅ Backend: Node.js with Express.js
- ✅ Database: MySQL with proper relations
- ✅ Menu Bar: Room, Guest, Reservation, Payment, Reports, Logout
- ✅ Responsive Design
- ✅ Session-based Login
- ✅ Invoice Receipt (Payment page shows reservation details)
- ✅ Daily Reports (Date-based filtering and totals)
- ✅ Axios Integration for API calls
- ✅ Responsive Design on all pages

---

## Version

Hotel Reservation System v1.0.0
National Practical Examination 2024-2025
