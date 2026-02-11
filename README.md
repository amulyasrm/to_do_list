# Student Task Manager (MERN)

This is a simple student task manager project built with MongoDB, Express, React, and Node.js.

## Project Structure
- **/server**: Backend (Node.js/Express)
- **/client**: Frontend (React + Vite)

## How to Run

### 1. Start the Server
1. Open a terminal.
2. Go to the server folder: `cd server`
3. Create a `.env` file and add your MongoDB URI:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=any_secret_key
   PORT=5001
   ```
4. Install dependencies: `npm install`
5. Start the server: `npm start`

### 2. Start the Frontend
1. Open another terminal.
2. Go to the client folder: `cd client`
3. Install dependencies: `npm install`
4. Start the app: `npm run dev`
5. Open the link shown in the terminal (usually http://localhost:5173).

## Features
- **Login/Register**: Simple authentication.
- **Add Tasks**: Title, Description, and Due Date.
- **View Tasks**: Premium glassmorphism UI.
- **Update/Delete**: Full CRUD operations.
