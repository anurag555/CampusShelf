
<p align="center">
  <h1 align="center">📚 CampusShelf</h1>
  <p align="center">
    <b>A Full-Stack Campus Marketplace for University Students</b><br>
    Buy • Sell • Share Books, Notes & Question Papers with Real-Time Chat
  </p>
</p>



---

## 📖 Overview

CampusShelf is a full-stack marketplace built for university students to exchange academic resources securely within the campus community.

Students can:

- 📚 Sell used books
- 📝 Share notes
- 📄 Upload previous year papers
- 🎁 Give away study material
- 💬 Chat in real time
- 🔍 Search resources
- 📖 Lookup books using ISBN
- 💰 Get smart used-price suggestions

The project is built using **React, Node.js, Express, MongoDB and Socket.io**.

---

# 📸 Screenshots

# Screenshots

## Home Page

![Home Page](screenshots/homepage.png)

---

## Marketplace

![Marketplace](screenshots/marketplace.png)

---

## Listing Details

![Listing Details](screenshots/listingpage.png)

---

## Chat Window

![Chat Window](screenshots/chatwindow.png)

---

## Mobile View

![Mobile View](screenshots/homepagephone.jpeg)

---
# ✨ Features

## Authentication

- JWT Authentication
- HttpOnly Cookies
- Secure Password Hashing (bcrypt)
- University Email Restriction
- Protected Routes

## Marketplace

- Book Listings
- Notes Sharing
- Question Papers
- Giveaways
- Item Status
- Image Uploads
  

## Search

- MongoDB Text Search
- Filters

## Smart Features

- Google Books API
- ISBN Auto Fill
- Recommendations

## Chat

- Socket.io
- Conversation History

---

# 🏗️ Architecture

```text
React (Vite)
      │
Axios + Socket.io
      │
Express API
      │
 ├── Authentication
 ├── Marketplace
 ├── Search
 ├── Uploads
 ├── Recommendations
 └── Chat
      │
MongoDB
```

---

# 🛠 Tech Stack

| Category | Technology |
|-----------|------------|
| Frontend | React 19, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT + HttpOnly Cookies |
| State Management | Redux Toolkit |
| Realtime | Socket.io |
| File Storage | Cloudinary |
| API | Google Books API |

---

# 📂 Folder Structure

```text
CampusShelf
│
├── backend
│   ├── config
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── store
│   │   └── utils
│   └── vite.config.js
│
└── README.md
```

---

# 🔐 Authentication Flow

```text
Login/Register
      │
      ▼
Server validates request
      │
      ▼
JWT Created
      │
      ▼
Stored in HttpOnly Cookie
      │
      ▼
Protected APIs
```

---

# 💬 Real-Time Chat

- Socket.io Rooms
- Typing Events
- Persistent Conversation History

---

# 🔍 Search Engine

Uses MongoDB Full Text Search on:

- Title
- Author
- Description
- Course Code
---

# 📖 ISBN Lookup

Google Books API is used to

- Auto-fill book details
- Fetch author
- Cover image
- Description
- Original price (when available)

---

# 📦 Installation

```bash
git clone https://github.com/<your-username>/CampusShelf.git

cd CampusShelf

npm install

cd backend
npm install

cd ../frontend
npm install
```

---

# ▶️ Run

Build the frontend and start the Express server.

### Build the Application

```bash
cd backend
npm run build
```

### Start the Server

```bash
npm run start
```

The application will be available at:

```text
http://localhost:5000
```

The Express server serves both the backend API and the built React application.
---

# 🚀 Deployment

Supports deployment on:

- Render

---

---

# 👨‍💻 Author

**Anurag Kumar**

MCA Student • Department of Computer Science • University of Delhi

---


