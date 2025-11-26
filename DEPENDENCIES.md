# Doctor App - Dependencies Check

## ✅ Required Dependencies

### Backend (`backend/package.json`)
Ensure these packages are installed:

```json
{
  "dependencies": {
    "express": "^4.18.0",
    "mongoose": "^6.0.0 or higher",
    "cors": "^2.8.5",
    "dotenv": "^16.0.0 or higher",
    "bcrypt": "^5.0.0",
    "jsonwebtoken": "^9.0.0"
  },
  "devDependencies": {
    "nodemon": "^2.0.0"
  }
}
```

**Install backend dependencies:**
```bash
cd backend
npm install express mongoose cors dotenv bcrypt jsonwebtoken
npm install --save-dev nodemon
```

### Frontend (`frontend/package.json`)
Ensure these packages are installed:

```json
{
  "dependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  },
  "devDependencies": {
    "vite": "^4.0.0 or higher",
    "@vitejs/plugin-react": "^3.0.0",
    "tailwindcss": "^3.0.0",
    "autoprefixer": "^10.0.0",
    "postcss": "^8.0.0"
  }
}
```

**Install frontend dependencies:**
```bash
cd frontend
npm install
```

## 🔍 Verification

### Backend Verification
```bash
cd backend
npm start
# Expected: "Server running on port 5000"
# Expected: "MongoDB connected"
```

### Frontend Verification
```bash
cd frontend
npm run dev
# Expected: "Local: http://localhost:5173/"
```

## 📦 What Each Package Does

### Backend
| Package | Purpose |
|---------|---------|
| express | Web server framework |
| mongoose | MongoDB ODM |
| cors | Cross-origin requests |
| dotenv | Environment variables |
| bcrypt | Password hashing |
| jsonwebtoken | JWT authentication |
| nodemon | Auto-reload on changes |

### Frontend
| Package | Purpose |
|---------|---------|
| react | UI library |
| react-dom | React DOM rendering |
| vite | Build tool & dev server |
| tailwindcss | CSS framework |
| postcss | CSS processing |

## ✨ Version Notes

- **Node.js**: v14 or higher recommended
- **npm**: v6 or higher
- **MongoDB**: 4.0 or higher

## 🐛 If Something is Missing

### Backend npm install fails
```bash
# Clear cache and try again
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Frontend npm install fails
```bash
# Clear npm cache
npm cache clean --force
# Reinstall
npm install
```

### Tailwind CSS not working
```bash
cd frontend
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## ✅ Post-Installation Checklist

- [ ] Backend packages installed (`npm list` shows all)
- [ ] Frontend packages installed
- [ ] `.env` file created in backend with MONGO_URI
- [ ] MongoDB running
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] No CORS errors in browser console
- [ ] API endpoints respond to requests

## 🎯 Ready to Go?

Once all checks pass, you're ready to:
1. Create doctors using the form
2. Make appointments
3. Test all CRUD operations
4. Proceed with development or deployment

All dependencies are production-ready!
