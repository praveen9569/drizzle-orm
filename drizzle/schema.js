const { pgTable, serial, varchar } = require("drizzle-orm/pg-core");

const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
});

module.exports = { usersTable };
