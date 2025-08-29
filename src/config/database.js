const { Pool } = require("pg");

// Database configuration
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === "production"
      ? { rejectUnauthorized: false }
      : false,
});

// Test database connection
const testConnection = async () => {
  try {
    const client = await pool.connect();
    console.log("✅ Database connected successfully");
    client.release();
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
  }
};

// Initialize database tables (optional - for logging requests)
const initializeDatabase = async () => {
  try {
    const client = await pool.connect();

    // Create requests table for logging (optional)
    await client.query(`
            CREATE TABLE IF NOT EXISTS api_requests (
                id SERIAL PRIMARY KEY,
                user_id VARCHAR(255),
                email VARCHAR(255),
                roll_number VARCHAR(255),
                request_data JSONB,
                response_data JSONB,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

    console.log("✅ Database tables initialized");
    client.release();
  } catch (error) {
    console.error("❌ Database initialization failed:", error.message);
  }
};

// Log API request to database (optional)
const logRequest = async (requestData, responseData) => {
  try {
    const client = await pool.connect();
    await client.query(
      "INSERT INTO api_requests (user_id, email, roll_number, request_data, response_data) VALUES ($1, $2, $3, $4, $5)",
      [
        responseData.user_id,
        responseData.email,
        responseData.roll_number,
        requestData,
        responseData,
      ]
    );
    client.release();
  } catch (error) {
    console.error("Error logging request:", error.message);
  }
};

module.exports = {
  pool,
  testConnection,
  initializeDatabase,
  logRequest,
};
