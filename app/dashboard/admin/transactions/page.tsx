import { PageHeader } from "@/components/dashboard/PageHeader";
import { AdminTransactions } from "@/components/dashboard/admin/AdminTransactions";

export const metadata = { title: "Transactions | Bechedaw.com" };

export default function AdminTransactionsPage() {
    return (
        <>
            <PageHeader title="Transactions" description="Every payment on the platform and your total revenue." />
            <AdminTransactions />
        </>
    );
}