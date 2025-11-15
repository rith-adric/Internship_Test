import sql from 'mssql';
import dbConfig from './src/config/database.js';

sql.connect(dbConfig)
  .then(() => console.log("Connected OK"))
  .catch(err => console.error("Connection ERROR:", err));
