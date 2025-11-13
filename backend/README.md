# Cloud Kitchen Backend API

NestJS-based backend API for the Cloud Kitchen application with PostgreSQL database.

## Features

- JWT-based authentication (register/login)
- User management with roles (customer, kitchen_owner, admin)
- Subscription management (15-day free trial, monthly, yearly plans)
- Kitchen management
- Food items management with image upload
- PostgreSQL database with TypeORM

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Installation

```bash
npm install
```

## Environment Setup

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=cloud_kitchen

JWT_SECRET=your-secret-key-change-this
JWT_EXPIRATION=7d

FREE_TRIAL_DAYS=15
MONTHLY_PLAN_DAYS=30
YEARLY_PLAN_DAYS=365
```

## Database Setup

1. Create PostgreSQL database:

```sql
CREATE DATABASE cloud_kitchen;
```

2. The application will auto-create tables in development mode (synchronize: true)

## Running the Application

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user profile (requires auth)

### Subscriptions
- `GET /subscriptions/my-subscription` - Get user subscription (requires auth)
- `POST /subscriptions/subscribe` - Create/upgrade subscription (requires auth)
- `PATCH /subscriptions/cancel` - Cancel subscription (requires auth)

### Kitchens
- `GET /kitchens` - Get all kitchens
- `GET /kitchens/:id` - Get kitchen by ID
- `POST /kitchens` - Create kitchen (requires auth)
- `GET /kitchens/my/kitchens` - Get user's kitchens (requires auth)
- `PATCH /kitchens/:id` - Update kitchen (requires auth)
- `DELETE /kitchens/:id` - Delete kitchen (requires auth)

### Food Items
- `GET /food-items` - Get all food items
- `GET /food-items/:id` - Get food item by ID
- `GET /food-items/kitchen/:kitchenId` - Get food items by kitchen
- `POST /food-items` - Create food item (requires auth)
- `PATCH /food-items/:id` - Update food item (requires auth)
- `POST /food-items/:id/upload-image` - Upload food item image (requires auth)
- `DELETE /food-items/:id` - Delete food item (requires auth)

## Project Structure

```
backend/
├── src/
│   ├── auth/              # Authentication module
│   ├── users/             # Users module
│   ├── subscriptions/     # Subscriptions module
│   ├── kitchens/          # Kitchens module
│   ├── food-items/        # Food items module
│   ├── common/            # Shared guards, decorators, etc.
│   ├── app.module.ts      # Main application module
│   └── main.ts            # Application entry point
├── uploads/               # Uploaded files
├── .env.example          # Environment variables template
└── package.json          # Dependencies
```

## Technologies

- NestJS 10
- TypeORM 0.3
- PostgreSQL
- JWT Authentication
- Bcrypt for password hashing
- Multer for file uploads
