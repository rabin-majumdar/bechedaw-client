import { PageHeader } from "@/components/dashboard/PageHeader";
import { ProfileForm } from "@/components/dashboard/ProfileForm";

export const metadata = { title: "Profile | Bechedaw.com" };

export default function UserProfilePage() {
    return (
        <>
            <PageHeader title="Profile" description="Update your personal details." />
            <ProfileForm />
        </>
    );
}