/* Profile page: DELETE THIS FILE */
import { getUser } from "@/lib/data";

export default async function ProfilePage() {
    const user = await getUser("2");

    return (
        <div>
            <h1>Profile</h1>
            {user ? (
                <div>
                    <h2>Welcome, {user.name}!</h2>
                    <p>User ID: {user.user_id}</p>
                    {user.profile_imgae_url && (
                        <img 
                            src={user.profile_imgae_url} 
                            alt={user.name} 
                            className="w-16 h-16 rounded-full"
                        />
                    )}
                </div>
            ) : (
                <p>User not found</p>
            )}
        </div>
    )
}