Personal Expense Tracker

A React Native mobile application built with Expo (TypeScript) and SQLite (expo-sqlite) for local relational data storage. This application allows users to manage their daily expenses, track total spending by category, search transactions, and persist data locally on the device using SQLite queries.

Developed for Mobile Application Development - Practical Tutorial 08 (Department of Statistics & Computer Science, University of Kelaniya).

🚀 Features

Local Relational Database: Uses SQLite to handle table creation, parameterized SQL queries, and aggregation.

Full CRUD Operations:

Create: Add new expenses with title, amount, category, and automatic current date handling.

Read: Display all recorded expenses (newest first).

Update: Select any expense card from the list to edit its details and update the record in SQLite.

Delete: Remove individual expense records from the database.

Real-time SQL Aggregation:

Dynamic total expenditure computation (SUM) based on the active category filter and title search query.

Filtering & Search:

Filter expenses by categories (All, Food, Transport, Bills, Other).

Live search bar to filter expenses by title using parameterized SQL LIKE queries.

Input Validation & Safety:

Prevents empty titles or invalid non-positive amounts.

Uses parameterized queries (?) to protect against SQL injections and syntax errors.

📁 Project Structure

PersonalExpenceTracker/
├── assets/
├── Output_Screens/             # Screenshots of application execution
│   ├── screen_01.png
│   ├── add_expense.png
│   ├── filter_category.png
│   └── edit_expense.png
├── src/
│   ├── app/
│   │   ├── _layout.tsx         # Wraps application with SQLiteProvider & initializes DB
│   │   └── index.tsx           # Main UI, Form, Filters & Expense List
│   └── db/
│       └── database.ts         # SQLite schema initialization & database helper queries
├── app.json
├── package.json
├── tsconfig.json
└── README.md


🛠️ Setup and Installation

Prerequisites

Make sure you have Node.js and Expo CLI installed on your machine.

Clone the repository:

git clone https://github.com/<your-username>/PersonalExpenceTracker.git
cd PersonalExpenceTracker


Install dependencies:

npm install


Install required Expo packages:

npx expo install expo-sqlite


Run the Application:

npx expo start


Press a to open in Android Emulator / device via Expo Go.

Press i to open in iOS Simulator.