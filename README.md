# BFHL API

A Node.js Express API for the BFHL (Backend For HighLevel) challenge.

## Features

- **Data Processing**: Separates numbers (odd/even), alphabets, and special characters
- **String Manipulation**: Creates concatenated strings with alternating case
- **Database Integration**: PostgreSQL support with request logging
- **Security**: Helmet middleware for security headers
- **CORS**: Cross-origin resource sharing enabled
- **Logging**: Morgan middleware for request logging
- **Health Check**: Built-in health check endpoint

## Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file with your configuration:

   ```env
   PORT=3000
   DATABASE_URL=postgresql://username:password@localhost:5432/bfhl_db
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

### POST /bfhl

Main API endpoint for data processing.

**Request Body:**

```json
{
  "data": ["M", "1", "334", "4", "B", "Z", "a", "7"]
}
```

**Response:**

```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1", "7"],
  "even_numbers": ["334", "4"],
  "alphabets": ["M", "B", "Z", "A"],
  "special_characters": [],
  "sum": "346",
  "concat_string": "aBzM"
}
```

### GET /bfhl

Returns operation code.

**Response:**

```json
{
  "operation_code": 1
}
```

### GET /health

Health check endpoint.

**Response:**

```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "message": "BFHL API is running"
}
```

## Configuration

Update the user details in `src/controllers/bfhlController.js`:

```javascript
const USER_DETAILS = {
  full_name: "your_name", // Replace with your actual name in lowercase
  birth_date: "ddmmyyyy", // Replace with your birth date in ddmmyyyy format
  email: "your@email.com", // Replace with your email
  roll_number: "YOUR123", // Replace with your college roll number
};
```

## Project Structure

```
bfhl-api/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── bfhlController.js
│   ├── routes/
│   │   └── bfhlRoutes.js
│   ├── utils/
│   │   └── dataProcessor.js
│   └── app.js
├── package.json
├── server.js
├── .env
├── .gitignore
└── README.md
```

## Dependencies

- **express**: Web framework
- **cors**: Cross-origin resource sharing
- **helmet**: Security middleware
- **morgan**: HTTP request logger
- **dotenv**: Environment variable loader
- **pg**: PostgreSQL client (optional, for database features)

## Development

1. Install dependencies: `npm install`
2. Set up environment variables in `.env`
3. Start development server: `npm run dev` (if you have nodemon configured)
4. Test the API using tools like Postman or curl

## License

MIT
