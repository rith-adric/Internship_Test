import dotenv from 'dotenv';
import sql from 'mssql';
import app from './src/app.js';
import dbConfig from './src/config/database.js';

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 3000;
let server;

/**
 * Start the server and connect to database
 */
const startServer = async () => {
  try {
    // Connect to database
    await sql.connect(dbConfig);
    console.log('✅ Database connected successfully');
    console.log(`📊 Database: ${dbConfig.database}`);
    console.log(`👤 User: ${dbConfig.user}`);
    
    // Start Express server
    server = app.listen(PORT, () => {
      console.log(`\n+ Server running on http://localhost:${PORT}`);
      console.log(`+ Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

/**
 * Gracefully shutdown server
 */
const gracefulShutdown = async () => {
  console.log('\n🛑 Shutting down gracefully...');
  
  if (server) {
    server.close(async () => {
      console.log('📴 HTTP server closed');
      
      try {
        await sql.close();
        console.log('📴 Database connection closed');
        process.exit(0);
      } catch (error) {
        console.error('❌ Error during shutdown:', error.message);
        process.exit(1);
      }
    });
  }
};

// Handle shutdown signals
process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

// Start the server
startServer();
