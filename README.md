# 🏥 Healthcare Patient Management System (MERN Stack)

A full-stack MERN application designed to manage healthcare patient records with **CRUD operations**, **search**, **filters**, **sorting**, and **pagination**.  
This project follows clean MVC architecture and is fully optimized for interview-level and production-level learning.

---

## 🚀 Tech Stack

### **Frontend**
- React.js
- JavaScript (ES6+)
- Fetch API / Axios
- CSS3 (Custom UI styling)
- Component-based architecture

### **Backend**
- Node.js
- Express.js
- Mongoose
- REST APIs
- MVC Pattern

### **Database**
- MongoDB (NoSQL)
- Mongoose ODM

---

## 🎯 Features

### 🩺 **Patient Management**
- Add new patients  
- Edit existing patient data  
- Delete patients  
- View all patients in a table/grid format  

### 🔍 **Search**
- Search by **MRN**, **Name**, **Email**, **Phone**, or **Problem**

### 🧪 **Filters**
- Filter by **Gender**
- Filter by **Blood Group**

### 🔃 **Sorting**
Sort patient list by:
- First Name  
- Age  
- Blood Group  
- Last Visit  
- Created Date  

### 📄 **Pagination**
- Server-side pagination for better performance  
- Custom limit and page controls  

### 🎨 **UI Highlights**
- Clean dashboard layout  
- Stylish grid table  
- Patient badges  
- Responsive form design  

---

## 📂 Project Structure
## 📁 Project Structure

```
📦 healthcare-patient-management
 ┣ 📂 server
 │ ┣ 📂 config
 │ │ ┗ db.js
 │ ┣ 📂 controllers
 │ │ ┗ patientController.js
 │ ┣ 📂 models
 │ │ ┗ Patient.js
 │ ┣ 📂 routes
 │ │ ┗ patientRoutes.js
 │ ┣ 📜 server.js
 │ ┗ 📜 .env
 ┣ 📂 client
 │ ┣ 📂 components
 │ │ ┣ PatientDashboard.jsx
 │ │ ┣ PatientTable.jsx
 │ │ ┣ PatientForm.jsx
 │ │ ┣ FiltersBar.jsx
 │ │ ┗ Pagination.jsx
 │ ┣ 📜 App.js
 │ ┣ 📜 App.css
 │ ┣ 📜 api.js
 │ ┗ 📜 package.json
 ┗ 📜 README.md
```

## 🗄️ Database Schema (Patient)

| Field | Type | Description |
|-------|--------|------------------|
| _id | ObjectId | Primary key |
| mrn | String | Medical Record Number (Unique) |
| firstName | String | Patient first name |
| lastName | String | Patient last name |
| gender | String | Male / Female / Other |
| age | Number | Patient age |
| phone | String | Contact number |
| email | String | Email address |
| bloodGroup | String | A+, B-, O+, etc. |
| patientProblem | String | Patient symptoms or condition |
| status | String | Active / Inactive |
| lastVisit | Date | Last checkup date |
| createdAt | Date | Auto-generated timestamp |
| updatedAt | Date | Auto-generated timestamp |

---

## 🔗 API Endpoints

### **GET /api/patients**
Fetch all patients with:


### **GET /api/patients/:id**
Get a single patient by ID.

### **POST /api/patients**
Create a new patient.

### **PUT /api/patients/:id**
Update an existing patient.

### **DELETE /api/patients/:id**
Delete patient by ID.

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repo


### 2️⃣ Install server dependencies
cd server
npm install

### 3️⃣ Install client dependencies
cd client
npm install

### 4️⃣ Create `.env` file in server folder
MONGO_URI=mongodb://127.0.0.1:27017/healthcare_db
PORT=5000

### 5️⃣ Start backend server

### 6️⃣ Start frontend React app


<img width="950" height="472" alt="Screenshot 2025-11-22 080248" src="https://github.com/user-attachments/assets/ad76acf5-3145-4250-b673-7e6b3e4c77f6" />

<img width="953" height="474" alt="Screenshot 2025-11-22 080058" src="https://github.com/user-attachments/assets/5982b47c-83e5-402b-a2dc-d66680afc414" />


---

## 🔥 Full Workflow (React → Express → MongoDB)

React (UI)
↓ fetch/axios
Express.js Routes (patientRoutes.js)
↓
Controller (patientController.js)
↓
Mongoose Model (Patient.js)
↓
MongoDB Database


- React updates state  
- Makes API call  
- Express receives request  
- Controller applies business logic  
- Mongoose queries MongoDB  
- JSON response sent back  
- React re-renders UI  

---

## 🎓 What I Learned

- Full MERN architecture  
- React state & lifecycle (useState, useEffect)  
- How REST APIs work  
- Express routing + middleware  
- Mongoose schemas & CRUD  
- Server-side search/filter/sort/pagination  
- Clean MVC folder structure  
- Full-stack integration techniques  
- Error handling  
- Professional documentation & UML diagrams  

---

## 📷 Database ER Diagram

<img width="959" height="497" alt="Screenshot 2025-11-22 093552" src="https://github.com/user-attachments/assets/25c2ade1-0eb1-45da-b369-510f21d67936" />

---

## 🤝 Contributing
Pull requests are welcome!

---

## ⭐ License
This project is open-source under the **UNP**.
