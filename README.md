
# Task Management System

## Project Description
The Task Management System is a backend application developed using Node.js, Express.js, and MongoDB. It helps users create, manage, update, delete, search, filter, and organize tasks.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Features
- Create new tasks
- View all tasks
- View a single task by ID
- Update existing tasks
- Delete tasks
- Filter tasks by status
- Filter tasks by priority
- Search tasks by title
- Sort tasks by creation date and due date
- View task statistics
- Input validation and error handling

## Task Fields
- Title (Required)
- Description
- Status (Pending, In Progress, Completed)
- Priority (Low, Medium, High)
- Due Date
- Created At
- Updated At

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/tasks/stats | Get task statistics |

## Installation

1. Clone the repository.
2. Install dependencies:

npm install

3. Create a .env file.
4. Add the following configuration:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager

5. Start the development server:

npm run dev

## Server URL

http://localhost:5000

## API Testing
All API endpoints can be tested using Postman.

## Author
Task Management System Project
