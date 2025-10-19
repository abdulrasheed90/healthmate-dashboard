# HealthMate – Sehat ka Smart Dost 🏥

A complete, fully functional AI-powered personal health companion web application built with React, TypeScript, and Tailwind CSS. HealthMate helps users upload, understand, and track their medical reports using Gemini AI integration.

## 🎨 Theme & Design

- **Color Palette**: Blue & White (Medical Professional)
  - Primary: Deep Blue `#0A2463`
  - Accent: `#1E40AF`, `#3B82F6`
  - Background: White `#FFFFFF` with Sky Blue gradients
- **Typography**: Poppins Semi-Bold (Headings), Inter Regular (Body)
- **Style**: Modern • Minimal • Premium • Trustworthy

## ✨ Key Features

### 🔐 Authentication
- Clean login/register interface
- Professional two-panel layout
- Bilingual support (English + Roman Urdu)

### 📊 Dashboard
- Health overview with stats cards
- Recent reports display
- Current vitals tracking
- Gemini AI insights card
- Quick upload access

### 📤 Upload Reports
- Drag & drop file upload
- File type selection (Blood Test, Lipid Profile, HbA1c, etc.)
- Date picker for report
- **Real-time upload progress bar**
- Gemini AI analysis integration

### 🤖 AI Report Viewer
- Dual-language toggle (English ↔ Roman Urdu)
- AI-generated summary sections
- Key findings with visual indicators
- Personalized recommendations
- Download and share options
- Interactive AI chatbox

### 📈 Manual Vitals Tracking
- Blood Pressure (BP) entry
- Blood Sugar monitoring
- Weight tracking
- Notes and observations
- Previous vitals timeline history

### ⏱️ Timeline View
- Chronological health history
- Visual timeline with glowing blue dots
- Filterable (All / Reports Only / Vitals Only)
- Clickable entries for detailed view
- Statistics summary

### ⚙️ Settings
- **Profile Information**: Name, email, phone, DOB, gender, blood group
- **Notifications**: Email, push, reminders with frequency control
- **Privacy & Security**: Data sharing, password change, 2FA
- **Language & Region**: App language, units, timezone
- **Data Management**: Export all data, delete data options
- **About & Support**: Help center, terms, privacy policy
- **Logout functionality**

### 💬 Gemini AI Chatbox (Global)
- **Floating chat button** on all pages (bottom-right)
- Interactive AI assistant
- Quick suggestion buttons
- Dual-language responses
- Smart context-aware answers
- Minimize/maximize functionality
- Beautiful animations

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom component library + ShadCN UI
- **Icons**: Lucide React
- **Animations**: Motion/React (Framer Motion)
- **Forms**: React Hook Form with validation

## 📁 Project Structure

```
/components
  ├── AddVitals.tsx          # Manual vitals entry form
  ├── Dashboard.tsx          # Main dashboard view
  ├── GeminiChatbox.tsx      # Global AI assistant
  ├── Header.tsx             # App header
  ├── Layout.tsx             # Main layout wrapper
  ├── LoadingSpinner.tsx     # Loading animation
  ├── LoginPage.tsx          # Authentication
  ├── ReportViewer.tsx       # AI report analysis
  ├── Settings.tsx           # Complete settings page
  ├── Sidebar.tsx            # Navigation sidebar
  ├── Timeline.tsx           # Health timeline
  ├── UploadReport.tsx       # File upload with progress
  └── ui/                    # Reusable UI components
```

## 🌐 Bilingual Support

All interfaces include both:
- **English** for clarity
- **Roman Urdu** (Hinglish) for accessibility
- Example: "Upload your medical report" → "Apni report upload karo"

## 🎯 Complete Features Checklist

✅ All pages fully functional and connected  
✅ Proper navigation flow between screens  
✅ Upload with progress animation  
✅ Gemini AI integration points  
✅ Global floating chatbox  
✅ Dual-language support throughout  
✅ Settings with all standard options  
✅ Logout functionality  
✅ Responsive design  
✅ Hover effects and animations  
✅ Professional medical theme  
✅ Complete prototype ready  

## 🚀 Getting Started

The app is fully functional and ready to demo. All navigation works, all buttons are connected, and the user flow is complete from login to logout.

### Main User Flow:
1. **Login** → Dashboard
2. **Upload Report** → AI Analysis (with progress bar)
3. **View AI Summary** (bilingual)
4. **Add Vitals** → Timeline
5. **Chat with Gemini AI** (global chatbox)
6. **Manage Settings**
7. **Logout**

## ⚠️ Disclaimer

**English**: AI is for understanding only, not for medical advice.  
**Roman Urdu**: Yeh AI sirf samajhne ke liye hai, ilaaj ke liye nahi.

## 🎓 Perfect For

- College projects & hackathons
- Portfolio demonstrations
- Healthcare UI/UX showcases
- AI integration examples
- React + TypeScript learning

---

**HealthMate** - Your intelligent health companion, making medical reports easy to understand! 🌟
