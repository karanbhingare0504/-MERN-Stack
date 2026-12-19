# TaskFlow – MERN Stack Task Management System

## 1. Project Description

TaskFlow is a Task Management System developed using the MERN Stack. It helps users create, view, update, delete and manage their daily tasks efficiently.

## 2. Features

- Create new tasks.
- View all tasks.
- Edit existing tasks.
- Delete tasks.
- Manage task status.
- Filter tasks by status (All, Pending, In Progress, Completed).
- Store task data in MongoDB.

## 3. Technologies Used

- React.js – Frontend
- Node.js – Backend
- Express.js – REST API
- MongoDB – Database
- JavaScript – Programming Language
- CSS – Styling

## 4. Application Architecture

The application follows a client-server architecture.

- Frontend: React.js
- Backend: Node.js and Express.js
- Database: MongoDB

The frontend communicates with the backend through REST APIs. The backend handles requests and stores or retrieves task data from MongoDB.

## 5. Setup and Installation

Clone the repository:

```bash
git clone https://github.com/karanbhingare0504/-MERN-Stack.git
```

Open the project folder:

```bash
cd -MERN-Stack
```

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

Configure the MongoDB connection using the required environment variables before starting the backend.

## 6. How to Run the Application

Start the backend in the first terminal:

```bash
cd backend
npm run dev
```

Start the frontend in a second terminal:

```bash
cd frontend
npm run dev
```

Open the frontend URL displayed in the terminal (usually http://localhost:5173).

## 7. Testing and Verification

The application was tested locally.

- Verified that the backend server starts successfully.
- Verified MongoDB connection.
- Tested creating new tasks.
- Tested editing existing tasks.
- Tested deleting tasks.
- Tested task status filters.
- Verified that task data is stored and updated in MongoDB.
- Tested the GET tasks API endpoint.

## 8. Screenshots and Demo

Application screenshots are available in the `screenshots` folder.

## 9. AI Development Experience – Code0

I used Code0 (CodeZero) AI extension to understand the project codebase and assist during development.

### Code0 Activities

1. Explored the TaskFlow repository and understood its folder structure.
2. Used Code0 to understand frontend components.
3. Explored backend APIs and their functionality.
4. Understood MongoDB database integration.
5. Used Code0 to understand errors, debugging and code improvements.

### Learning Experience

Code0 helped me understand the project structure, frontend, backend, database integration and debugging. I reviewed and tested the application to understand how it works.

## 10. GitHub Repository

https://github.com/karanbhingare0504/-MERN-Stack

## 11. Developer

Developed as part of the Software Developer Intern technical assignment.

## 12. Known Limitations

- The application currently does not include user authentication.
- The application requires an active MongoDB connection.
- The application is not deployed online.
- The application currently does not include user authentication.
- The application requires an active MongoDB connection to store and manage tasks.
- The application is designed for basic task management and does not include advanced reporting features.
- The application is not yet deployed online.

