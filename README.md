# Vision Academy - Frontend

Modern, responsive web application for Vision Academy — NEET, JEE & KCET Coaching Institute.

## Tech Stack
- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS + Lucide Icons
- **State & Context:** React Context API (AdminAuthContext, LiveSync)
- **HTTP Client:** Fetch API with Backend API Services
- **Payment Integration:** Cashfree Web Checkout SDK

## Features
- **Public Portal:**
  - Dynamic Courses & Syllabus explorer
  - Academic Programs (Long-term, Crash Courses, Foundation)
  - Interactive Cloudinary Image Gallery
  - Online Admission Application & Verification
  - Cashfree Payment Integration
  - Student & Parent Testimonials
- **Admin Dashboard:**
  - Course Management (CRUD + Cloudinary Media Uploads + Publish toggle)
  - Academic Program Management (CRUD + Cloudinary Media Uploads)
  - Image Gallery Management (Single & Multi-batch uploads)
  - Admission Review, Approval & Export
  - Payment & Fee Tracking

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Copy `.env.example` to `.env` and set:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```
