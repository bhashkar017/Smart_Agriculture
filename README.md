# 🌾 MERN240 - Village Management System

> Full-stack MERN app for village administration & agricultural planning

---

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) OR use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud database)
- **Git** (optional) - For cloning the repository

---

## 🚀 Installation & Setup

### Step 1: Install MongoDB

**Option A - Local MongoDB:**
1. Download and install MongoDB Community Server
2. Start MongoDB service (it will run on `mongodb://localhost:27017`)

**Option B - MongoDB Atlas (Cloud):**
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and get your connection string
3. Use that string in `.env` file (Step 3)

### Step 2: Install Dependencies

```bash
# Install Backend Dependencies
cd server
npm install

# Install Frontend Dependencies
cd ../client
npm install
```

### Step 3: Configure Environment Variables

Create a file named `.env` inside the `server/` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern240_fertilizer_mis
JWT_SECRET=your_secret_key_here_12345
GROQ_API_KEY=your_groq_api_key_here
```

> **Note:** If using MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string

### Step 4: Seed the Database

```bash
cd server
node seeder.js              # Creates 1 Officer + 1 Farmer
node seedManyFarmers.js     # Creates 5 Additional Farmers
```

### Step 5: Run the Application

Open **two separate terminals**:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
✅ Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
✅ Frontend runs on `http://localhost:5174`

### Step 6: Access the Application

Open your browser and go to: **http://localhost:5174**

---

## 🔐 Login Credentials

### 👔 Officer Account
| Email | Password |
|-------|----------|
| officer@gov.in | officer123 |

### 🧑‍🌾 Farmer Accounts (6 Total)
| Name | Email | Password |
|------|-------|----------|
| Ramesh Farmer | farmer@kisan.com | farmer123 |
| Suresh Kumar | farmer1@kisan.com | password123 |
| Anita Devi | farmer2@kisan.com | password123 |
| Rahul Singh | farmer3@kisan.com | password123 |
| Priya Yadav | farmer4@kisan.com | password123 |
| Vikram Patel | farmer5@kisan.com | password123 |

---

## ✨ Features

**🌱 For Farmers:**  
Dashboard • Land Records • Housing Applications • Fertilizer Plans • Village Map

**🏛️ For Officers:**  
Farmer Management • Land Oversight • Approve Applications • Create Plans • Admin Map

**🤖 Kisan Sahayak Chatbot:**
- **AI Assistant**: Powered by Groq API (Llama-3 model).
- **Floating UI**: Always accessible via the chat bubble icon.
- **Context Aware**: Specialized in agricultural queries (crops, schemes, etc.).
- **Secure**: Uses server-side API calls to protect keys.

---


## 🛠️ Tech Stack

**Frontend:** React • Vite • React Router • Axios • Leaflet • Framer Motion  
**Backend:** Node.js • Express • MongoDB • Mongoose • JWT • bcryptjs

---

## 📁 Project Structure

```
MERN240/
├── client/
│   ├── src/
│   │   ├── pages/       # Dashboard, Login, FarmerRecords, etc.
│   │   ├── components/  # Reusable components
│   │   └── layout/      # App layout
│   └── package.json
├── server/
│   ├── models/          # User, Land, Application, Plan
│   ├── routes/          # auth, land, housing, plans
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Entry point
│   └── package.json
└── README.md
```

---

## 📡 Main API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register new user |
| POST | /api/auth/login | User login |
| GET | /api/lands | Get land records |
| POST | /api/housing/apply | Submit housing application |
| GET | /api/plans | Get fertilizer plans |

---

## 🎯 How to Test

1. **Start both servers** (backend on port 5000, frontend on port 5174)
2. **Login as Farmer** → Test dashboard, housing application, land map
3. **Login as Officer** → Manage farmers, approve applications, create plans
4. **Verify CRUD operations** work for all features

---

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Make sure MongoDB is running locally OR
- Check your MongoDB Atlas connection string in `.env`

**Port Already in Use:**
- Backend: Change `PORT` in `.env` file
- Frontend: Vite will automatically use next available port

**Dependencies Error:**
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

---

## 🚀 Deployment

**Database:** MongoDB Atlas (free tier)  
**Backend:** Render / Railway / Heroku  
**Frontend:** Vercel / Netlify

---

## 📄 License

ISC - Educational MERN Stack Project

---

**Made with ❤️ using MongoDB • Express • React • Node.js**
