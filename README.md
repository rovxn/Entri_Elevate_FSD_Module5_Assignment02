# Personal Task Manager (MERN Stack)

A modern, full-stack personal task management application built with MongoDB, Express.js, React, and Node.js. Styled with Tailwind CSS for a premium look and feel.

## 🚀 Features

- **User Authentication**: Secure Login and Register functionality using JWT and bcrypt.
- **Task Management**:
  - Add tasks with ease.
  - Mark tasks as completed/incomplete.
  - Delete tasks.
  - Tasks are private to each user.
- **Modern UI**: Sleek, responsive design with Tailwind CSS, including hover effects and smooth transitions.
- **RESTful API**: Robust backend API for managing users and tasks.

## 🛠️ Technology Stack

- **Frontend**: React.js, Tailwind CSS, Axios, React Router 6.
- **Backend**: Node.js, Express.js, JWT, Bcrypt.js.
- **Database**: MongoDB (via Mongoose).
- **Styling**: Tailwind CSS.

## 📁 Project Structure

```text
.
├── client/              # Frontend React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components (Login, Register, Dashboard)
│   │   ├── api.js       # Axios configuration with interceptors
│   │   └── ...
├── server/              # Backend Express application
│   ├── config/          # Database configuration
│   ├── controllers/     # Route logic
│   ├── middleware/      # Authentication middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API endpoints
│   ├── app.js           # Server entry point
│   └── .env             # Environment variables
└── package.json         # Root package file
```

## ⚙️ How to Run

### 1. Prerequisites
- Node.js installed on your machine.
- MongoDB Server running locally or a MongoDB Atlas connection string.

### 2. Setup Database
The server expects a MongoDB instance. By default, it looks for `mongodb://localhost:27017/taskmanager`. You can change this in the `.env` file.

### 3. Server Installation
```bash
cd server
npm install
```

### 4. Client Installation
```bash
cd client
npm install
```

### 5. Running the Application

You need to start both the server and the client.

#### Option A: Running separately (Recommended for debugging)

**Start Server:**
```bash
cd server
npm run dev
```

**Start Client:**
```bash
cd client
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port), and the API will run on `http://localhost:6060`.

## 🔑 Environment Variables

The server uses the following environment variables (found in `server/.env`):
- `PORT`: Port number for the server (default: 6060).
- `MONGO_URI`: MongoDB connection string.
- `JWT_SECRET`: Secret key for JWT signing.

## 📝 License

This project is open-source and available under the ISC License.
