# TaskFlow – Smart Task Management System

TaskFlow is a full-stack task management application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It helps users organize and manage their daily activities through an interactive dashboard.

Users can create, view, update, delete, search, filter, and track tasks based on their status and priority.

## Features

- Create and view tasks.
- Edit and delete existing tasks.
- Update task status: Pending, In Progress, or Completed.
- Search tasks by title.
- Filter tasks by status.
- Set task priorities: Low, Medium, and High.
- Organize tasks using categories and due dates.
- View dynamic dashboard statistics.
- Store task data in MongoDB Atlas.
- Validate user input and handle API errors.
- Maintain task data through backend database integration.

## Technology Stack

**Frontend:**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend:**
- Node.js
- Express.js

**Database:**
- MongoDB Atlas
- Mongoose

**Development Tools:**
- Visual Studio Code
- CodeZero AI IDE
- Git and GitHub
- PowerShell

## Project Architecture

```text
TaskFlow/
├── client/
│   └── React frontend
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── taskController.js
│   │   ├── middleware/
│   │   │   └── errorMiddleware.js
│   │   ├── models/
│   │   │   └── Task.js
│   │   ├── routes/
│   │   │   └── taskRoutes.js
│   │   └── server.js
│   ├── .env
│   └── package.json
├── taskflow-dashboard.png
└── README.md
```

## Application Workflow

The application follows a client-server architecture.

1. The user interacts with the React frontend.
2. React sends HTTP requests to the Express.js backend.
3. Express routes direct requests to the appropriate controller.
4. Controllers process requests and interact with MongoDB through Mongoose.
5. MongoDB stores and retrieves task information.
6. The backend sends API responses to the frontend.
7. React updates the dashboard with the latest task information.

**Application Flow:**

```text
User
  |
  v
React Frontend
  |
  v
Express.js REST API
  |
  v
Task Controller
  |
  v
Mongoose Model
  |
  v
MongoDB Atlas
  |
  v
API Response
  |
  v
Updated React Dashboard
```

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/kinnerasameer/TaskFlow.git
cd TaskFlow
```

### 2. Backend Setup

Open a terminal and navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

Start the backend server:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 3. Frontend Setup

Open a second terminal and navigate to the client directory:

```bash
cd client
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

Open the frontend URL in your browser to access the TaskFlow dashboard.

**Note:** Keep both backend and frontend terminals running while using the application. The frontend port may vary depending on Vite configuration.

## API Documentation

The backend provides RESTful API endpoints to manage tasks.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Sample API Request

**Create a Task – POST /api/tasks**

```json
{
  "title": "Complete MERN Project",
  "category": "Development",
  "priority": "High",
  "status": "Pending",
  "date": "2026-12-20"
}
```

The API processes the request, validates the task information, and stores valid task data in MongoDB.

### Sample API Response

The following is an illustrative example. The actual response depends on the backend implementation.

```json
{
  "title": "Complete MERN Project",
  "category": "Development",
  "priority": "High",
  "status": "Pending"
}
```

## Validation and Error Handling

The backend includes input validation and error-handling mechanisms to improve application reliability.

- Validates required task titles and categories.
- Restricts priorities to Low, Medium, and High.
- Restricts statuses to Pending, In Progress, and Completed.
- Allows updates only to approved task fields.
- Handles invalid MongoDB task IDs.
- Handles requests for nonexistent tasks.
- Returns appropriate HTTP error responses.
- Uses centralized error-handling middleware.

## Testing and Verification

Manual API testing was performed using Windows PowerShell.

The following operations were verified:

- Retrieving all tasks using GET.
- Creating tasks using POST.
- Updating tasks using PUT.
- Deleting tasks using DELETE.
- Testing invalid task titles.
- Testing invalid priorities and statuses.
- Testing invalid and nonexistent task IDs.
- Checking task persistence in MongoDB Atlas.

**Testing Approach:** Manual testing.

An automated test suite has not yet been implemented.

## Challenges and Solutions

During development, the following areas were addressed:

**1. Database Connectivity**

Configured MongoDB Atlas connectivity using environment variables to keep database credentials separate from application code.

**2. Input Validation**

Implemented backend validation to prevent invalid task information from being stored.

**3. API Error Handling**

Used centralized error-handling middleware to manage API errors and return appropriate responses.

**4. Partial Updates**

Implemented update functionality that allows approved task fields to be modified without requiring the entire task object.

**5. Frontend and Backend Integration**

Connected the React frontend with the Express.js REST API to manage task data dynamically.

## AI-Assisted Development – CodeZero

CodeZero AI IDE was used as a development assistant during the project.

The following activities were performed:

1. **Backend Code Review:** Reviewed backend structure, API handling, validation, and potential issues.
2. **Backend Validation Improvements:** Used CodeZero to plan and implement input validation, partial updates, approved-field filtering, and error handling.
3. **Code Review and Verification:** Independently reviewed the generated changes and manually tested the relevant API operations.

AI assistance was used as a development support tool, while implementation review and testing were performed independently.

## Learning Outcomes

Through this project, I gained practical experience in:

- Developing full-stack applications using the MERN stack.
- Building interactive user interfaces using React.js.
- Developing RESTful APIs using Node.js and Express.js.
- Managing MongoDB databases using Mongoose.
- Implementing Create, Read, Update, and Delete (CRUD) operations.
- Understanding client-server communication.
- Implementing input validation and error handling.
- Testing backend APIs using PowerShell.
- Using Git and GitHub for version control.
- Working with an AI-assisted development environment.

## Future Improvements

- User authentication and authorization.
- Automated backend testing.
- Task reminders and notifications.
- Advanced dashboard analytics.
- Improved mobile responsiveness.
- Cloud deployment.

## Developer

**Kinnera Sameer**

B.Tech – Information Technology  
Guru Nanak Institute of Technology, Hyderabad

GitHub: [https://github.com/kinnerasameer](https://github.com/kinnerasameer)

Developed as part of a Software Developer Intern technical assessment.

## Application Screenshot

![TaskFlow Dashboard](./taskflow-dashboard.png)
