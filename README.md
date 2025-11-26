# Prime Hospital CMS - Receptionist Dashboard

A Next.js frontend application for Prime Hospital's receptionist dashboard with patient management, appointments, and billing functionality.

## Features

- **Authentication Flow**
  - User registration (Receptionist only)
  - Login with mobile number and password
  - Forgot password with OTP verification via mobile

- **Patient Registration**
  - Add new patients with Indian names and contact details
  - View patient list with search functionality
  - Room/bed availability management for emergency cases

- **Appointments**
  - Book new appointments
  - Reschedule appointments
  - Cancel appointments
  - View today's schedule and upcoming appointments

- **Billing**
  - Generate bills with multiple items
  - Add payments to bills
  - Track pending and paid bills
  - View bill history

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Data Persistence**: Browser localStorage

## Color Scheme

- **Primary**: `#8574A2` (main brand color)
- **Secondary**: `#B39CCB` (supporting elements)
- **Tertiary**: `#0297A7` (accent, used sparingly)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

4. Register a new user or login with existing credentials

## Project Structure

```
receptionist/
├── app/
│   ├── auth/
│   │   ├── register/      # Registration page
│   │   ├── login/         # Login page
│   │   └── forgot-password/ # Password recovery
│   ├── dashboard/
│   │   ├── patients/      # Patient management
│   │   ├── appointments/  # Appointment management
│   │   └── billing/       # Billing management
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
├── lib/
│   ├── context/           # App context for state management
│   ├── mockData.ts        # Initial seed data with Indian names
│   └── localStorage.ts    # localStorage helpers
└── public/                # Static assets
```

## Data

The application comes pre-seeded with realistic Indian dummy data:
- 28 sample patients with Indian names, mobile numbers, and addresses
- Sample appointments (today's and upcoming)
- Sample bills (pending and paid)
- Room/bed availability status

All data is stored in browser localStorage and persists across sessions.

## Notes

- This is a frontend-only application with no backend or database
- All authentication and data operations work with localStorage
- Passwords are stored in plain text (for demo purposes only)
- OTP verification accepts any 6-digit code (for demo purposes)
