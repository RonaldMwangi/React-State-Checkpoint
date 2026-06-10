# 👤 React Profile App (Class-Based Component)

This project is a simple React application built using **Create React App (CRA)**. It demonstrates the use of **class-based components**, **state management**, and **lifecycle methods**.

---

## 🚀 Features

- 🧩 Class-based React component
- 📦 State management
- 👤 Displays a person's profile
- 🔁 Toggle visibility of profile
- ⏱ Timer showing time since component mounted
- 🧹 Proper cleanup using lifecycle methods

---

## 📁 Project Structure
src/
│
├── App.js
├── index.js
└── App.css


---

## 🧠 State Structure

The application uses a state object that contains:

```js
{
  Person: {
    fullName: "Ronald Mwangi",
    bio: "Passionate developer building modern web apps.",
    imgSrc: "https://via.placeholder.com/150",
    profession: "Software Developer"
  },
  shows: false,
  timeSinceMount: 0
}

⚙️ Functionality
🔘 Toggle Button
A button allows users to show or hide the profile.
Controlled using the shows boolean state.
👤 Profile Display
When shows is true, the profile is displayed:
Image
Full Name
Bio
Profession
⏱ Timer (Lifecycle Method)
The app tracks how many seconds have passed since the component mounted.
Uses:
componentDidMount()
A setInterval updates the timer every second.
Cleanup is handled in:
componentWillUnmount()
⚙️ Installation & Setup
1. Create the project
npx create-react-app profile-app
cd profile-app
2. Start the development server
npm start