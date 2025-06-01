/* Database connection */

import postgres from "postgres";
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
import { User } from "@/lib/types";

// import user data
export async function getUser(id: string): Promise<User | null> {
    try {
        const users = await sql<User[]>`SELECT * FROM users WHERE user_id = ${id}`;
        console.log("[getUser] User fetched:", users);

        // Destructure the array - postgres always returns an array
        // If user found: users = [{name: "...", imageUrl: "..."}]
        // If not found: users = []
        const [user] = users; // Destructuring: gets first element or undefined
        
        return user || null; // Return the user object or null if not found
    } catch (error) {
        console.error("[getUser] Error fetching user:", error);
        throw new Error("[getUser] Failed to fetch user");
    }
}

