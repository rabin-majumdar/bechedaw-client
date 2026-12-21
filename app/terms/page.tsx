export const metadata = { title: "Terms & Conditions | Bechedaw.com" };

const sections = [
    { title: "1. Accounts", text: "You must provide accurate information when registering. You are responsible for keeping your password secure and for all activity under your account." },
    { title: "2. Sellers", text: "Seller accounts require admin approval. Sellers must describe items honestly, set fair prices and ship or deliver items that have been paid for." },
    { title: "3. Listings", text: "All listings are reviewed before they appear publicly. Bechedaw.com may reject or remove listings that are misleading, illegal or inappropriate." },
    { title: "4. Payments", text: "Payments are processed through a secure third-party gateway and verified by our servers. An order is confirmed only after successful payment verification." },
    { title: "5. Orders and reviews", text: "Buyers should mark orders as delivered once received. Reviews can be left only for delivered orders, once per order, and must be honest and respectful." },
    { title: "6. Prohibited conduct", text: "Fraud, harassment, fake reviews, counterfeit goods and attempts to bypass the platform's payment system are not allowed and may lead to a ban." },
    { title: "7. Changes", text: "We may update these terms from time to time. Continued use of the platform means you accept the updated terms." },
];

export default function TermsPage() {
    return (
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
            <h1 className="text-3xl font-bold text-ink sm:text-4xl">Terms &amp; Conditions</h1>
            <p className="mt-2 text-muted-foreground">Please read these terms before using Bechedaw.com.</p>
            <div className="mt-8 space-y-6">
                {sections.map((s) => (
                    <section key={s.title} className="rounded-xl border border-border bg-card p-6">
                        <h2 className="mb-2 text-lg font-semibold text-ink">{s.title}</h2>
                        <p className="text-muted-foreground">{s.text}</p>
                    </section>
                ))}
            </div>
        </div>
    );
}