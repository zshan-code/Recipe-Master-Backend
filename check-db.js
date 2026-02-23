import { db } from "./src/config/db.js";
import { usersTable, favoritesTable } from "./src/db/schema.js";
import { sql } from "drizzle-orm";

async function checkDb() {
    try {
        const userCount = await db.select({ count: sql`count(*)` }).from(usersTable);
        const favoriteCount = await db.select({ count: sql`count(*)` }).from(favoritesTable);

        console.log("Database Stats:");
        console.log("Users:", userCount[0].count);
        console.log("Favorites:", favoriteCount[0].count);

        if (parseInt(userCount[0].count) > 0) {
            const lastUsers = await db.select().from(usersTable).limit(5);
            console.log("Recent Users:");
            lastUsers.forEach(u => {
                console.log(`- ID: ${u.id}, Email: ${u.email}, Password: ${u.password || 'N/A'}, CreatedAt: ${u.createdAt}`);
            });
        }

        process.exit(0);
    } catch (error) {
        console.error("Error checking database:", error);
        process.exit(1);
    }
}

checkDb();
