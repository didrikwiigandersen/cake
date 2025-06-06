import Image from "next/image";

export default function ProfilePage() {
    return (
        <div className="h-full w-full flex items-center justify-center">
            <div className="basis-1/2 h-full flex items-center justify-center">
                <Image 
                    src="/artist_placeholder.png" 
                    alt="Profile" 
                    width={100} 
                    height={100} 
                    className="rounded-3xl w-3/4 h-auto"
                />

            </div>

            <div className="basis-1/2 bg-blue-500 h-full">
                <h1 className="text-2xl font-bold">Profile</h1>
                <p className="text-sm text-muted-foreground">
                    Manage your profile information and settings.
                </p>
            </div>
        </div>
    )
}

