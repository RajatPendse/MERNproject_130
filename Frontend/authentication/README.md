# Basic Auth Application

A simple authentication project I built using the MERN stack (MongoDB, Express, React, Node.js). It handles basic user sign-up and sign-in.

## Features
* User registration (First Name, Last Name, Email, Password)
* User login using email and password
* A simple dashboard page visible after a successful login
* All user data is stored locally in MongoDB
* Passwords are encrypted using bcrypt before being saved

## Tech Stack Used
* **Frontend:** React.js, React Router, Axios, CSS3
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose

## How to Run the Project

### 1. Database
Make sure you have MongoDB installed and running locally on your machine. The app connects to `mongodb://127.0.0.1:27017/mern-auth-project` by default.

### 2. Start the Backend
1. Open a terminal and navigate into the `Backend` folder.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Run the server:
   ```bash
   node server.js
   ```
   The backend should now be listening on port 5000.

### 3. Start the Frontend
1. Open a new terminal and navigate into the `Frontend/authentication` folder.
2. Install the React packages:
   ```bash
   npm install
   ```
3. Start up the React app:
   ```bash
   npm start
   ```
   This will open the login page in your browser at http://localhost:3000.
