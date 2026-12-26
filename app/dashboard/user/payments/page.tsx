import { PageHeader } from "@/components/dashboard/PageHeader";
import { PaymentHistory } from "@/components/dashboard/PaymentHistory";

export const metadata = { title: "Payment History | Bechedaw.com" };

export default function UserPaymentsPage() {
    return (
        <>
            <PageHeader title="Payment History" description="Every payment you have made on Bechedaw.com." />
            <PaymentHistory orderBase="/dashboard/user/orders" />
        </>
    );
}