const { Pool } = require("pg");

// All of the following properties should be read from environment variables
// We're hardcoding them here for simplicity
module.exports = new Pool({
//   host: "localhost", // or wherever the db is hosted
//   user: "postgres",
//   database: "top_users",
//   password: "Krerkkiet0",
//   port: 5432 // The default port,
  connectionString: "postgresql://postgres:Krerkkiet0@localhost:5432/top_users"
});
