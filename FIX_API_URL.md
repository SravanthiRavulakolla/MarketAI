# 🔧 QUICK FIX - API URL Issue

## ❌ Problem
The frontend is trying to call `http://localhost:3000/api/pitch/generate` instead of `http://localhost:5000/api/pitch/generate`

This causes a **400 Bad Request** error.

## ✅ Solution

**You MUST restart the frontend server** to pick up the `.env` file configuration.

### Steps:

1. **Go to the frontend terminal** (the one running `npm start` for frontend)

2. **Press `Ctrl+C`** to stop the server

3. **Run `npm start` again**:
   ```bash
   npm start
   ```

4. **Wait for it to open** the browser automatically

5. **Go to** http://localhost:3000/pitch

6. **Fill the form and test** - it should work now!

---

## 🔍 Why This Happens

React only reads `.env` files when the dev server **starts**. If you add or change environment variables, you must restart the server.

The `.env` file is correctly configured with:
```
REACT_APP_API_URL=http://localhost:5000/api
```

But React hasn't loaded it yet because the server was already running when we created the file.

---

## ✅ After Restart

The API calls will go to the correct backend URL:
- ✅ `http://localhost:5000/api/pitch/generate`
- ✅ `http://localhost:5000/api/pitch/history`

And your pitch generation will work perfectly!
