# Full-Stack Todo Application

**Spring Boot + React (Vite)**

##  Overview

This is a full-stack Todo application built with:

* **Spring Boot (Backend)**
* **React + Vite (Frontend)**
* **H2 In-Memory Database**

The application allows users to:

* Create todos
* View all todos
* Filter by Completed / Pending
* Update todos (inline edit)
* Mark as complete/incomplete
* Delete todos

This project follows clean architecture with proper REST APIs and functional React components using hooks.

---

##  Tech Stack

### Backend

* Java 21
* Spring Boot
* Spring Data JPA
* Maven
* H2 Database

### Frontend

* React (Vite)
* Axios
* Functional Components + Hooks
* Basic Clean UI (CSS)

---

##  Project Structure

```
TO_DO_APP
│
├── backend/
│   └── todo/
│       ├── src/main/java/com/example/todo
│       │   ├── controller/
│       │   ├── service/
│       │   ├── repository/
│       │   └── model/
│       ├── src/main/resources/
│       │   └── application.properties
│       ├── pom.xml
│       ├── mvnw
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── App.css
│   ├── package.json
│   └── vite.config.js
│
├── Project_Screenshots/
└── README.md
```

---

##  Backend Setup

1. Navigate to backend folder:

```
cd backend/todo
```

2. Run the application:

```
./mvnw spring-boot:run
```

or (Windows)

```
mvnw.cmd spring-boot:run
```

3. Backend runs at:

```
http://localhost:8080
```

4. H2 Console:

```
http://localhost:8080/h2-console
```

Credentials:

* JDBC URL: `jdbc:h2:mem:todo-db`
* Username: `sa`
* Password: (empty)

---

##  Frontend Setup

1. Navigate to frontend folder:

```
cd frontend
```

2. Install dependencies:

```
npm install
```

3. Start the app:

```
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

or

```
http://localhost:5174
```

---

##  API Endpoints

| Method | Endpoint                   | Description         |
| ------ | -------------------------- | ------------------- |
| POST   | /api/todos                 | Create todo         |
| GET    | /api/todos                 | Get all todos       |
| GET    | /api/todos?completed=true  | Get completed todos |
| GET    | /api/todos?completed=false | Get pending todos   |
| PUT    | /api/todos/{id}            | Update todo         |
| DELETE | /api/todos/{id}            | Delete todo         |

---

##  Features Implemented

### Backend

* RESTful API structure
* Clean layered architecture (Controller → Service → Repository)
* H2 in-memory database
* Field validation (`@NotBlank`)
* Optional filtering by completed status
* CORS enabled for frontend

### Frontend

* Functional components with hooks
* Axios API integration
* Add / Edit / Delete todos
* Mark complete/incomplete
* Filter (All / Completed / Pending)
* Loading and empty states
* Clean responsive UI
* Active filter highlighting

---

##  Screenshots

Located in:

```
Project_Screenshots/
```

##   Test Cases

The following screenshots demonstrate all major functionalities of the application:

1. **Todo Application Home**
   `1_Todo_App.png`
   Displays the main UI with add form and filter options.

2. **Add Todo**
   `2_Add_Todo.png`
   Creating a new todo with title and description.

3. **Update Todo**
   `3_Update_Todo.png`
   Editing an existing todo.

4. **Display Todo List**
   `4_Display_Todo_List.png`
   Shows multiple todos loaded from backend.

5. **Mark Todo as Completed**
   `5_Mark_Completed.png`
   Toggles a todo status to completed.

6. **Filter Completed Todos**
   `6_Filter_Completed.png`
   Displays only completed tasks.

7. **Filter Pending Todos**
   `7_Filter_Pending.png`
   Displays only pending tasks.

8. **Delete Confirmation Prompt**
   `8_Deletion_Prompt.png`
   Shows confirmation dialog before deletion.

9. **Delete Todo**
   `9_Delete_Todo.jpeg`
   Removing a specific todo.

10. **Empty State (All Deleted)**
    `10_Delete_All_Todo.png`
    Shows UI when no todos are available.

11. **H2 Database View**
    `H2_Database.png`
    Displays stored todos in the H2 in-memory database.

---

##  Sample Test Scenarios

* Add multiple todos
* Mark one as completed
* Filter by Completed
* Filter by Pending
* Edit a todo
* Delete a todo

---

##  How to Run (Quick Start)

**Step 1:** Start Backend
**Step 2:** Start Frontend
**Step 3:** Open browser at `http://localhost:5173`

---

##  Notes

* Maven Wrapper is included (no global Maven required)
* Database resets on server restart (H2 in-memory)
* Designed as a screening-level full-stack project

---

##  Author

**Aare Keerthi**

