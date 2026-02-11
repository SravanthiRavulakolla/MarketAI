# 🚀 Setup and Run Guide - AI Sales Pitch Feature

## ✅ Environment Variables Configured

Your environment variables have been set up in:
- `backend/.env` - MongoDB URI and Groq API key
- `frontend/.env` - API URL configuration

---

## 📋 Prerequisites

Make sure you have installed:
- Node.js (v14 or higher)
- npm or yarn

---

## 🔧 Setup Steps

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

**Required packages** (if not already installed):
```bash
npm install express mongoose axios dotenv cors jsonwebtoken bcryptjs
```

### 2. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

**Required packages** (if not already installed):
```bash
npm install react react-dom react-router-dom axios
```

---

## 🔗 Integration Steps

### Backend Integration

**In your `backend/server.js` or `backend/app.js`**, add the pitch routes:

```javascript
// Add this import at the top with other route imports
const pitchRoutes = require('./routes/pitchRoutes');

// Add this line with your other route registrations
app.use('/api/pitch', pitchRoutes);
```

**Example placement:**
```javascript
// Existing routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// ADD THIS LINE
app.use('/api/pitch', pitchRoutes);
```

### Frontend Integration

**In your `frontend/src/App.js` or router configuration**, add the pitch page route:

```javascript
// Add this import at the top
import PitchPage from './pages/pitch';

// In your Routes component, add:
<Route path="/pitch" element={<PitchPage />} />
```

**Example placement:**
```javascript
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/dashboard" element={<Dashboard />} />
  
  {/* ADD THIS LINE */}
  <Route path="/pitch" element={<PitchPage />} />
</Routes>
```

---

## ▶️ Running the Application

### Option 1: Run Both Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# or
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Option 2: Using Concurrently (if configured)

```bash
npm run dev
```

---

## 🌐 Access the Application

Once both servers are running:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Pitch Page**: http://localhost:3000/pitch

---

## 🧪 Testing the Feature

### 1. Login First
Make sure you're logged in to your application (the pitch feature requires authentication).

### 2. Navigate to Pitch Page
Go to http://localhost:3000/pitch

### 3. Fill Out the Form
Example test data:
- **Product Name**: CloudSync Pro
- **Product Description**: A cloud-based file synchronization and collaboration platform with real-time editing capabilities
- **Customer Persona**: CTO of a mid-sized software company
- **Industry**: Technology
- **Company Size**: 51-200 employees
- **Budget Range**: $50K - $100K

### 4. Generate Pitch
Click "Generate Pitch" and wait for the AI to create your sales pitch.

### 5. View Results
You should see:
- 30-second elevator pitch
- Value proposition
- Key differentiators
- Call to action
- Explanation

### 6. Check History
Your generated pitch will appear in the "Pitch History" section below.

---

## 🔍 Troubleshooting

### Issue: "Cannot find module './routes/pitchRoutes'"
**Solution**: Make sure you've added the route registration in your main server file.

### Issue: "Network Error" or "Failed to fetch"
**Solution**: 
- Check that backend is running on port 5000
- Verify `REACT_APP_API_URL` in `frontend/.env` is correct
- Check CORS is enabled in your backend

### Issue: "Unauthorized" or 401 error
**Solution**: 
- Make sure you're logged in
- Verify JWT token is being stored in localStorage
- Check auth middleware path in `backend/routes/pitchRoutes.js`

### Issue: "AI service error"
**Solution**:
- Verify `GROQ_API_KEY` is correct in `backend/.env`
- Check your Groq API quota/limits
- Ensure internet connection is stable

### Issue: MongoDB connection error
**Solution**:
- Verify `MONGO_URI` is correct in `backend/.env`
- Check MongoDB Atlas cluster is running
- Verify IP whitelist in MongoDB Atlas settings

---

## 📝 Quick Checklist

Before running, ensure:

- [ ] Backend dependencies installed (`npm install` in backend folder)
- [ ] Frontend dependencies installed (`npm install` in frontend folder)
- [ ] Environment variables set in both `.env` files
- [ ] Pitch routes added to backend server file
- [ ] Pitch page route added to frontend router
- [ ] Auth middleware exists at `backend/middleware/auth.js`
- [ ] MongoDB connection is working
- [ ] Groq API key is valid

---

## 🎯 Next Steps

1. **Add Navigation Link**: Add a link to `/pitch` in your navigation menu
2. **Test Thoroughly**: Try different input combinations
3. **Monitor API Usage**: Keep track of Groq API usage
4. **Customize Styling**: Adjust `pitch.css` to match your brand

---

## 📞 Support

If you encounter any issues:
1. Check the browser console for errors (F12)
2. Check the backend terminal for server errors
3. Verify all environment variables are set correctly
4. Ensure MongoDB and Groq API are accessible

---

## 🔒 Security Notes

> [!WARNING]
> - Never commit `.env` files to version control
> - Add `.env` to your `.gitignore` file
> - Keep your API keys secure
> - Rotate keys if they're exposed

Add to `.gitignore`:
```
.env
.env.local
.env.development
.env.production
```
