# Cloud Kitchen - Complete Setup Guide

This guide will walk you through setting up the entire Cloud Kitchen application from scratch.

## Table of Contents
1. [System Requirements](#system-requirements)
2. [Database Setup](#database-setup)
3. [Backend Setup](#backend-setup)
4. [Web Frontend Setup](#web-frontend-setup)
5. [Mobile App Setup](#mobile-app-setup)
6. [Testing the Application](#testing-the-application)
7. [Troubleshooting](#troubleshooting)

## System Requirements

### Required Software
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (comes with Node.js)
- **PostgreSQL**: v14.0 or higher
- **Git**: Latest version

### Optional Software
- **Postman**: For API testing
- **pgAdmin**: PostgreSQL GUI (optional)
- **Expo Go**: Mobile app for testing React Native app

## Database Setup

### 1. Install PostgreSQL

#### macOS (using Homebrew)
```bash
brew install postgresql@14
brew services start postgresql@14
```

#### Windows
Download and install from: https://www.postgresql.org/download/windows/

#### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### 2. Create Database and User

```bash
# Login to PostgreSQL
sudo -u postgres psql

# Create database
CREATE DATABASE cloud_kitchen;

# Create user (optional - or use default postgres user)
CREATE USER cloud_kitchen_user WITH PASSWORD 'your_password';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE cloud_kitchen TO cloud_kitchen_user;

# Exit
\q
```

### 3. Verify Database Connection

```bash
psql -U postgres -d cloud_kitchen
# or
psql -U cloud_kitchen_user -d cloud_kitchen
```

## Backend Setup

### 1. Clone Repository (if applicable)

```bash
cd Cloud-Kitchen/backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create `.env` file:

```bash
cp .env.example .env
```

Edit `.env` file:

```env
# Application
PORT=3000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=cloud_kitchen

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRATION=7d

# Subscription Plans (in days)
FREE_TRIAL_DAYS=15
MONTHLY_PLAN_DAYS=30
YEARLY_PLAN_DAYS=365

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_DIR=./uploads
```

### 4. Create Uploads Directory

```bash
mkdir -p uploads/food-items
```

### 5. Start Backend Server

```bash
# Development mode with hot reload
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

### 6. Verify Backend is Running

Open browser and navigate to:
- `http://localhost:3000` - Should see server is running

Test API endpoint:
```bash
curl http://localhost:3000/kitchens
```

## Web Frontend Setup

### 1. Navigate to Web Directory

```bash
cd ../web
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create `.env` file:

```bash
cp .env.example .env
```

Edit `.env` file:

```env
REACT_APP_API_URL=http://localhost:3000
```

### 4. Start Web Application

```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3001`

### 5. Verify Web App is Running

You should see:
- Home page with "Cloud Kitchen" title
- Navigation bar with Login/Register options
- Search and filter options (no items yet)

## Mobile App Setup

### 1. Install Expo CLI

```bash
npm install -g expo-cli
```

### 2. Navigate to Mobile Directory

```bash
cd ../mobile
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure API URL

Edit `src/services/api.ts`:

```typescript
// For iOS Simulator
const API_URL = 'http://localhost:3000';

// For Android Emulator
const API_URL = 'http://10.0.2.2:3000';

// For Physical Device (use your computer's IP)
const API_URL = 'http://192.168.1.x:3000';
```

To find your IP:
```bash
# macOS/Linux
ifconfig | grep "inet "

# Windows
ipconfig
```

### 5. Start Expo

```bash
npm start
```

### 6. Run on Device

#### Option 1: Physical Device
1. Install "Expo Go" app from App Store/Play Store
2. Scan the QR code shown in terminal
3. App will load on your device

#### Option 2: iOS Simulator (macOS only)
1. Press `i` in terminal
2. iOS Simulator will open with the app

#### Option 3: Android Emulator
1. Start Android emulator
2. Press `a` in terminal
3. App will load in emulator

## Testing the Application

### 1. Create Test User

#### Using Web App:
1. Navigate to `http://localhost:3001/register`
2. Fill in the form:
   - First Name: Test
   - Last Name: User
   - Email: test@example.com
   - Password: test123
   - Role: Customer
3. Click "Register"
4. You'll be automatically logged in

#### Using API (curl):
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123",
    "firstName": "Test",
    "lastName": "User",
    "role": "customer"
  }'
```

### 2. Create Kitchen Owner

Register another user with role "kitchen_owner":

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "owner@example.com",
    "password": "owner123",
    "firstName": "Kitchen",
    "lastName": "Owner",
    "role": "kitchen_owner"
  }'
```

### 3. Create Kitchen (as Kitchen Owner)

1. Login as kitchen owner
2. Get the JWT token from login response
3. Create kitchen:

```bash
curl -X POST http://localhost:3000/kitchens \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Delicious Kitchen",
    "description": "Best food in town",
    "address": "123 Food Street",
    "phone": "+1234567890",
    "email": "kitchen@example.com"
  }'
```

### 4. Add Food Items

```bash
curl -X POST http://localhost:3000/food-items \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Margherita Pizza",
    "description": "Classic Italian pizza with fresh mozzarella",
    "price": 12.99,
    "quantity": 50,
    "kitchenId": "KITCHEN_ID_FROM_PREVIOUS_STEP",
    "category": "main_course",
    "isVegetarian": true,
    "preparationTime": 20
  }'
```

### 5. Upload Food Image

```bash
curl -X POST http://localhost:3000/food-items/FOOD_ITEM_ID/upload-image \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "image=@/path/to/your/image.jpg"
```

### 6. Test Subscription Upgrade

```bash
curl -X POST http://localhost:3000/subscriptions/subscribe \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "plan": "monthly",
    "autoRenew": true
  }'
```

## Troubleshooting

### Backend Issues

#### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 PID
```

#### Database Connection Error
- Verify PostgreSQL is running: `pg_isready`
- Check database credentials in `.env`
- Ensure database exists: `psql -l | grep cloud_kitchen`

#### Module Not Found Error
```bash
rm -rf node_modules package-lock.json
npm install
```

### Web App Issues

#### API Connection Failed
- Ensure backend is running on port 3000
- Check `REACT_APP_API_URL` in `.env`
- Check browser console for CORS errors

#### Port 3000 Already in Use
Edit `package.json` and change port:
```json
"scripts": {
  "start": "PORT=3001 react-scripts start"
}
```

### Mobile App Issues

#### Cannot Connect to API
- Use correct IP address for your setup
- Ensure backend allows CORS from mobile app
- Check firewall settings

#### Expo Start Fails
```bash
# Clear Expo cache
expo start -c

# Or
rm -rf node_modules .expo
npm install
```

#### QR Code Not Scanning
- Ensure phone and computer are on same WiFi
- Try typing the URL manually in Expo Go
- Check firewall/antivirus settings

### Common Errors

#### "EADDRINUSE" Error
Port is already in use. Change port or kill the process.

#### "Cannot find module" Error
Run `npm install` in the respective directory.

#### "Unauthorized" Error
JWT token is invalid or expired. Login again.

#### File Upload Error
- Check file size (max 5MB)
- Ensure uploads directory exists
- Verify file permissions

## Next Steps

After successful setup:

1. Create sample kitchens and food items
2. Test all user flows (customer, kitchen owner)
3. Test subscription upgrades
4. Explore the admin features
5. Customize the application for your needs

## Production Deployment

For production deployment, see:
- `docs/DEPLOYMENT.md` (to be created)
- Update all environment variables
- Use proper database credentials
- Enable HTTPS
- Set up proper file storage (S3, Cloudinary)
- Configure production builds

---

Need help? Open an issue on GitHub or contact support.
