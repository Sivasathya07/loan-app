
# Loan Application System

A full-stack MERN application for managing loan applications with User and Admin roles.

## Features
- **User**: Apply for loans, View status, Calculate EMI, Upload documents.
- **Admin**: View all applications, Approve/Reject loans, Dashboard statistics.
- **Security**: JWT Authentication, Password Hashing, Protected Routes.

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### 1. Backend Setup
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed the database (Creates Admin user):
   ```bash
   node seeder.js
   ```
   *Admin Credentials:*
   - Email: `admin@example.com`
   - Password: `adminpassword`
4. Start the server:
   ```bash
   npm run dev
   ```
   Server runs on http://localhost:5000

### 2. Frontend Setup
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React app:
   ```bash
   npm run dev
   ```
   Frontend runs on http://localhost:5173

## Usage
1. Open your browser to `http://localhost:5173`.
2. Login with the Admin credentials to access the Admin Dashboard.
3. Or Register a new user to Apply for a Loan.

## Technologies
- MongoDB, Express.js, React, Node.js
- Tailwind CSS, Axios, React Router
