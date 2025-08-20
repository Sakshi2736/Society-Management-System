# Smart Society API Documentation

## Authentication Endpoints

### Register User
**POST** `/api/auth/register`

Registers a new user in the system.

#### Request Body
```json
{
  "username": "john_doe",
  "password": "password123"
}
```

#### Validation Rules
- `username`: Required, 3-100 characters, alphanumeric and underscores only
- `password`: Required, minimum 6 characters

#### Success Response (200 OK)
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "john_doe"
  }
}
```

#### Error Responses

**400 Bad Request - Validation Error**
```json
{
  "message": "Validation failed",
  "validationErrors": [
    "Username is required",
    "Password must be at least 6 characters long"
  ],
  "statusCode": 400,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**400 Bad Request - Username Already Exists**
```json
{
  "message": "Username already exists",
  "statusCode": 400,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**500 Internal Server Error**
```json
{
  "message": "An unexpected error occurred. Please try again later.",
  "statusCode": 500,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Login User
**POST** `/api/auth/login`

Authenticates a user and returns a JWT token.

#### Request Body
```json
{
  "username": "john_doe",
  "password": "password123"
}
```

#### Success Response (200 OK)
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "john_doe"
  }
}
```

#### Error Responses

**401 Unauthorized - Invalid Credentials**
```json
{
  "message": "Invalid username or password",
  "statusCode": 401,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Error Response Format

All error responses follow this standard format:

```json
{
  "message": "Human-readable error message",
  "details": "Optional additional details",
  "statusCode": 400,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "validationErrors": [
    "List of validation errors (if applicable)"
  ]
}
```

## CORS Configuration

The API is configured to accept requests from:
- `http://localhost:5173`
- `https://localhost:5173`

## Testing the API

### Using curl

**Register a new user:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

### Using JavaScript/Fetch

```javascript
// Register
const registerResponse = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    username: 'testuser',
    password: 'password123'
  })
});

if (registerResponse.ok) {
  const data = await registerResponse.json();
  console.log('Registration successful:', data);
} else {
  const error = await registerResponse.json();
  console.error('Registration failed:', error);
}
```

## Security Notes

1. **JWT Secret**: The current JWT secret is for development only. Change it in production.
2. **Password Hashing**: Passwords are currently stored in plain text. Implement proper hashing in production.
3. **HTTPS**: Use HTTPS in production environments.
4. **Rate Limiting**: Consider implementing rate limiting for authentication endpoints.

## Database

The API uses SQLite for development. The database file is created automatically at `SmartSociety.db`. 