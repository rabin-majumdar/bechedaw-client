import { BecomeSellerPanel } from "@/components/seller/BecomeSellerPanel";

export const metadata = { title: "Become a Seller | Bechedaw.com" };

export default function BecomeSellerPage() {
    return (
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
            <div className="mb-8 space-y-2">
                <h1 className="text-3xl font-bold text-ink sm:text-4xl">Become a Seller</h1>
                <p className="text-muted-foreground">
                    Tell us about your business. Once an admin approves your application you can start listing products.
                </p>
            </div>
            <BecomeSellerPanel />
        </div>
    );
}