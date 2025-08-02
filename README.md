# 📦 ToDo App – Frontend

This is the frontend for the Fully Functional ToDo App built using **React** and **React-Bootstrap**.

## 🔍 Overview

This responsive web app lets users manage tasks with features like authentication, task creation/editing, and pagination. It interacts with a secure backend API to store and retrieve data.

## ✨ Features

- User-friendly UI with responsive design
- Create, edit, and delete tasks
- Paginated task list (4 items per page)
- CSV task import (client-side)
- JWT-based session handling via localStorage

## 🛠️ Technologies Used

- React.js
- React-Bootstrap
- Axios
- React Router

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YesuBalla/ToDoApp-Frontend-MERN.git
   cd ToDoApp-Frontend-MERN
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root and set the backend URL:
   ```env
   REACT_APP_BACKEND_URL=http://localhost:4501
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Visit `http://localhost:3000` to use the app.

## 📡 Consumed API Endpoints

- `POST /user/signup`
- `POST /user/signin`
- `POST /todo/create`
- `GET /todo/read`
- `PUT /todo/update`
- `DELETE /todo/delete`
