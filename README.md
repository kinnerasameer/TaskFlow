# TaskFlow – Smart Task Management System

TaskFlow is a full-stack task management application developed using the MERN stack. It helps users organize daily activities by creating, updating, deleting, searching, filtering, and tracking tasks.

## Features

- Create and view tasks.
- Edit and delete tasks.
- Update task status: Pending, In Progress, or Completed.
- Search tasks by title.
- Filter tasks by status.
- View dynamic dashboard statistics.
- Store task data in MongoDB Atlas.
- Validate user input and handle API errors.

## Technology Stack

**Frontend:** React.js, JavaScript, HTML5, CSS3, Vite  
**Backend:** Node.js, Express.js  
**Database:** MongoDB Atlas, Mongoose  
**Tools:** Visual Studio Code, CodeZero AI IDE, Git, GitHub, PowerShell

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
│   └── .env
├── taskflow-dashboard.png
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/kinnerasameer/TaskFlow.git
cd TaskFlow
```

### 2. Start the backend

```bash
cd server
npm install
```

Create a `server/.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Validation and Error Handling

- Validates task titles and categories.
- Restricts priorities to Low, Medium, and High.
- Restricts statuses to Pending, In Progress, and Completed.
- Allows updates only to approved task fields.
- Handles invalid task IDs and missing tasks.
- Returns appropriate HTTP error responses.

## Testing

Manual API testing was performed using PowerShell.

Verified operations include:
- Retrieving tasks.
- Creating, updating, and deleting tasks.
- Testing invalid titles, priorities, and statuses.
- Testing invalid and nonexistent task IDs.
- Checking task persistence in MongoDB.

These are manual tests; an automated test suite has not yet been implemented.

## AI-Assisted Development – CodeZero

CodeZero AI IDE was used as a development assistant.

1. **Backend Code Review:** Reviewed backend structure, API handling, validation, and potential issues.
2. **Backend Validation Improvements:** Used CodeZero to plan and implement input validation, partial updates, approved-field filtering, and error handling.

The generated changes were independently reviewed and manually tested.

## Future Improvements

- User authentication and authorization.
- Automated backend tests.
- Task reminders and notifications.
- Additional dashboard analytics.
- Cloud deployment.

## Developer

**Kinnera Sameer**  
B.Tech – Information Technology  
Guru Nanak Institute of Technology, Hyderabad  
GitHub: https://github.com/kinnerasameer

Developed as part of a Software Developer Intern technical assessment.


## Application Screenshot
![TaskFlow Dashboard](./taskflow-dashboard.png)