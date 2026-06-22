# 🎨 QueueLess AI - Frontend

Modern, glassmorphic UI for Smart Queue Management with real-time updates and AI features.

## 🛠️ Tech Stack

- **React 18** + Vite
- **TailwindCSS** for styling
- **Firebase Auth** (Google Sign-In only)
- **Socket.IO Client** for real-time updates
- **Axios** for API calls
- **React Router** for navigation
- **React Toastify** for notifications
- **Framer Motion** for animations
- **OneSignal** for push notifications

## 📦 Installation

```bash
npm install
```

## ⚙️ Configuration

1. Copy `.env.example` to `.env`
2. Fill in all environment variables:
   - Backend API URL
   - Firebase Web Config (all VITE_FIREBASE_* variables)
   - OneSignal App ID

## 🚀 Running Locally

```bash
# Development mode with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🗂️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── NotificationBell.jsx
│   ├── NotificationPopup.jsx
│   ├── NotificationSettings.jsx
│   └── AIChatWidget.jsx
├── pages/              # Route pages
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── BookAppointment.jsx
│   ├── MyAppointments.jsx
│   ├── TrackQueue.jsx
│   └── admin/          # Admin pages
│       ├── AdminLogin.jsx
│       ├── AdminRegister.jsx
│       ├── AdminDashboard.jsx
│       ├── QueueManagement.jsx
│       ├── AIInsights.jsx
│       ├── Hospitals.jsx
│       ├── Banks.jsx
│       └── Salons.jsx
├── context/            # React Context
│   └── AuthContext.jsx
├── services/           # API services
│   ├── api.js
│   ├── adminService.js
│   ├── appointmentService.js
│   └── notificationService.js
├── hooks/              # Custom hooks
│   └── useNotifications.jsx
├── socket/             # Socket.IO client
│   └── socketClient.js
├── firebase/           # Firebase config
│   └── config.js
├── routes/             # Route protection
│   └── ProtectedRoute.jsx
├── App.jsx
└── main.jsx
```

## 🔐 Authentication

The app uses **hybrid JWT + Firebase authentication**:

### For Users:
- **Email/Password Login**: Backend JWT authentication
- **Google Sign-In**: Firebase OAuth → Backend JWT

### For Admins:
- **Email/Password Login**: Backend JWT + role check
- **Admin Registration**: Requires admin code (default: ADMIN2024)

## 🎨 Features

### User Features:
- Register/Login with email or Google
- Book appointments (Hospital/Bank/Salon)
- Track queue position in real-time
- Receive notifications (Website/Email/Push)
- AI chat assistant
- View appointment history

### Admin Features:
- Full dashboard with analytics
- Queue management (call next, complete, mark no-show)
- AI insights and predictions
- Manage Hospitals/Banks/Salons (CRUD)
- Real-time queue monitoring

## 🔔 Notification System

Three notification channels:
1. **Website** - Toast notifications (React Toastify)
2. **Email** - Sent via Resend API
3. **Push** - Browser push notifications via OneSignal

Trigger: When ≤2 people ahead in queue

## 🌍 Deployment (Render)

1. Push to GitHub
2. Create Static Site on Render
3. Connect GitHub repository
4. Set environment variables
5. Deploy!

**Build Command**: `npm install && npm run build`  
**Publish Directory**: `dist`

## 📝 Environment Variables for Render

Set these in Render dashboard:

```
VITE_API_URL=https://your-backend.onrender.com/api
VITE_FIREBASE_API_KEY=<firebase-api-key>
VITE_FIREBASE_AUTH_DOMAIN=<project-id>.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=<project-id>
VITE_FIREBASE_STORAGE_BUCKET=<project-id>.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=<sender-id>
VITE_FIREBASE_APP_ID=<app-id>
VITE_FIREBASE_MEASUREMENT_ID=<measurement-id>
VITE_ONESIGNAL_APP_ID=<onesignal-app-id>
```

## 🔧 Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to Authentication → Sign-in method
4. Enable **Google** provider
5. Add authorized domain: `your-frontend.onrender.com`

## 🔔 OneSignal Setup

1. Go to [OneSignal Dashboard](https://dashboard.onesignal.com)
2. Select your app
3. Go to Settings → Platforms → Web Push
4. Set Site URL: `https://your-frontend.onrender.com`
5. Configure Web Push settings

## 🎨 UI Theme

The app uses a **glassmorphic design** with:
- Gradient backgrounds
- Frosted glass cards
- Smooth animations
- Responsive design
- Dark theme optimized

## 📱 Responsive Design

Fully responsive across:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1440px+)

## 🤝 Contributing

This is a private project. For issues or questions, contact the repository owner.

## 📄 License

Private - All Rights Reserved

---

**Built with ❤️ for QueueLess AI**

<!-- Last updated: 2024 -->
