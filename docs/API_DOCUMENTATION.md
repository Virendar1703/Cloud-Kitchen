# Cloud Kitchen API Documentation

Base URL: `http://localhost:3000`

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication Endpoints

#### Register User
```http
POST /auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "role": "customer"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "customer",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "jwt_token_here"
}
```

#### Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "user": { ... },
  "token": "jwt_token_here"
}
```

#### Get Current User
```http
GET /auth/me
```

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "subscription": { ... }
}
```

### Subscription Endpoints

#### Get My Subscription
```http
GET /subscriptions/my-subscription
```

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "id": "uuid",
  "plan": "free_trial",
  "status": "active",
  "startDate": "2024-01-01T00:00:00.000Z",
  "endDate": "2024-01-16T00:00:00.000Z",
  "price": 0,
  "autoRenew": false
}
```

#### Subscribe/Upgrade
```http
POST /subscriptions/subscribe
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "plan": "monthly",
  "autoRenew": true
}
```

**Response:**
```json
{
  "id": "uuid",
  "plan": "monthly",
  "status": "active",
  "price": 29.99,
  "autoRenew": true
}
```

#### Cancel Subscription
```http
PATCH /subscriptions/cancel
```

**Headers:** `Authorization: Bearer <token>`

### Kitchen Endpoints

#### Get All Kitchens
```http
GET /kitchens
```

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Delicious Kitchen",
    "description": "Best food in town",
    "address": "123 Food Street",
    "phone": "+1234567890",
    "isActive": true,
    "foodItems": [...]
  }
]
```

#### Get Kitchen by ID
```http
GET /kitchens/:id
```

**Response:**
```json
{
  "id": "uuid",
  "name": "Delicious Kitchen",
  "description": "Best food in town",
  "foodItems": [...],
  "owner": { ... }
}
```

#### Create Kitchen
```http
POST /kitchens
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "My Kitchen",
  "description": "Amazing food",
  "address": "123 Main St",
  "phone": "+1234567890",
  "email": "kitchen@example.com"
}
```

#### Get My Kitchens
```http
GET /kitchens/my/kitchens
```

**Headers:** `Authorization: Bearer <token>`

#### Update Kitchen
```http
PATCH /kitchens/:id
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:** (partial update)
```json
{
  "name": "Updated Kitchen Name",
  "description": "New description"
}
```

#### Delete Kitchen
```http
DELETE /kitchens/:id
```

**Headers:** `Authorization: Bearer <token>`

### Food Item Endpoints

#### Get All Food Items
```http
GET /food-items
```

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Margherita Pizza",
    "description": "Classic Italian pizza",
    "price": 12.99,
    "quantity": 50,
    "image": "/uploads/food-items/image.jpg",
    "category": "main_course",
    "isAvailable": true,
    "isVegetarian": true,
    "preparationTime": 20,
    "kitchen": { ... }
  }
]
```

#### Get Food Item by ID
```http
GET /food-items/:id
```

#### Get Food Items by Kitchen
```http
GET /food-items/kitchen/:kitchenId
```

#### Create Food Item
```http
POST /food-items
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "Margherita Pizza",
  "description": "Classic Italian pizza with fresh mozzarella",
  "price": 12.99,
  "quantity": 50,
  "kitchenId": "kitchen_uuid",
  "category": "main_course",
  "isVegetarian": true,
  "allergens": ["dairy", "gluten"],
  "preparationTime": 20
}
```

#### Update Food Item
```http
PATCH /food-items/:id
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:** (partial update)
```json
{
  "price": 14.99,
  "quantity": 30
}
```

#### Upload Food Image
```http
POST /food-items/:id/upload-image
```

**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

**Form Data:**
- `image`: File (max 5MB, jpg/jpeg/png/gif)

**Response:**
```json
{
  "id": "uuid",
  "name": "Margherita Pizza",
  "image": "/uploads/food-items/1234567890-image.jpg",
  ...
}
```

#### Delete Food Item
```http
DELETE /food-items/:id
```

**Headers:** `Authorization: Bearer <token>`

## Error Responses

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

### 401 Unauthorized
```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Unauthorized"
}
```

### 403 Forbidden
```json
{
  "statusCode": 403,
  "message": "You do not have permission to perform this action",
  "error": "Forbidden"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Resource not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Email already exists",
  "error": "Conflict"
}
```

### 500 Internal Server Error
```json
{
  "statusCode": 500,
  "message": "Internal server error",
  "error": "Internal Server Error"
}
```

## Data Types

### User Roles
- `customer`
- `kitchen_owner`
- `admin`

### Subscription Plans
- `free_trial` - 15 days free
- `monthly` - $29.99/month
- `yearly` - $299.99/year

### Subscription Status
- `active`
- `expired`
- `cancelled`

### Food Categories
- `appetizer`
- `main_course`
- `dessert`
- `beverage`
- `snack`

## Rate Limiting

Currently no rate limiting is implemented. In production, consider adding rate limiting to prevent abuse.

## CORS

CORS is enabled for:
- `http://localhost:3001` (Web app)
- `http://localhost:19006` (Mobile app - Expo)

Configure additional origins in `main.ts` if needed.

## File Upload Restrictions

- Maximum file size: 5MB
- Allowed formats: JPG, JPEG, PNG, GIF
- Files are stored in `uploads/food-items/`
- Files are accessible via: `http://localhost:3000/uploads/food-items/filename.jpg`

## Testing with Postman

Import the following collection structure:

1. Create environment with:
   - `base_url`: http://localhost:3000
   - `token`: (will be set after login)

2. Set up auth header globally:
   - Key: Authorization
   - Value: Bearer {{token}}

3. After login/register, save the token:
   ```javascript
   pm.environment.set("token", pm.response.json().token);
   ```
