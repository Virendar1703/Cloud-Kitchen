# Cloud Kitchen - Full Stack Application

A complete cloud kitchen management platform with web and mobile applications, featuring subscription management, food ordering, and kitchen administration.

## Project Overview

This is a full-stack cloud kitchen application built with:
- **Backend**: NestJS + PostgreSQL + TypeORM
- **Web Frontend**: React + TypeScript
- **Mobile App**: React Native (Expo)

## Features

### Core Features
- 🔐 User authentication (JWT-based)
- 👥 Multi-role system (Customer, Kitchen Owner, Admin)
- 📱 Cross-platform support (Web + Mobile)
- 💳 Subscription management (15-day trial, Monthly, Yearly)
- 🍕 Food item management with images
- 🏪 Kitchen management
- 🔍 Search and filter functionality
- 📊 User and owner dashboards

### Subscription Plans
- **Free Trial**: 15 days (automatic on registration)
- **Monthly Plan**: $29.99/month
- **Yearly Plan**: $299.99/year (save $60!)

## Project Structure

```
Cloud-Kitchen/
├── backend/          # NestJS API server
│   ├── src/
│   │   ├── auth/             # Authentication module
│   │   ├── users/            # Users management
│   │   ├── subscriptions/    # Subscription handling
│   │   ├── kitchens/         # Kitchen management
│   │   ├── food-items/       # Food items CRUD
│   │   └── common/           # Shared utilities
│   └── uploads/              # Uploaded images
│
├── web/              # React web application
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   ├── contexts/         # React contexts
│   │   └── types/            # TypeScript types
│   └── public/               # Static assets
│
├── mobile/           # React Native mobile app
│   ├── src/
│   │   ├── screens/          # Screen components
│   │   ├── navigation/       # Navigation setup
│   │   ├── services/         # API services
│   │   ├── contexts/         # React contexts
│   │   └── types/            # TypeScript types
│   └── assets/               # App assets
│
└── docs/             # Documentation
    ├── SETUP_GUIDE.md
    └── API_DOCUMENTATION.md
```

## Quick Start

### Prerequisites
- Node.js v18 or higher
- PostgreSQL v14 or higher
- npm or yarn
- Expo CLI (for mobile app)

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your database credentials
# DB_HOST=localhost
# DB_PORT=5432
# DB_USERNAME=postgres
# DB_PASSWORD=your_password
# DB_DATABASE=cloud_kitchen
# JWT_SECRET=your-secret-key

# Create PostgreSQL database
createdb cloud_kitchen

# Start the server
npm run start:dev
```

Backend will run on: `http://localhost:3000`

### 2. Web Frontend Setup

```bash
# Navigate to web directory
cd web

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start the development server
npm start
```

Web app will run on: `http://localhost:3001`

### 3. Mobile App Setup

```bash
# Navigate to mobile directory
cd mobile

# Install dependencies
npm install

# Install Expo CLI globally (if not installed)
npm install -g expo-cli

# Start Expo
npm start
```

Scan the QR code with Expo Go app on your mobile device.

## Database Schema

### Users Table
- id (UUID, PK)
- email (unique)
- password (hashed)
- firstName
- lastName
- phone
- role (customer | kitchen_owner | admin)
- isActive
- createdAt
- updatedAt

### Subscriptions Table
- id (UUID, PK)
- userId (FK to Users)
- plan (free_trial | monthly | yearly)
- status (active | expired | cancelled)
- startDate
- endDate
- price
- autoRenew
- createdAt
- updatedAt

### Kitchens Table
- id (UUID, PK)
- ownerId (FK to Users)
- name
- description
- logo
- address
- phone
- email
- isActive
- createdAt
- updatedAt

### Food Items Table
- id (UUID, PK)
- kitchenId (FK to Kitchens)
- name
- description
- price
- quantity
- image
- category (appetizer | main_course | dessert | beverage | snack)
- isAvailable
- isVegetarian
- allergens
- preparationTime
- createdAt
- updatedAt

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user (requires auth)

### Subscriptions
- `GET /subscriptions/my-subscription` - Get user subscription
- `POST /subscriptions/subscribe` - Create/upgrade subscription
- `PATCH /subscriptions/cancel` - Cancel subscription

### Kitchens
- `GET /kitchens` - Get all kitchens
- `GET /kitchens/:id` - Get kitchen by ID
- `POST /kitchens` - Create kitchen (auth required)
- `GET /kitchens/my/kitchens` - Get user's kitchens
- `PATCH /kitchens/:id` - Update kitchen
- `DELETE /kitchens/:id` - Delete kitchen

### Food Items
- `GET /food-items` - Get all food items
- `GET /food-items/:id` - Get food item by ID
- `GET /food-items/kitchen/:kitchenId` - Get items by kitchen
- `POST /food-items` - Create food item
- `PATCH /food-items/:id` - Update food item
- `POST /food-items/:id/upload-image` - Upload food image
- `DELETE /food-items/:id` - Delete food item

## User Flows

### Customer Flow
1. Register as customer (gets 15-day free trial)
2. Browse food items from all kitchens
3. View subscription status in dashboard
4. Upgrade to paid plan (monthly/yearly)

### Kitchen Owner Flow
1. Register as kitchen owner (gets 15-day free trial)
2. Create kitchen profile
3. Add food items with images, prices, quantities
4. Manage food availability
5. View subscription and upgrade plans

## Technologies

### Backend
- NestJS 10
- TypeORM 0.3
- PostgreSQL
- JWT Authentication
- Bcrypt
- Multer (file uploads)

### Web Frontend
- React 18
- TypeScript
- React Router DOM
- Axios
- CSS3

### Mobile App
- React Native
- Expo
- TypeScript
- React Navigation
- Axios
- AsyncStorage

## Documentation

- [Complete Setup Guide](docs/SETUP_GUIDE.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Backend README](backend/README.md)
- [Web App README](web/README.md)
- [Mobile App README](mobile/README.md)

## Development

### Running Tests
```bash
# Backend
cd backend
npm test

# Web
cd web
npm test
```

### Building for Production

#### Backend
```bash
cd backend
npm run build
npm run start:prod
```

#### Web
```bash
cd web
npm run build
# Serve the build folder with a static server
```

#### Mobile
```bash
cd mobile
expo build:android
expo build:ios
```

## Environment Variables

### Backend (.env)
```
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=cloud_kitchen
JWT_SECRET=your-secret-key
JWT_EXPIRATION=7d
FREE_TRIAL_DAYS=15
MONTHLY_PLAN_DAYS=30
YEARLY_PLAN_DAYS=365
```

### Web (.env)
```
REACT_APP_API_URL=http://localhost:3000
```

### Mobile
Update API_URL in `src/services/api.ts`

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API endpoints
- Input validation with class-validator
- CORS configuration
- File upload validation

## Future Enhancements

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Order management system
- [ ] Real-time order tracking
- [ ] Push notifications
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Analytics and reporting
- [ ] Reviews and ratings
- [ ] Multi-language support
- [ ] Dark mode

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ for cloud kitchen businesses
