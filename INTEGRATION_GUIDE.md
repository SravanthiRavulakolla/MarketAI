# AI Sales Pitch Feature - Integration Guide

## 📋 Overview

This document provides integration instructions for the AI Sales Pitch feature in the MarketAI Suite application.

## ✅ Files Created

### Backend
- [Pitch.js](file:///c:/Users/ravul/OneDrive/Desktop/market_suite/backend/models/Pitch.js) - Mongoose model
- [pitchController.js](file:///c:/Users/ravul/OneDrive/Desktop/market_suite/backend/controllers/pitchController.js) - Business logic
- [pitchRoutes.js](file:///c:/Users/ravul/OneDrive/Desktop/market_suite/backend/routes/pitchRoutes.js) - API routes

### Frontend
- [pitchService.js](file:///c:/Users/ravul/OneDrive/Desktop/market_suite/frontend/services/pitchService.js) - API client
- [pitch.jsx](file:///c:/Users/ravul/OneDrive/Desktop/market_suite/frontend/pages/pitch.jsx) - React component
- [pitch.css](file:///c:/Users/ravul/OneDrive/Desktop/market_suite/frontend/pages/pitch.css) - Styling

---

## 🔧 Integration Steps

### 1. Backend Integration

Add the pitch routes to your main Express app (typically `server.js` or `app.js`):

```javascript
const pitchRoutes = require('./routes/pitchRoutes');

// Add this line with your other route registrations
app.use('/api/pitch', pitchRoutes);
```

### 2. Frontend Integration

Add the pitch page to your React Router configuration:

```javascript
import PitchPage from './pages/pitch';

// In your router configuration
<Route path="/pitch" element={<PitchPage />} />
```

### 3. Environment Variables

Ensure these environment variables are set in your `.env` file:

```env
# Groq API Configuration
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.3-70b-versatile

# MongoDB Connection
MONGO_URI=your_mongodb_connection_string

# Frontend (if using Create React App)
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Dependencies

Ensure these packages are installed:

**Backend:**
```bash
npm install axios mongoose express
```

**Frontend:**
```bash
npm install axios react
```

---

## 🔐 Authentication Requirements

> [!IMPORTANT]
> This feature assumes you have an authentication middleware at `backend/middleware/auth.js` that:
> - Validates JWT tokens
> - Attaches `req.user.id` to the request object
> - Exports as `authMiddleware`

If your auth middleware is located elsewhere or named differently, update the import in [pitchRoutes.js:7](file:///c:/Users/ravul/OneDrive/Desktop/market_suite/backend/routes/pitchRoutes.js#L7):

```javascript
const authMiddleware = require('../middleware/auth'); // Update this path
```

---

## 📡 API Endpoints

### POST `/api/pitch/generate`
Generate a new AI-powered sales pitch.

**Request Body:**
```json
{
  "productName": "string",
  "productDescription": "string",
  "customerPersona": "string",
  "industry": "string",
  "companySize": "string",
  "budgetRange": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Sales pitch generated successfully",
  "data": {
    "pitchId": "ObjectId",
    "elevatorPitch": "string",
    "valueProposition": "string",
    "differentiators": ["string"],
    "callToAction": "string",
    "explanation": "string",
    "createdAt": "Date"
  }
}
```

### GET `/api/pitch/history`
Retrieve user's pitch history.

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "ObjectId",
      "userId": "ObjectId",
      "productName": "string",
      "productDescription": "string",
      "customerPersona": "string",
      "industry": "string",
      "companySize": "string",
      "budgetRange": "string",
      "generatedPitch": "string",
      "valueProposition": "string",
      "differentiators": ["string"],
      "callToAction": "string",
      "explanation": "string",
      "createdAt": "Date"
    }
  ]
}
```

---

## 🧪 Testing

### Manual Testing with Postman/Thunder Client

1. **Generate Pitch:**
   - Method: POST
   - URL: `http://localhost:5000/api/pitch/generate`
   - Headers: `Authorization: Bearer <your_jwt_token>`
   - Body: JSON with all required fields

2. **Get History:**
   - Method: GET
   - URL: `http://localhost:5000/api/pitch/history`
   - Headers: `Authorization: Bearer <your_jwt_token>`

### Frontend Testing

1. Navigate to `/pitch` route
2. Fill out the form with sample data
3. Click "Generate Pitch"
4. Verify loading state appears
5. Verify generated pitch displays correctly
6. Check pitch history section updates

---

## 🎨 Code Quality Features

✅ **Async/await** error handling throughout  
✅ **Environment variables** for all sensitive data  
✅ **Modular architecture** with separated concerns  
✅ **Consistent API response** format  
✅ **User isolation** - users only see their own pitches  
✅ **Professional UI** with loading states and error handling  
✅ **Responsive design** for mobile and desktop  
✅ **Database indexing** for optimal query performance  

---

## 🚀 Next Steps

1. Add the route registration to your Express app
2. Add the page route to your React Router
3. Set up environment variables
4. Test the endpoints with sample data
5. Integrate with your navigation menu

---

## 📝 Notes

- The feature is completely self-contained and won't interfere with existing modules
- All database queries are scoped to the authenticated user
- The Groq API integration uses structured JSON output for reliable parsing
- Error handling is comprehensive with user-friendly messages
- The code follows industry best practices for SaaS applications
