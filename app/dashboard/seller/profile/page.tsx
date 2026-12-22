import { PageHeader } from "@/components/dashboard/PageHeader";
import { ProfileForm } from "@/components/dashboard/ProfileForm";

export const metadata = { title: "Seller Profile | Bechedaw.com" };

export default function SellerProfilePage() {
    return (
        <>
            <PageHeader title="Profile" description="Update your personal and business information." />
            <ProfileForm />
        </>
    );
}