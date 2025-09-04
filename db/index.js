const { drizzle } = require('drizzle-orm/node-postgres');



 const db = drizzle("postgres://user:password@localhost:5432/mydatabase");
module.exports = db;