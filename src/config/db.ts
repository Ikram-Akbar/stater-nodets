import { Pool } from "pg";
import server_config from "./index";

// PostgreSQL connection
export const pool = new Pool({
  connectionString: server_config.connection_string,
});

// Initialize database
const initDB = async (): Promise<void> => {
  try {
    // Members table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS members (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE,
        password TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // Books table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS books (
        id SERIAL PRIMARY KEY,
        title VARCHAR(150),
        author VARCHAR(100),
        price INT,
        available BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()

      );
    `);

    console.log("✅ Members & Books tables are ready!");
  } catch (err) {
    console.error("❌ Error creating tables:", err);
  }
};

export default initDB;


/* ===========================================================================
                Blog Management System
=================================================================================*/
/* import { Pool } from "pg";
import server_config from "./index"; // adjust if needed

// PostgreSQL Connection
export const pool = new Pool({
  connectionString: server_config.connection_string,
});

// Initialize DB
const initDB = async () => {
  try {
    // Authors table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS authors (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Posts table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS posts (
        id SERIAL PRIMARY KEY,
        author_id INT NOT NULL,
        title VARCHAR(200) NOT NULL,
        content TEXT NOT NULL,
        published BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

        CONSTRAINT fk_author
          FOREIGN KEY(author_id)
          REFERENCES authors(id)
          ON DELETE CASCADE
      );
    `);

    console.log("Authors & Posts tables are ready!");
  } catch (err) {
    console.error("Error creating tables:", err);
  }
};

export default initDB;
 */
