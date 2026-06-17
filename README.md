# MergerWare Task Manager

A task management application built using Meteor.js and Blaze as part of the MergerWare Technical Assessment.

The application allows users to create, manage, categorize, and reorder tasks through a simple and user friendly interface.


 Features

### Task Management
- Add new tasks
- Delete tasks
- Mark tasks as completed
- Real-time task updates

### Task Categories
Tasks can be categorized into:
- Work
- Personal
- Urgent

Category badges are color-coded for better visibility and organization.

### Drag-and-Drop Reordering
- Reorder tasks using a drag handle
- Smooth drag-and-drop interaction implemented using SortableJS

### Task Statistics
- Displays total number of tasks
- Automatically updates when tasks are added or removed

### User Interface
- Modern dark theme
- Clean and responsive layout
- Interactive task cards and controls


## Technologies Used

- Meteor.js
- Blaze
- JavaScript (ES6)
- HTML5
- CSS3
- SortableJS
- Mongo Collection (Client-side)


## Project Structure

mergerware-todo/
│
├── client/
│   ├── main.html
│   ├── main.js
│   └── main.css
│
├── server/
│   └── main.js
│
├── tests/
│
├── package.json
├── package-lock.json
└── README.md



## Installation and Setup

### Clone the Repository

bash
git clone <repository-url>
cd mergerware-todo


### Install Dependencies

bash
meteor npm install


### Run the Application

bash
meteor


Open the application in your browser:

text
http://localhost:3000


## Assignment Requirements Covered

| Requirement | Status |
|------------|---------|
| Meteor.js Framework | Completed |
| Blaze Templates | Completed |
| Basic To-Do Application | Completed |
| Task Categories | Completed |
| Drag-and-Drop Reordering | Completed |
| Modern User Interface | Completed |

---

## Future Enhancements

- MongoDB persistence
- User authentication
- Task due dates
- Search and filtering
- Mobile responsiveness
- Task priority levels

---

## Author

Pydela Venkata Deekshitha Reddy

Integrated M.Tech Software Engineering  
Vellore Institute of Technology (VIT), Vellore

## License

This project was developed for the MergerWare Technical Assessment and is intended for educational and evaluation purposes.