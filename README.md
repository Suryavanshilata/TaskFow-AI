# TaskFlow AI 🚀

**TaskFlow AI** is a clean, lightweight full‑stack Task Board application built as part of a **Vibe Coding Assignment** for the *Python Gen AI Developer* role.

The goal of this project is to demonstrate:

* Clean, Pythonic backend design
* Simple and well‑structured REST APIs
* Smooth frontend + backend integration
* Visually clean and usable UI
* Strong engineering judgement within a 60‑minute timebox

---

## 🔧 Tech Stack

### Backend

* **Python**
* **FastAPI**
* In‑memory storage (runtime only)

### Frontend

* **React (Vite)**
* **Tailwind CSS**

### Tooling

* **Replit** – live preview
* **GitHub** – source code
* **Loom** – 2‑minute walkthrough

---

## ✨ Features

* ➕ Add new tasks
* 📋 View all tasks
* ✅ Mark tasks as completed
* 🗑 Delete tasks
* 📊 Live progress indicator
* 🌟 **Unique Touch:** Motivational message appears when all tasks are completed

---

## 📡 API Endpoints

| Method | Endpoint        | Description            |
| ------ | --------------- | ---------------------- |
| GET    | `/tasks`        | List all tasks         |
| POST   | `/tasks?title=` | Add a new task         |
| PUT    | `/tasks/{id}`   | Mark task as completed |
| DELETE | `/tasks/{id}`   | Delete a task          |

---

## 🎨 Styling (index.css)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background-color: #f3f4f6; /* light gray */
}

button {
  transition: all 0.2s ease-in-out;
}

button:hover {
  transform: scale(1.03);
}
```

---

## ▶️ Running the Project

### Backend

```bash
uvicorn main:app --reload
```

### Frontend

```bash
npm install
npm run dev
```

---

## 🎥 Demo & Submission

* 🔗 **Live Preview:** Replit URL
* 🎬 **Loom Video:** 2‑minute walkthrough of UI + code
* 🧑‍💻 **GitHub Repo:** Full source code

---

## 🧠 Design Philosophy

TaskFlow AI focuses on **clarity over complexity**. The app is intentionally minimal, prioritizing readability, clean APIs, and user experience — exactly what matters when building production‑ready systems under time constraints.

---

**Built with ❤️ using Python & React**
