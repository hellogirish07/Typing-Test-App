# Typing Test App

A full-stack typing practice application with user authentication, progress tracking, and responsive UI.

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Database Setup](#database-setup)
  - [Run the App](#run-the-app)
- [Available Pages](#available-pages)
- [API Reference](#api-reference)
- [Configuration](#configuration)
- [Potential Improvements](#potential-improvements)

## Project Overview

This project is a typing test web app that lets users register, log in, take typing tests, and view their performance history on a dashboard. The backend is built with Node.js, Express, MySQL, and JWT authentication, while the frontend uses plain HTML/CSS/JavaScript with Tailwind utilities.

## Features

- User registration and login
- Secure authentication using JWT
- Protected profile and dashboard pages
- Typing test with WPM and accuracy tracking
- Test score persistence in MySQL
- Responsive navigation menu and mobile-friendly layout
- User progress overview with recent test history

## Tech Stack

- Frontend: HTML, CSS, JavaScript, Tailwind Browser plugin
- Backend: Node.js, Express
- Database: MySQL
- Authentication: JSON Web Tokens (JWT)
- Password hashing: bcrypt

## Project Structure

- `client/`
  - `index.html` - Landing page
  - `login.html` - Login page
  - `register.html` - Registration page
  - `test.html` - Typing test interface
  - `dashboard.html` - User dashboard and recent tests
  - `profile.html` - User profile page
  - `css/` - Stylesheets for app and test UI
  - `js/` - Frontend interaction scripts
- `server/`
  - `server.js` - Express application and API routes
  - `package.json` - Server dependencies and scripts
  - `config/db.js` - MySQL connection configuration
  - `middleware/auth.js` - JWT authentication middleware
  - `routes/` - (empty / future routing files)
  - `controllers/` - (empty / future controllers)
  - `models/` - (empty / future database models)

## Getting Started

### Prerequisites

- Node.js and npm
- MySQL server

### Installation

1. Open a terminal and navigate to the `server` folder:
   ```powershell
   cd server
   ```
2. Install server dependencies:
   ```powershell
   npm install
   ```

### Database Setup

Create the application database and tables in MySQL. Example SQL:

```sql
CREATE DATABASE typing_test_app;
USE typing_test_app;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE test_scores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  test_type VARCHAR(50) NOT NULL,
  test_time INT NOT NULL,
  wpm INT NOT NULL,
  accuracy INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### Run the App

From the `server` directory:

```powershell
npm run dev
```

Then open the browser at:

- `http://localhost:5000`
- `http://localhost:5000/login`
- `http://localhost:5000/register`

## Available Pages

- `/` - Landing page with call to action
- `/login` - User login form
- `/register` - User registration form
- `/test` - Typing test interface
- `/dashboard` - User stats and recent tests
- `/profile` - Profile details and account info

## API Reference

### POST `/api/register`

Register a new user.

Request body:
```json
{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

### POST `/api/login`

Authenticate a user and return a JWT.

Request body:
```json
{
  "email": "string",
  "password": "string"
}
```

Response contains:
- `token`
- `username`

### POST `/api/save-score`

Save typing test results for a user.

Request body:
```json
{
  "user_id": number,
  "test_type": "string",
  "test_time": number,
  "wpm": number,
  "accuracy": number
}
```

### GET `/api/profile`

Return user profile data.
Requires `Authorization: Bearer <token>` header.

### GET `/api/dashboard`

Return user dashboard stats and recent tests.
Requires `Authorization: Bearer <token>` header.

## Configuration

- Database settings are located in `server/config/db.js`.
- JWT secret is currently hard-coded in `server/middleware/auth.js`.

> Note: For production use, move sensitive configuration values into environment variables and update the server to load them securely.

## Potential Improvements

- Replace hard-coded DB and JWT secrets with environment variables
- Add frontend validation and better error handling
- Improve mobile layout for the typing test page
- Add password strength checks and email verification
- Add charts or graphs to the dashboard
- Refactor backend into route and controller modules
