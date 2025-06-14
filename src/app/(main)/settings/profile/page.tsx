/* 
Desc: Profile settings page
Type: Server Component
*/

import { getUserId } from "@/lib/auth";
import { getUserSettingsProfile } from "@/lib/data";
import ProfileForm from "./profile-form";


export default async function Page() {
    const userId = await getUserId();
    const user = await getUserSettingsProfile(userId);
    // if the user is not found, then the user will throw an error.
    return <ProfileForm user={user} />;
}

