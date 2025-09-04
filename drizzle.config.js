const  { defineConfig } = require('drizzle-kit');
const config = defineConfig({
    schema: './drizzle/schema.js',
    out: './drizzle/migrations',
    dialect: 'postgresql',
    
    dbCredentials: {
        url: 'postgres://user:password@localhost:5432/mydatabase'
    }
});
module.exports = config;