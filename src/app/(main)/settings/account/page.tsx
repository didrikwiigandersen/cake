import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import Image from "next/image";

// export default function AccountPage() {
//     return (
//         <div className="h-full w-full flex items-start m-10">
//           <div className="flex flex-col gap-2">
//             <Label>Change your phone number</Label>
//             <p className="text-muted-foreground text-sm">You will be prompted to verify the new phone number when clicking save. We'll text you a code to verify your account (usual rates may apply).</p>
//             <Input className="w-1/2 mt-2" type="text" placeholder="Enter your phone number" />
//           </div>
                
//         </div>
//     )
// }

export default function AccountPage() {
    return (
        <div className="h-full w-full flex items-start m-10">
            <div className="basis-1/2 h-full flex items-center justify-center">
        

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