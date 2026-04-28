# React + TypeScript + Vite - Authentication POC

This is a **Proof of Concept (POC)** project demonstrating a basic authentication flow with image upload functionality.

## Features

- **Login Page** - Email/password authentication form
- **Registration Page** - User registration with name, email, and password fields
- **Image Upload Page** - Centered upload box with image preview capability

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router DOM (latest)
- SCSS for styling

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── pages/
│   ├── Login.tsx      # Login page
│   ├── Login.scss     # Login styles
│   ├── Register.tsx   # Registration page
│   ├── Register.scss  # Registration styles
│   ├── Upload.tsx     # Image upload page
│   └── Upload.scss    # Upload styles
├── App.tsx            # Main app with routing
└── App.css            # Global styles
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Redirects to `/login` |
| `/login` | Login page |
| `/register` | Registration page |
| `/upload` | Image upload page (after login) |

## Note

This is a **Proof of Concept** for demonstration purposes only. The authentication is mock (client-side only) and does not include backend validation or persistent storage for now.
