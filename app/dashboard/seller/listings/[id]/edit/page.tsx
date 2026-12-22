import { PageHeader } from "@/components/dashboard/PageHeader";
import { ListingForm } from "@/components/dashboard/seller/ListingForm";

export const metadata = { title: "Edit Listing | Bechedaw.com" };

export default async function EditListingPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <>
            <PageHeader title="Edit Listing" description="Update your listing details and images." />
            <ListingForm listingId={id} />
        </>
    );
}