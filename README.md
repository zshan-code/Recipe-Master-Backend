# 🍽️ Recipe Master by zshan 🍽️

Welcome to my Recipe Master! This project is a full-stack mobile application that allows users to explore, search, and save their favorite recipes.

## 🌟 Highlights

- 🔐 **Secure Auth**: Signup, Login, and 6-Digit Email Verification powered by Clerk.
- 🍳 **Discovery**: Browse featured recipes and filter by diverse categories.
- 🔍 **Search**: Find any recipe and view detailed cooking instructions.
- 🎥 **Video Tutorials**: Most recipes include YouTube video links.
- ❤️ **Favorites**: Save your favorite meals to your personal library.
- ⚡ **Modern Stack**: React Native + Express + PostgreSQL + Drizzle ORM.
- 🌓 **Dynamic Theme**: Sleek Day/Night mode support.

## 🛠️ Contact Me

- **Name**: zshan
- **Email**: [zshan.code@gmail.com](mailto:zshan.code@gmail.com)
- **GitHub**: [zshan-code](https://github.com/zshan-code)

---

## 🔧 Installation & Setup

### 1. Backend (`/backend`)
Configure your `.env` file with your database credentials.
```bash
PORT=5001
DATABASE_URL=your_postgres_url
NODE_ENV=development
```
Then run:
```bash
cd backend
npm install
npm run dev
```

### 2. Mobile App (`/mobile`)
Configure your `.env` file with your Clerk publishable key.
```bash
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
```
Then run:
```bash
cd mobile
npm install
npx expo start
```
Frontend Repository: https://github.com/zshan-code/Recipe-Master-Frontend.git