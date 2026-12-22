import { PageHeader } from "@/components/dashboard/PageHeader";
import { ListingForm } from "@/components/dashboard/seller/ListingForm";

export const metadata = { title: "Create Listing | Bechedaw.com" };

export default function CreateListingPage() {
    return (
        <>
            <PageHeader title="Create Listing" description="New listings are reviewed by an admin before they go live." />
            <ListingForm />
        </>
    );
}