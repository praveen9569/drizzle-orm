const db = require("./db");
const { usersTable } = require("./drizzle/schema.js");

async function getAllUsers() {
  const users = await db.select().from(usersTable);
  console.log("Users:", users);
  return users;
}

async function createUser(name, email) {
  const newUser = await db.insert(usersTable).values({ name, email }).returning();
  console.log("Created:", newUser);
  return newUser;
}

(async () => {
  await createUser("Alice", "alice@example.com");
  await getAllUsers();
})();
