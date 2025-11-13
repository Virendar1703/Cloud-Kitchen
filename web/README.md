# Cloud Kitchen Web Application

React-based web application for the Cloud Kitchen platform.

## Features

- User authentication (login/register)
- Browse food items from all kitchens
- Filter by category and search
- User dashboard with subscription management
- Kitchen owner dashboard for managing food items
- Responsive design

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

```bash
npm install
```

## Environment Setup

Create a `.env` file in the web directory:

```bash
cp .env.example .env
```

Update the `.env` file:

```env
REACT_APP_API_URL=http://localhost:3000
```

## Running the Application

```bash
# Development
npm start
```

The web app will be available at `http://localhost:3001`

## Available Pages

- **Home** (`/`) - Browse all food items
- **Login** (`/login`) - User login
- **Register** (`/register`) - New user registration (15-day free trial)
- **Dashboard** (`/dashboard`) - User profile and subscription management
- **Owner Dashboard** (`/owner-dashboard`) - Kitchen owner management (for kitchen_owner role)

## User Roles

1. **Customer** - Can browse and order food items
2. **Kitchen Owner** - Can create kitchens and manage food items

## Subscription Plans

- **Free Trial** - 15 days free access (automatic on registration)
- **Monthly Plan** - $29.99/month
- **Yearly Plan** - $299.99/year (save $60)

## Technologies

- React 18
- TypeScript
- React Router DOM
- Axios
- CSS3

## Project Structure

```
web/
├── public/
│   └── index.html
├── src/
│   ├── components/      # Reusable components
│   ├── contexts/        # React contexts (Auth)
│   ├── pages/           # Page components
│   ├── services/        # API services
│   ├── types/           # TypeScript types
│   ├── App.tsx          # Main app component
│   └── index.tsx        # Entry point
└── package.json
```
