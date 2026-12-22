import { PageHeader } from "@/components/dashboard/PageHeader";
import { SalesTable } from "@/components/dashboard/seller/SalesTable";

export const metadata = { title: "My Sales | Bechedaw.com" };

export default function SellerSalesPage() {
    return (
        <>
            <PageHeader title="My Sales" description="Orders received for your listings. Ship paid orders promptly." />
            <SalesTable />
        </>
    );
}