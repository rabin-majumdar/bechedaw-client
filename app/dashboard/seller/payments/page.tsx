import { PageHeader } from "@/components/dashboard/PageHeader";
import { PaymentHistory } from "@/components/dashboard/PaymentHistory";

export const metadata = { title: "Payment History | Bechedaw.com" };

export default function SellerPaymentsPage() {
    return (
        <>
            <PageHeader title="Payment History" description="Payments received for your sold items." />
            <PaymentHistory as="seller" />
        </>
    );
}